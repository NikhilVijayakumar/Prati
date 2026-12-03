## ADDED Requirements

### Requirement: Job list

`JobList` SHALL show each run's state in words, start time and exit code, a progress indicator and a Stop button only while running, and the latest output on demand in a named, focusable block; it SHALL say so when there are no runs.

#### Scenario: Stop only while running

- **GIVEN** one running and one failed job
- **WHEN** the list renders with a stop handler
- **THEN** exactly one Stop button exists and it stops the running job

### Requirement: Service status list

`ServiceStatusList` SHALL list services with their connection state in words and detail text, and SHALL offer a Check button named for each service that is disabled while that service is being checked.

#### Scenario: Check

- **GIVEN** a service being checked
- **WHEN** the list renders
- **THEN** its Check button is disabled and the others stay enabled

### Requirement: Checked value form

`CheckedValueForm` SHALL allow saving only when told the current value was checked, SHALL disable Verify for a blank value, SHALL verify when the form is submitted, and SHALL list check results with their state in words and announce an error and the saved state.

#### Scenario: Save gated by the check

- **GIVEN** a value that has not been checked
- **WHEN** the form renders with `canSave` false
- **THEN** Save is disabled
