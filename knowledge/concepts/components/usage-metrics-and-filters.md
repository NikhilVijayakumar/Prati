---
type: Concept
title: "Metrics Tables, Charts, Filters and Drill-downs"
description: "Prop-driven components for filtering data, showing figures in tables and charts, and opening the detail behind a number."
status: draft
generated: { by: anthropic/claude, at: 2026-12-03T00:00:00Z }
sources:
  - id: source-1
    resource: https://github.com/NikhilVijayakumar/Prati/blob/3e08389071e07af92f9bc0574c6d3bd00aea98ef/docs/raw/design-system/design.md
---

# Metrics Tables, Charts, Filters and Drill-downs

Components for dashboards over figures such as usage or health. They display data the caller has already filtered, grouped and formatted.

## Components

- `FilterBar`: a collapsible panel with a toggle that reports its state, a chip for each filter in force (choosing a chip removes that filter) and Apply, Save and Clear for the fields placed inside. The fields and their values stay with the caller. It is closed by default and can be controlled.
- `MetricsTable`: a table of figures with right-aligned numeric columns using tabular digits, optional indented child rows, a totals row and rows that can be selected by click, Enter or Space. It is the accessible form of a chart.
- `DrillDownPanel`: a named region that opens under a number or a bar to show what is behind it, with an item count and a Close button.
- `RankChart`, `TrendChart`, `ShareChart`: bar, line and pie charts of label and value pairs. Each is a figure with a caption; the chart is hidden from assistive technology, and a table or a text summary supplies the accessible form. Colors come from theme roles. Long axis labels are shortened while the table keeps the full text. Prati does not depend on `@mui/x-charts`: the application installs it and passes a loader for the chart component (`loadChart`); if the loader fails the chart area says so and the table remains.

## Documented boundaries

- Which filters exist, how data is grouped and what is counted belong to the application.
- Language keys with English fallbacks: `filters.title|apply|clear|remove`, `table.empty`, `action.close`, `action.save`, `msg.loading`.
- Charts are not a substitute for the table: always provide the table or a summary. Chart rendering in a real browser and with assistive technology has not been verified; unit tests use a stand-in for the chart library.
