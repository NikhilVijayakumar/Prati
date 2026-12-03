# Proposal: Metrics tables, charts, filters and drill-downs

## Why

Two internal apps show agent usage as grouped tables of token and cost figures (one with charts, filters and a drill-down into the repositories behind a number; the other as a table with indented child rows and totals). Both re-implement a table with right-aligned figures, and one hand-writes the pattern of hiding the chart from assistive technology and keeping a table as its accessible form. Prati's `DataTable` has none of the figure-table features and there are no charts, filter panel or drill-down.

## What Changes

- **metrics-and-filters**: `FilterBar`, `MetricsTable`, `DrillDownPanel`, `RankChart`, `TrendChart`, `ShareChart`.
- **No dependency on `@mui/x-charts`.** Each chart takes a `loadChart` loader from the application (the `BarChart`, `LineChart` or `PieChart` component); the package is a dev dependency of Prati only for its own tests.

## Scope

Excluded: grouping, summing and formatting of figures, deciding which filters exist, computing health scores, saving filters. The components display what they are given. `OperationHealthPanel` is unchanged. The plan's `UsageTable` is delivered as the usage-agnostic `MetricsTable`.

## Public API

Additive exports: `FilterBar`, `MetricsTable`, `DrillDownPanel`, `RankChart`, `TrendChart`, `ShareChart` and their types (`ActiveFilter`, `FilterBarLabels`, `MetricsColumn`, `MetricsRow`, `ChartDatum`). Required prop `loadChart` on the three charts. No new peer dependencies. No removals.

## Knowledge References

`knowledge/concepts/components/usage-metrics-and-filters.md`, `knowledge/concepts/accessibility-and-inclusive-design.md`.

## Risks and open questions

Charts are loaded lazily from the optional package; without it a chart fails when rendered (the table alternative is separate and still works). Charts are hidden from assistive technology on purpose, so every use must supply a table or summary. Series colors come from theme roles; contrast of chart marks against the canvas is not checked by the token tests. Unit tests replace the chart library with stand-ins.

## Traceability

Change ID: `fe-usage-metrics-and-filters`; branch `master`; not committed. Follows `fe-terminal-agents-and-jobs`.
