# Design: Entity screens, dialogs and feedback components

## Boundaries and interfaces

New files live in the atoms, molecules and organisms tiers and are re-exported by the tier indexes, so they reach the package root. Components compose existing parts only: `PageHeader`, `DataTable`, `Notification`, `LoadingState`, `EmptyState`, `StatusDot`. `useCopyToClipboard` is an internal hook (not exported).

## Decisions

1. **Controlled, prop-driven views.** `EntityCrudScreen` takes every value and handler as a prop (rows, fields, values, errors, dialog flags, delete target, snack). It imposes no state shape beyond plain data, so any hook or store can drive it. Prati keeps its stateless-UI invariant.
2. **Own plain state shape.** `AsyncStateView` defines `ViewState<T>` (`status`, `data`, `error`) and does not import or mirror any other library's types. Callers map their state to it in one line.
3. **Labels:** prop first, then the language key, then an English fallback (the existing `Notification` pattern). Fallbacks keep components usable without a full translation set.
4. **Reuse over new styling:** no hex colors; text colors use palette roles (`success.main`, `error.main`, `text.secondary`) that the theme tests keep above 4.5:1.
5. **No change to `StatusDot` or `Notification`:** gap check showed `StatusDot` already covers ok, warning, error and waiting, and `Notification` is the toast.
6. **FormDialog** renders a `form` inside the dialog paper (the typed `slotProps.paper` form variant rejects `noValidate`).
7. **Row actions** are appended as an `__actions` column built from `DataTable`'s `Column`, so the table component is unchanged.

## Compatibility and failure modes

Additive only. `EntityListView` requires `T extends Record<string, unknown>` like `DataTable`. Without `navigator.clipboard` (insecure context) copy reports "copy failed". Missing label keys fall back to English. A `select` field without options renders an empty menu.

## Knowledge and ADR

`knowledge/concepts/components/entity-screens-and-feedback.md`. No ADR: no durable architectural decision beyond existing invariants.
