## ADDED Requirements

### Requirement: Application shell structure

`AppShell` SHALL render a top bar with the brand and header actions, a navigation sidebar built from sections of items, and a main content area, with a skip link to the content. It SHALL be router-agnostic and report only the chosen item id.

#### Scenario: Frame and skip link

- **GIVEN** a shell with a brand, sections and content
- **WHEN** it renders on a wide screen
- **THEN** a named navigation, the brand, the content and a skip link to the content are present, and choosing an item reports its id

### Requirement: Application shell navigation items

Hidden items and hidden sections SHALL NOT render. The active item SHALL carry `aria-current="page"`. An item MAY show a badge count.

#### Scenario: Role-dependent navigation

- **GIVEN** a section marked hidden and an item marked hidden
- **WHEN** the shell renders
- **THEN** neither the section, its heading nor the item is in the document

#### Scenario: Active item

- **GIVEN** an active item id
- **WHEN** the shell renders
- **THEN** that item is marked as the current page

### Requirement: Application shell responsive sidebar

At the medium breakpoint and above the sidebar SHALL be permanent and collapsible to icons, and in the collapsed state each item SHALL keep an accessible name. Below it the sidebar SHALL open from a menu button and close after an item is chosen.

#### Scenario: Collapse

- **GIVEN** a wide screen and an expanded sidebar
- **WHEN** the user activates the collapse button
- **THEN** item labels disappear, each item remains a named button, and the button's name changes to "Expand sidebar"

#### Scenario: Narrow screen

- **GIVEN** a narrow screen
- **WHEN** the user opens the menu and chooses an item
- **THEN** the item id is reported and the navigation closes

### Requirement: Provider composition

`PratiProviders` SHALL nest the theme provider outside the language provider and use Prati's default light and dark themes when none are given.

#### Scenario: Defaults

- **GIVEN** `PratiProviders` with translations and languages only
- **WHEN** a child reads the theme and the language
- **THEN** it receives the default theme and the selected language's texts
