## ADDED Requirements

### Requirement: Prompt and paste loop

`PromptPasteLoop` SHALL show a copyable prompt and a reply box whose text is held by the caller, SHALL keep Save and Check disabled while the reply is blank, busy or locked, SHALL show a refusal with a message that the text is kept, and SHALL list findings with severity in words.

#### Scenario: Refusal keeps the text

- **GIVEN** a reply that the caller's check refused
- **WHEN** the component renders with an error
- **THEN** the reply box still holds the text and the error says the text is kept

### Requirement: Diff views

`DiffViewer` SHALL render a unified diff one line per row, keeping `+` and `-` marks, as a focusable named region. `FieldDiff` SHALL list fields that differ with the kind of change written out, optionally also unchanged fields, and SHALL say when nothing differs.

#### Scenario: No difference

- **GIVEN** field rows that are all unchanged
- **WHEN** `FieldDiff` renders
- **THEN** a "No differences" notice is shown

### Requirement: Markdown rendering

`MarkdownBody` SHALL render markdown with the theme's colors, SHALL show a message for blank content, SHALL allow elements to be replaced, and in `text` link mode SHALL render links as plain text. `MarkdownPanes` SHALL show source and rendered panes side by side or either alone, in controlled or uncontrolled layout, with a Copy button that announces its result; the source pane MAY be replaced by a custom node.

#### Scenario: Links as text

- **GIVEN** markdown with a link and link mode `text`
- **WHEN** it renders
- **THEN** the link text is present and no link element exists

### Requirement: Pictures

`Slideshow` SHALL show one picture with its caption, Previous and Next buttons that wrap around, a button per picture marking the current one, a position count and arrow-key navigation. `ImageGallery` SHALL open the slideshow at the chosen thumbnail in a named dialog. `PictureCard` SHALL offer view large (named dialog), copy as PNG and download, SHALL disable them without a picture, SHALL announce copy success or failure, and SHALL show a lock toggle only when a handler is given.

#### Scenario: Gallery opens at the chosen picture

- **GIVEN** a gallery of three pictures
- **WHEN** the second thumbnail is chosen
- **THEN** a named dialog shows the second picture and "2 / 3"
