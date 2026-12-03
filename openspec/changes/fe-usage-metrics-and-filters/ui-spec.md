# UI/UX Specification: Metrics tables, charts, filters and drill-downs

- **OpenSpec Change ID:** `fe-usage-metrics-and-filters`
- **Related proposal:** `proposal.md` · **Specifications:** `specs/` · **Design:** `design.md`

## 1. Inventory and states

| Component | States |
|---|---|
| FilterBar | closed, open, filters active (chips), none active, note shown, controlled |
| MetricsTable | rows, empty, totals row, indented child rows, selectable (focus, selected), read-only |
| DrillDownPanel | open with count, without count |
| RankChart, TrendChart, ShareChart | loading (chart package loading), drawn; with table and summary |

## 2. Keyboard and focus

Filter toggle and chips are buttons; Delete or click removes a chip; form fields submit with Enter. Selectable table rows are tab stops and respond to Enter and Space. Drill-down Close is a button. Charts are not interactive for keyboard users: the table is.

## 3. Accessibility

The filter toggle exposes `aria-expanded` and `aria-controls`. The chart is hidden from assistive technology; the figure caption names it; the visually hidden summary and the table carry the content. Tables are named; numeric columns use tabular digits. The drill-down is a named region. Selected rows set `aria-selected`.

## 4. Localization

Props or language keys with English fallbacks: `filters.title|apply|clear|remove` (`{filter}`), `action.save`, `action.close`, `table.empty`, `msg.loading`.

## 5. Responsive behavior

The table scrolls horizontally inside its container; the filter panel is limited to 420 px; charts fill the container width at the given height (a horizontal rank chart grows with the number of bars).

## 6. Verification

Unit tests per component, with the chart library replaced by stand-ins that record their props. Not verified: real chart rendering, chart contrast against the canvas, screen readers, RTL.
