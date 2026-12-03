## ADDED Requirements

### Requirement: Filter bar

`FilterBar` SHALL be closed by default with a toggle that reports `aria-expanded`, SHALL support controlled and uncontrolled open state, SHALL show a chip for each active filter that removes it when chosen and names the removal, SHALL apply on Apply or on submitting the form, SHALL offer Save only when a handler is given, and SHALL announce a supplied note.

#### Scenario: Chip removal

- **GIVEN** an active filter "Workspace: Studio"
- **WHEN** its chip is chosen
- **THEN** the remove callback is called with that filter's key

### Requirement: Metrics table

`MetricsTable` SHALL be a named table with right-aligned numeric columns using tabular figures, optional indented child rows, an optional totals row and an empty-state row, and SHALL make rows focusable and selectable by click, Enter and Space only when a selection handler is given, marking the selected row.

#### Scenario: Keyboard selection

- **GIVEN** a table with a selection handler
- **WHEN** the user presses Enter on a focused row
- **THEN** the handler is called with that row's id

### Requirement: Drill-down panel

`DrillDownPanel` SHALL be a region named by its title with an optional item count and a Close button.

#### Scenario: Close

- **GIVEN** an open drill-down panel
- **WHEN** Close is chosen
- **THEN** the close callback is called

### Requirement: Charts

`RankChart`, `TrendChart` and `ShareChart` SHALL render each chart inside a figure with a caption, SHALL hide the chart itself from assistive technology, SHALL expose an equivalent through a supplied table and a summary text, SHALL take series colors from theme roles, and `RankChart` SHALL shorten long axis labels and support horizontal layout.

#### Scenario: Accessible equivalent

- **GIVEN** a chart with a summary and a table
- **WHEN** it renders
- **THEN** the chart container is hidden from assistive technology while the summary and table are available
