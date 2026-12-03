# Proposal: Entity screens, dialogs and feedback components

## Why

The audit of nine internal apps found the same screens rebuilt again and again: a searchable list with add, edit and delete plus a form dialog, a delete confirmation and a toast (four of one app's ten containers are about 75% identical code); the same loading, error and empty switch around data (about 60 pages); copy-the-prompt boxes; connection status badges; and unnamed live status lines. Prati has the pieces (`DataTable`, `PageHeader`, `Notification`, `LoadingState`, `ErrorState`, `EmptyState`, `StatusDot`) but no component that assembles them, so each app re-implements the assembly, often with inline English and hard-coded colors.

## What Changes

- **entity-screens**: `EntityListView`, `EntityCrudScreen`, `FormDialog`, `ConfirmDialog`.
- **feedback-primitives**: `AsyncStateView`, `StatusMessage`, `ConnectionBadge`, `CopyBox`, `EditablePrompt`.

All are stateless views driven by props and callbacks. They hold only transient UI state (search text, clipboard result).

## Scope

Excluded: data fetching, persistence, validation rules, permissions, any state library. `StatusDot` already has the needed tones (ok, warning, error, waiting) and `Notification` already is the toast, so neither changes. `ReviewDecisionDialog` is an approve/reject-with-note flow and is not reused for delete confirmation.

## Public API

Additive exports: `EntityCrudScreen`, `EntityListView`, `AsyncStateView`, `FormDialog`, `ConfirmDialog`, `ConnectionBadge`, `CopyBox`, `EditablePrompt`, `StatusMessage` and their prop and helper types (`ViewState`, `ViewError`, `ErrorKind`, `FieldDef`, `CrudSnack`, `ConnectionState`, ...). No removals or changes to existing components. Peer dependencies unchanged (`@mui/icons-material` is already a dependency).

## Knowledge References

`knowledge/concepts/components/entity-screens-and-feedback.md`, `knowledge/concepts/accessibility-and-inclusive-design.md`, `knowledge/concepts/localization-design.md`.

## Risks and open questions

Label keys are new (`action.*`, `state.*`, `crud.*`, `connection.*`); apps without them get English fallbacks. `EntityListView` reuses `DataTable`, whose rows carry `role="checkbox"`, an existing quirk not changed here. Visual and screen-reader behavior has not been verified in a browser.

## Traceability

Change ID: `fe-entity-screens-and-feedback`; branch `master`; not committed. Follows `fe-default-theme-contrast-and-motion` and `fe-spacing-policy-and-brand-removal`.
