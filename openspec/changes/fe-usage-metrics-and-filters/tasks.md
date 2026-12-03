# Tasks

## Implementation

- [x] Gap check: `DataTable` (no figure features), `OperationHealthPanel` (unchanged), `StatusMessage` (reused for notes).
- [x] `FilterBar`, `MetricsTable`, `DrillDownPanel`.
- [x] `RankChart`, `TrendChart`, `ShareChart` with the shared accessible frame.
- [x] `@mui/x-charts` as a dev dependency for Prati's own tests only; charts take a `loadChart` loader.
- [x] Exports, README, knowledge concept, log, coverage.
- [x] Unit tests for every component (chart library stand-ins).

## Verification record

- Component tests (run on their own): 3 files, 19 tests (filter bar, metrics table and drill-down, charts).
- Full suite, lint, build, knowledge and OpenSpec: see the session report (run once after waves 4 and 5).
- Not run: real chart rendering, chart contrast, screen readers, RTL.

## Open

- Chart mark contrast against the canvas is not part of the token tests.
- Grouping, summing, formatting and health scoring are other libraries' or the apps' work; see the handoff.
