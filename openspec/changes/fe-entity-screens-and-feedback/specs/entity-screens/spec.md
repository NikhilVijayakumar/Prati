## ADDED Requirements

### Requirement: Entity list view

`EntityListView` SHALL render a titled table of rows with optional search, Add, and per-row Edit and Delete controls. Add SHALL appear only when an add handler is given; search only when search fields are given. Edit and Delete buttons SHALL have accessible names that include the row's label. It SHALL show a progress indicator while loading and an empty state when no rows match and it is not loading.

#### Scenario: Row actions are named

- **GIVEN** a list with edit and delete handlers and a row label function
- **WHEN** a row labeled "Sales" is rendered
- **THEN** buttons named "Edit Sales" and "Delete Sales" call the handlers with that row

#### Scenario: Search narrows the rows

- **GIVEN** a list with search fields
- **WHEN** the user types text that matches one row
- **THEN** only the matching rows are shown

### Requirement: Confirm dialog

`ConfirmDialog` SHALL be a modal dialog named by its title and described by its message. While `busy` both buttons SHALL be disabled and Escape or backdrop SHALL NOT dismiss it. A destructive dialog SHALL render the confirm action in the error color.

#### Scenario: Busy dialog cannot be dismissed

- **GIVEN** an open confirm dialog that is busy
- **WHEN** the user presses Escape
- **THEN** the cancel callback is not called

### Requirement: Form dialog

`FormDialog` SHALL wrap its fields in a form that submits with Enter or the submit button without reloading the page, SHALL announce a supplied error as an alert, and SHALL NOT submit or be dismissed while busy.

#### Scenario: Submit

- **GIVEN** an open form dialog
- **WHEN** the user activates the submit button
- **THEN** the submit callback is called once

### Requirement: Entity CRUD screen

`EntityCrudScreen` SHALL compose the list view, a form dialog generated from field definitions (text, email, number, multiline, select), a delete confirmation shown while a delete target is set, and a toast. It SHALL be fully controlled: it SHALL NOT fetch, validate or persist, and SHALL work with any state source.

#### Scenario: Delete needs confirmation

- **GIVEN** a CRUD screen with a delete target set
- **WHEN** it renders
- **THEN** a confirmation dialog is shown and confirming or cancelling calls the matching callbacks
