# Design: Metrics tables, charts, filters and drill-downs

## Boundaries and interfaces

New organisms exported through the organisms index. The three charts live in one file and share a `Frame` (figure, caption, hidden summary, chart container hidden from assistive technology, table slot). The charts do not import `@mui/x-charts`; each takes a `loadChart` loader and draws whatever component it returns.

## Decisions

1. **Table first.** The table is the accessible form of every chart, so charts take a `table` slot and a `summary`; the chart container itself is `aria-hidden`. This keeps the rule in one place instead of leaving it to each page.
2. **`MetricsTable` is usage-agnostic.** Columns, rows and totals are plain data, so usage, health or any figures reuse it. It is not an extension of `DataTable`, whose rows carry checkbox semantics and which has no figure features.
3. **`FilterBar` does not own the filter model.** The fields are children and the values live with the caller (the audited panel kept a draft inside; here Apply and Clear simply report). Chips are real buttons whose name states the removal.
4. **Theme roles for series colors**, not a fixed palette; the share chart cycles through primary, secondary, tertiary, info, success and warning.
5. **Dependency injection.** The application names `@mui/x-charts` in its own loader, so apps that draw no charts install nothing and their bundlers never look for it. A rejected loader shows a notice and leaves the table. The loader is read once at mount.

## Compatibility and failure modes

Additive. Labels longer than the limit are shortened on the axis only. A horizontal rank chart sizes its height from the number of items. An empty table shows its empty row. Chart contrast against the canvas is not checked.

## Knowledge and ADR

`knowledge/concepts/components/usage-metrics-and-filters.md`. No ADR.
