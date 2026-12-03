# UI/UX Specification: Entity screens, dialogs and feedback components

- **OpenSpec Change ID:** `fe-entity-screens-and-feedback`
- **Related proposal:** `proposal.md` · **Specifications:** `specs/` · **Design:** `design.md`

## 1. Purpose and scope

Defines states, keyboard behavior, accessibility, localization and responsive behavior of nine new components. Colors, spacing and radius come from the theme tokens; no hard-coded colors or pixel values.

## 2. Component inventory and states

| Component | States | Notes |
|---|---|---|
| EntityListView | loading (progress bar, table kept), empty (empty state plus optional text), populated, filtered-to-empty, read-only (no handlers: no action column) | Search matches case-insensitively over given fields |
| EntityCrudScreen | list, add dialog, edit dialog, saving, save error, delete confirmation, deleting, toast | Controlled; every state comes from props |
| FormDialog | idle, busy (buttons disabled, spinner, not dismissible), error (alert above fields), submit-disabled | Enter submits |
| ConfirmDialog | idle, busy, destructive | Escape cancels only when not busy |
| AsyncStateView | idle/loading (spinner), error (alert, optional action), empty, ready | `keepDataOnReload` keeps data visible |
| CopyBox / EditablePrompt | idle, copied, copy failed; editable: edited, unchanged (Reset disabled), disabled | Result announced politely or as alert |
| ConnectionBadge | checking, connected, unhealthy, disconnected | Dot plus text |
| StatusMessage | empty, info, success, warning, error | Live region always present |

## 3. Keyboard and focus

Dialogs trap focus, restore it on close (MUI Dialog) and are named by their title; Escape closes unless busy. Edit and Delete are buttons reachable by Tab with names that include the row. The search box and Add button are normal tab stops. Focus ring: theme default (2px primary).

## 4. Accessibility

Dialog title and description are linked (`aria-labelledby`, `aria-describedby`). Errors use alerts; progress uses `role="progressbar"` with a name; status is never color alone (text or accessible name). Decorative icons are `aria-hidden`.

## 5. Localization

Labels are props or language keys with English fallbacks: `action.add|edit|delete|cancel|save|confirm|copy|reset`, `state.copied|copy_failed|failed|working|saving`, `search.placeholder`, `table.actions`, `crud.add_title|edit_title|delete_title|delete_message`, `connection.checking|connected|unhealthy|disconnected`, `prompt.edit_hint`. No user-visible text is hard-coded without an override.

## 6. Responsive behavior

Dialogs use MUI `fullWidth` with `maxWidth` xs (confirm) and sm (form). The table scrolls inside its container as `DataTable` does. The search box has a 280px minimum width and wraps with the header on narrow screens.

## 7. Verification

Unit tests per component (render, roles, callbacks, busy and error states). Not verified: browser rendering at breakpoints, screen-reader output, RTL.
