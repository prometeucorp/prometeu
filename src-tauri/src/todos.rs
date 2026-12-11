//! The person's standalone local to-do list. Tasks > To-dos and the built-in MCP reach it through
//! [`call`] only (`docs/contracts/todos.md`).
use crate::{mcp_access::Client, paths};
use prometeu_core::todos::{Status, Todo, TodoFile, TodoStore};
use serde::Serialize;
use serde_json::{json, Value};
use std::path::PathBuf;
use std::sync::OnceLock;
use tauri::{AppHandle, Emitter};

pub const EVENT: &str = "todos";

pub struct LocalFile(pub PathBuf);

impl TodoFile for LocalFile {
    fn load(&self) -> Result<Option<Vec<u8>>, String> {
        match std::fs::read(&self.0) {
            Ok(bytes) => Ok(Some(bytes)),
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(None),
            Err(e) => Err(e.to_string()),
        }
    }

    fn save(&self, bytes: &[u8]) -> Result<(), String> {
        paths::write_private_bytes(&self.0, bytes)
    }
}

fn local() -> &'static TodoStore<LocalFile> {
    static STORE: OnceLock<TodoStore<LocalFile>> = OnceLock::new();
    STORE.get_or_init(|| TodoStore::new(LocalFile(paths::root().join("todos.json"))))
}

pub enum Op<'a> {
    List,
    Create(&'a str),
    SetStatus(&'a str, Status),
}

fn now() -> u64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0)
}

/// Run one operation on the local to-do list.
pub fn run<F: TodoFile>(local: &TodoStore<F>, op: Op) -> Result<Value, String> {
    match op {
        Op::List => Ok(json!({"items": local.read()?.items})),
        Op::Create(title) => Ok(json!(local.update(|list| list.create(title, now()))?)),
        Op::SetStatus(id, status) => Ok(json!(local.update(|list| list.set_status(
            id,
            status,
            now()
        ))?)),
    }
}

fn call(app: &AppHandle, op: Op) -> Result<Value, String> {
    let write = !matches!(op, Op::List);
    let result = run(local(), op)?;
    if write {
        let _ = app.emit(EVENT, ());
    }
    Ok(result)
}

/// Whether an MCP client may use the list. A conversation got the built-in MCP because the person
/// selected it for that conversation; an external client needs the explicit `--todos` grant.
pub fn allowed(client: &Client) -> bool {
    client.conversation.is_some() || client.todos
}

pub const TOOLS: &[&str] = &["list_todos", "create_todo", "set_todo_status"];

pub fn mcp(app: &AppHandle, client: &Client, name: &str, args: &Value) -> Result<Value, String> {
    if !allowed(client) {
        return Err("todos_not_allowed".into());
    }
    let text = |key: &str| args[key].as_str().ok_or("invalid_arguments");
    let op = match name {
        "list_todos" => Op::List,
        "create_todo" => Op::Create(text("title")?),
        "set_todo_status" => Op::SetStatus(text("id")?, Status::parse(text("status")?)?),
        _ => return Err("invalid_tool".into()),
    };
    call(app, op)
}

/// Stable codes become catalog messages for the interface.
fn localized(code: String) -> String {
    let key = code.split(':').next().unwrap_or_default();
    match key {
        "title_required"
        | "title_too_long"
        | "invalid_title"
        | "invalid_status"
        | "todo_not_found"
        | "todo_list_full"
        | "todos_newer_version"
        | "todos_unreadable" => crate::i18n::t(&format!("todos.err.{key}")),
        _ => crate::i18n::io(code),
    }
}

#[derive(Serialize)]
pub struct TodosView {
    /// Null when the list could not be read; `error` tells why.
    pub items: Option<Vec<Todo>>,
    pub error: Option<String>,
}

fn view(app: &AppHandle) -> TodosView {
    match call(app, Op::List).and_then(|value| {
        serde_json::from_value::<Vec<Todo>>(value["items"].clone()).map_err(|e| e.to_string())
    }) {
        Ok(items) => TodosView {
            items: Some(items),
            error: None,
        },
        Err(error) => TodosView {
            items: None,
            error: Some(localized(error)),
        },
    }
}

#[tauri::command(async)]
pub fn todos(app: AppHandle) -> TodosView {
    view(&app)
}

#[tauri::command(async)]
pub fn todo_create(app: AppHandle, title: String) -> Result<Todo, String> {
    let value = call(&app, Op::Create(&title)).map_err(localized)?;
    serde_json::from_value(value).map_err(crate::i18n::io)
}

#[tauri::command(async)]
pub fn todo_set_status(app: AppHandle, id: String, status: String) -> Result<Todo, String> {
    let status = Status::parse(&status).map_err(localized)?;
    let value = call(&app, Op::SetStatus(&id, status)).map_err(localized)?;
    serde_json::from_value(value).map_err(crate::i18n::io)
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::sync::{Arc, Mutex};

    /// One file that several stores can open, as two processes would.
    #[derive(Default, Clone)]
    struct Memory(Arc<Mutex<Option<Vec<u8>>>>);

    impl TodoFile for Memory {
        fn load(&self) -> Result<Option<Vec<u8>>, String> {
            Ok(self.0.lock().unwrap().clone())
        }
        fn save(&self, bytes: &[u8]) -> Result<(), String> {
            *self.0.lock().unwrap() = Some(bytes.to_vec());
            Ok(())
        }
    }

    #[test]
    fn this_computer_keeps_its_list_locally() {
        let store = TodoStore::new(Memory::default());
        let todo = run(&store, Op::Create("Local")).unwrap();
        assert_eq!(todo["status"], "todo");
        let id = todo["id"].as_str().unwrap();
        run(&store, Op::SetStatus(id, Status::Doing)).unwrap();
        let list = run(&store, Op::List).unwrap();
        assert_eq!(list["items"][0]["status"], "doing");
        assert_eq!(run(&store, Op::Create("  ")).unwrap_err(), "title_required");
    }

    #[test]
    fn the_desktop_mcp_limit_is_the_one_that_bounds_the_list() {
        assert_eq!(
            prometeu_core::todos::RESPONSE_LIMIT,
            crate::embedded_mcp::RESPONSE_LIMIT
        );
    }

    #[test]
    fn conversations_may_use_the_list_and_external_clients_need_the_grant() {
        let conversation = Client::conversation("tab");
        assert!(allowed(&conversation));
        let mut external = Client {
            id: "client:x".into(),
            conversation: None,
            projects: vec!["/repo".into()],
            todos: false,
        };
        assert!(!allowed(&external));
        external.todos = true;
        assert!(allowed(&external));
    }

    #[test]
    fn interface_errors_are_catalog_codes() {
        assert!(localized("todos_unreadable: bad".into()).contains("todos.err.todos_unreadable"));
        assert!(localized("disk full".into()).contains("err.io"));
    }
}
