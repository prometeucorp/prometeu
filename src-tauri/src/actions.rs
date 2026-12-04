//! Compatibility for conversations from saved action profiles.
use crate::lock::lock;
use crate::{i18n, AppState};
use tauri::{AppHandle, Manager};

pub use prometeu_core::actions::Permission;
use prometeu_core::actions::Profile;

pub fn instructions(p: &Profile) -> String {
    let mut text = p.prompt.clone();
    if !p.skills.is_empty() {
        text.push_str(&i18n::pick(
            "\n\nUse estas skills; se alguma não estiver disponível, pare e informe: ",
            "\n\nUse these skills; if any is unavailable, stop and report it: ",
        ));
        text.push_str(&p.skills.join(", "));
    }
    text
}

pub fn completed(app: &AppHandle, session: &str, failed: bool) {
    let state = app.state::<AppState>();
    if let Some(run) = lock(&state.board)
        .tab_mut(session)
        .and_then(|t| t.task.as_mut())
    {
        if failed {
            run.error = Some(i18n::t("err.actions.turn"));
        } else {
            run.done = true;
        }
    };
}
