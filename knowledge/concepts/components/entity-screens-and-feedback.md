---
type: Concept
title: "Entity Screens, Dialogs and Feedback"
description: "Prop-driven components for list-edit-delete screens, dialogs, async states and copyable text."
status: draft
generated: { by: anthropic/claude, at: 2026-12-03T00:00:00Z }
sources:
  - id: source-1
    resource: https://github.com/NikhilVijayakumar/Prati/blob/3e08389071e07af92f9bc0574c6d3bd00aea98ef/docs/raw/design-system/design.md
---

# Entity Screens, Dialogs and Feedback

A family of stateless components for the screens most tools share: a searchable list with add, edit and delete, the dialogs around it, and consistent loading, error and empty handling. They take data and callbacks as props and hold only transient UI state (the search text, the clipboard result). They do not fetch data, persist anything or depend on a state library, so any state source can drive them.

## Components

- `EntityCrudScreen`: a whole list-create-edit-delete screen as a pure view, composed of `EntityListView`, `FormDialog`, `ConfirmDialog` and `Notification`. The caller supplies rows, field definitions, current values, validation messages and every handler.
- `EntityListView`: a titled table with an optional search box, Add button and per-row Edit and Delete buttons named after the row for assistive technology.
- `FormDialog` and `ConfirmDialog`: modal dialogs with a named title, busy state (cannot be dismissed while busy) and an optional error. `ConfirmDialog` can be destructive.
- `AsyncStateView`: renders loading, error or empty states, or the data. It reads a plain `{ status, data, error }` shape and can present coded errors (for example "not configured") as a warning with an action.
- `CopyBox` and `EditablePrompt`: monospace text with a Copy button and an announced result; `EditablePrompt` is editable and can be reset to the generated text.
- `ConnectionBadge`: a status dot with text for a connection state; status is never conveyed by color alone.
- `StatusMessage`: an always-present live region for short feedback; errors use an alert role.

## Documented boundaries

- Labels come from props or from the language context under keys such as `action.add`, `action.edit`, `action.delete`, `action.cancel`, `action.save`, `action.confirm`, `action.copy`, `action.reset`, `state.copied`, `state.copy_failed`, `state.failed`, `state.working`, `state.saving`, `search.placeholder`, `table.actions`, `crud.add_title`, `crud.edit_title`, `crud.delete_title`, `crud.delete_message` and `connection.*`; English fallbacks apply when a key is missing.
- Colors, spacing and radius come from the theme and tokens.
- Validation, persistence, permissions and the meaning of delete belong to the caller.

Behavior is covered by unit tests; rendering in a browser and with assistive technology has not been verified.
