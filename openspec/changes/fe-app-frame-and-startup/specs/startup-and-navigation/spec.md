## ADDED Requirements

### Requirement: Boot sequence

`BootSequenceIndicator` SHALL render the stages as a named list, SHALL be announced politely and marked busy while any stage is loading, and SHALL show Retry only when retry is allowed and a handler exists. `BootStageCard` SHALL convey each status (`pending`, `loading`, `success`, `error`, `skipped`) in text available to assistive technology and SHALL NOT rely on the icon alone.

#### Scenario: Status in words

- **GIVEN** a stage with status `error`
- **WHEN** it renders
- **THEN** its accessible text includes the title and "Failed" (or the localized text)

### Requirement: Motion runs once and respects reduced motion

`BootAnimatedHeader` and `SplashScreen` SHALL run their reveal once and SHALL NOT loop; when the user requests reduced motion the header SHALL be static and the splash SHALL call `onDone` after a short pause without animating. `SplashScreen` SHALL call `onDone` exactly once.

#### Scenario: Splash completes once

- **GIVEN** a splash with a 1000 ms duration
- **WHEN** more than 1000 ms elapse
- **THEN** `onDone` has been called exactly once

### Requirement: Language selector steps

`LanguageSelector` SHALL list languages with the same `group` under that heading, SHALL work without props, and when `onBeforeChange` is given SHALL run it before changing the language, showing progress meanwhile. If it rejects, the language SHALL remain unchanged and a failure message SHALL be announced.

#### Scenario: Failed load

- **GIVEN** an `onBeforeChange` that rejects
- **WHEN** the user chooses another language
- **THEN** the current language stays and an alert is shown

### Requirement: Scroll position rail

`ScrollSpyNav` SHALL be a named navigation of real links, one per section, SHALL mark the section whose top has passed the trigger point with `aria-current="location"`, SHALL scroll to a section when its link is chosen (without animation under reduced motion), and SHALL be hidden below its configured breakpoint.

#### Scenario: Follows the scroll

- **GIVEN** three sections and a scroll position past the second section's trigger point
- **WHEN** the page scrolls
- **THEN** the second link is marked current

### Requirement: Section header

`SectionHeader` SHALL render an optional overline, a title whose heading level is configurable independently of its visual size, an optional status chip and an optional lede limited to the readable text width.

#### Scenario: Heading level

- **GIVEN** a section header with `titleComponent` h1
- **WHEN** it renders
- **THEN** the title is a level-1 heading
