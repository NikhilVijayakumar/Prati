## ADDED Requirements

### Requirement: Terminal screen

`PtyTerminal` SHALL show a terminal for a session owned elsewhere: it SHALL deliver output given through its subscribe function, report typed input and its fitted size, take colors and font from the theme (falling back to a generic monospace font under a plain MUI theme), stay mounted while hidden, refit when shown, stop delivery and dispose the terminal on unmount, and show a notice instead of failing when the optional xterm packages are not installed.

#### Scenario: Output and input

- **GIVEN** a mounted terminal
- **WHEN** the subscribed writer is called with text and the user types
- **THEN** the text appears in the terminal and the typed characters are reported

#### Scenario: Missing packages

- **GIVEN** the optional xterm packages are not installed
- **WHEN** the terminal mounts
- **THEN** a notice naming the packages is shown and nothing throws

### Requirement: Terminal tabs

`TerminalTabs` SHALL show a named tab list, SHALL write out an ended session's state with its exit code, SHALL offer a Close button named after the active session and an optional New button, SHALL keep every pane mounted while only the active pane is exposed, and SHALL say so when there are no sessions.

#### Scenario: Ended session

- **GIVEN** a session with exit code 1
- **WHEN** the tabs render
- **THEN** its tab says "Ended (code 1)"

### Requirement: Agent launching

`AgentLauncher` SHALL show one button per agent, disabled with a text reason when the agent is not installed or while busy, SHALL announce a start error, and when more than one scope exists SHALL require a chosen scope before an agent can start, explaining why in text. `AgentSelect` SHALL list agents, disabling those not installed and saying why in the option text.

#### Scenario: Scope required

- **GIVEN** several scopes and none chosen
- **WHEN** the launcher renders
- **THEN** a message asks for a folder to be chosen
