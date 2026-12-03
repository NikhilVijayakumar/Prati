# Tasks

## Implementation

- [x] Gap check against existing components (`StatusDot`, `Notification`, `DataTable`, `PageHeader`, `ReviewDecisionDialog`, `LoadingState`, `ErrorState`, `EmptyState`): nine new components needed, none replaced.
- [x] `StatusMessage`, `ConnectionBadge`, `ConfirmDialog`, `FormDialog`, `CopyBox`, `EditablePrompt` (+ internal `useCopyToClipboard`).
- [x] `AsyncStateView`, `EntityListView`, `EntityCrudScreen`.
- [x] Export through tier indexes; README catalog and index counts; knowledge concept, log and coverage.
- [x] Unit tests for every component.

## Verification record

- Component tests: 9 test files (StatusMessage, ConnectionBadge, ConfirmDialog, FormDialog, CopyBox + EditablePrompt, AsyncStateView, EntityListView, EntityCrudScreen).
- Full-suite, lint, build, knowledge and OpenSpec results: recorded in the session report for this change.
- Not run: browser rendering at breakpoints, screen-reader pass, RTL, Storybook stories (Storybook is not installed in this repo).

## Open

- Confirm label keys with the apps' translation files before adoption.
- `DataTable` row `role="checkbox"` quirk (existing) affects `EntityListView`.
- Later waves (app shell, boot, versions, terminal, usage) are separate changes.
