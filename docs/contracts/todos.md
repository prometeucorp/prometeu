---
type: Contract
title: "Standalone to-do list"
description: "The local to-do list in Tasks, its file, the IPC commands and the desktop MCP tools."
status: stable
---

# Standalone to-do list

Decision: [ADR 0108](../decisions/0108-standalone-todo-list.md).
Implementation: `src-tauri/crates/core/src/todos.rs` (model and store),
`src-tauri/src/todos.rs` (desktop), `src/todos.ts` and `src/todos-model.ts`
(interface).

## Purpose and scope

Tasks has a third tab, **To-dos**, adjacent to Linear and GitHub. The tab shows
one local list of standalone to-dos. Agents in Prometeu can add to-dos to the
same list and change their status. The tab operates without a Linear or GitHub
connection.

A to-do has a title and a status. It has no link to a project, a workspace, an
issue, an assignee or an external provider. This version has no rich editor,
no other fields, no deletion and no migration from a different board.

## Model

| Field | Type | Rule |
| --- | --- | --- |
| `id` | string | A UUID v4. It does not change, and the app does not use it again. |
| `title` | string | One line. The app removes the spaces at the start and at the end. Then the title must have 1 to 200 Unicode scalar values and no control characters. |
| `status` | string | `todo`, `doing` or `completed`. A new to-do has `todo`. |
| `created_at`, `updated_at` | number | Unix seconds. A status change updates `updated_at` only when the status is different. |

The interface counts the title with the same rule. It does not use the HTML
`maxLength` attribute, because that attribute counts UTF-16 units. Thus a title
of 101 emoji is correct in the interface and in the store.

## Size of the list

A list has a maximum of 1,000 to-dos. The serialized `items` array also has a
maximum of 512 KiB after a new to-do. If a new to-do goes above one of these
limits, the store refuses it with `todo_list_full`.

The byte limit is necessary because a title of 200 characters can have 800
bytes. A status change can add a maximum of 5 bytes to each to-do. Thus a full
list stays below 768 KiB, which is the response limit of the desktop MCP. A
compile-time check in the core keeps the values in agreement.

## File

The desktop stores the list in `<root>/todos.json`, for example
`~/.prometeu/todos.json`.

The format is `{ version: 1, items: [Todo] }`. The file is private (0600). The
writer replaces it with a temporary file and an atomic rename.

`prometeu-core::todos::TodoStore` does each change as one read, change and
write under one lock. Only the desktop app writes its file. The embedded MCP
subprocess sends its calls through the private socket to the app and does not
write the file.

Thus requests at the same time do not lose a change. A change that has an error
writes nothing. The store refuses a file with a `version` that is larger than 1
(`todos_newer_version`), and it does not write that file again. It also
refuses a damaged file (`todos_unreadable`). The store ignores unknown fields
in a version 1 file, and its next write does not keep them.

## Desktop IPC

The commands are in `src/ipc.ts` and in `src/mock.ts`.

| Command | Arguments | Result |
| --- | --- | --- |
| `todos` | none | `{ items, error }`. When the list is not available, `items` is null and `error` is a translatable message. |
| `todo_create` | `title` | the new to-do |
| `todo_set_status` | `id`, `status` | the changed to-do |

The errors are translatable `todos.err.<code>` messages. The desktop emits the
`todos` event with a `null` payload after each change that it makes. The tab
reads the list again when it is visible.

The tab sends one write at a time. It ignores a write that starts during a
different write, and it reports that write as ignored, not as complete. The
person can type in the title field while the tab sends a new to-do. When the
create is complete, the tab clears the field only if it contains the text that
the tab sent. Thus a person does not lose a new draft.

## MCP tools

The embedded MCP of the desktop gives three tools:

| Tool | Inputs | Result |
| --- | --- | --- |
| `list_todos` | none | `{ items }` |
| `create_todo` | `title` (1 to 200 characters) | the new to-do |
| `set_todo_status` | `id`, `status` (`todo`, `doing` or `completed`) | the changed to-do |

`list_todos` is read-only. A status change to the current status changes
nothing, so a client can send the same status change again.

The tools return errors as `isError` results with a stable code:

- `title_required`, `title_too_long` and `invalid_title`.
- `invalid_status` and `todo_not_found`.
- `todo_list_full`.
- `todos_not_allowed`.

## Authorization

The embedded MCP keeps its current authentication. The list adds no anonymous
access and no new listener.

| Client | Access to the list | Cause |
| --- | --- | --- |
| Conversation in Prometeu (internal credential) | yes | The person selected the built-in `prometeu` MCP for that conversation. The credential stays bound to the live process of the conversation. |
| Delegated worker | no, by default | Workers start without MCP servers. If a person selects the built-in MCP for a worker, the worker is a conversation client. |
| External client of the desktop | only with `--todos` | Registration with only projects does not give access. `register --todos NAME [PROJECT_ID...]` gives it. |

The external credential file stays version 1. It adds `client.todos`, which is
false when it is missing. Thus the files from earlier versions keep their
project scope and do not get the list. A client with `--todos` and no project
is permitted. Earlier app versions refuse such a client, because their check
requires a project. `--prometeu-mcp-client list` shows `todos` for each client.

## Compatibility

- Old desktops do not know `todos.json`, the `todos` event or `client.todos`
  and ignore them.
- A downgrade keeps the file. The next upgrade uses it again.

## Limits

- The list has no deletion and no order that a person can change.

## Evidence

- `crates/core/src/todos.rs`: the title rules, the initial status, the stable
  ID, the reload, a write that has an error, newer and damaged files, older
  files, the item limit, the byte limit with titles of four-byte characters and
  writers at the same time.
- `src-tauri/src/todos.rs`: the local list, the shared response limit and the
  access rules of clients.
- `src-tauri/src/mcp_access.rs`: the explicit `--todos` grant and credentials
  from earlier versions.
- `src-tauri/src/embedded_mcp.rs`: the tool schemas and the refusal of extra or
  invalid arguments.
- `src/todos-model.test.ts`: the order, the screen states, the request
  sequence, ignored writes, the drafts during a create and the Unicode count.
