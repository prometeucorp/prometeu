---
type: Decision
title: "ADR 0108 — A standalone local to-do list"
description: "Tasks shows one standalone local to-do list. The tab and the embedded MCP server use the same list."
status: stable
---

# ADR 0108 — A standalone local to-do list

Date: 2026-11-27

## Context

Agents in Prometeu must add standalone tasks to a list that the person sees in
Tasks. A to-do has no project, workspace, issue or provider. The embedded MCP
server and the Tasks tab must use the same local list.

## Decision

The rules are in the [contract](../contracts/todos.md).

- `prometeu-core::todos` owns the model, the validation and the store with a
  file port. The desktop supplies `<root>/todos.json`.
- Internal conversation credentials can use the list, because the person
  selected the built-in MCP for that conversation. External clients of the
  desktop need the explicit `--todos` grant.
- The store limits the list to 1,000 to-dos and to 512 KiB of serialized
  items. Thus the MCP can return the full list in one response, and the tools
  do not need pages.

## Consequences

- The tab and the embedded MCP share one local store in the desktop process.
- The list works offline and without a Linear or GitHub account.
