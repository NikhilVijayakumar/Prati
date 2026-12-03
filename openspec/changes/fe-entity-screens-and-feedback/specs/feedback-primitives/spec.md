## ADDED Requirements

### Requirement: Async state view

`AsyncStateView` SHALL read a plain `{ status, data, error }` shape and render the loading state while `idle` or `loading` (unless asked to keep previous data while reloading), an alert for `error`, the empty state for missing or empty data, and its children with the data otherwise. A coded error SHALL be presentable through a per-code configuration (severity, title, help text, optional action). It SHALL NOT depend on any state library.

#### Scenario: Coded error with an action

- **GIVEN** an error with code `not_configured` and a configured warning kind with an action
- **WHEN** the view renders
- **THEN** the configured title and help text are shown instead of the raw message, and activating the action calls its handler

### Requirement: Status message

`StatusMessage` SHALL render a live region that exists even when empty; errors SHALL use `role="alert"` with assertive politeness, other severities `role="status"` with polite politeness.

#### Scenario: Empty region exists

- **GIVEN** a status message with no text
- **WHEN** it renders
- **THEN** a polite status region is in the document

### Requirement: Connection badge

`ConnectionBadge` SHALL map the states checking, connected, unhealthy and disconnected to the existing status tones and SHALL expose the state as text, either visible or as the dot's accessible name, never by color alone.

#### Scenario: Label hidden

- **GIVEN** a disconnected badge without a visible label
- **WHEN** it renders
- **THEN** the dot has the accessible name "Not connected" (or the localized text)

### Requirement: Copyable text

`CopyBox` SHALL show read-only monospace text under an accessible name with a Copy button, and SHALL announce "copied" or "copy failed". `EditablePrompt` SHALL additionally allow editing and a Reset that restores the generated text and is disabled while the text equals it.

#### Scenario: Copy result is announced

- **GIVEN** a copy box and a clipboard that accepts the write
- **WHEN** the user presses Copy
- **THEN** the text is written and a status region announces it
