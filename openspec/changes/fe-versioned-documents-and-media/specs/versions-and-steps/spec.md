## ADDED Requirements

### Requirement: Version selector details

`VersionHistorySelector` SHALL show each version's origin and note when given, SHALL mark locked versions with a supplied label, SHALL show a locked marker for a locked selected version, SHALL offer Restore only for an older selected version when a handler is given, and SHALL disable Restore while busy or when the newest version is locked. It SHALL be hidden for a single version unless `alwaysShow` is set, and its list SHALL have an accessible name.

#### Scenario: Restore rules

- **GIVEN** a selector with a restore handler and an older version selected
- **WHEN** the newest version is locked
- **THEN** the Restore button is disabled

### Requirement: Lock controls

`LockToggle` SHALL be a button named for its action (lock when unlocked, unlock when locked) with `aria-pressed` reflecting the state. `LockedChip` SHALL state "Locked" in text.

#### Scenario: Toggle naming

- **GIVEN** a locked item
- **WHEN** the toggle renders
- **THEN** its name is "Unlock" and it is pressed

### Requirement: Status stepper

`StatusStepper` SHALL render numbered steps in a named navigation, each a button whose accessible name includes its number, label, state words (not started, in progress, finished) and progress count. The selected step SHALL be marked pressed; the current step SHALL be marked `aria-current="step"` and defaults to the selected one. The vertical layout SHALL show group headings; the horizontal layout SHALL NOT.

#### Scenario: State in words

- **GIVEN** a step in progress with 2 of 5 done
- **WHEN** the stepper renders
- **THEN** the step's name reads "2. Brief, In progress (2/5)"

### Requirement: Tabs

`TabbedPage` SHALL show a named tab list above the page of the chosen tab and report changes. `PartTabs` SHALL show an "upcoming" mark and a notice for a part without content, SHALL render a single built part without a tab bar, and SHALL support controlled and uncontrolled selection.

#### Scenario: Upcoming part

- **GIVEN** a part without content
- **WHEN** it is chosen
- **THEN** its notice is shown and its tab carries an upcoming mark
