## ADDED Requirements

### Requirement: Contrast-checked color tokens

Every text color on the default canvas, paper and panel surfaces SHALL meet 4.5:1; every role color SHALL meet 4.5:1 as text on canvas and paper, as a filled color with its `contrastText`, and with `contrastText` on its hover shade; the focus ring and input outline SHALL meet 3:1 against canvas and paper. This applies in light and dark mode. Corresponds to `knowledge/concepts/visual-tokens-and-surfaces.md`.

#### Scenario: Role colors are readable

- **GIVEN** the exported `colors.modes.light` and `colors.modes.dark`
- **WHEN** each role is measured against canvas, paper, its `contrastText` and its hover shade
- **THEN** every text pair is at least 4.5:1 and the focus ring and outline are at least 3:1

### Requirement: No pure white or pure black

Surfaces, text and filled-color text in the default theme SHALL NOT be `#FFFFFF` or `#000000`.

#### Scenario: Tokens avoid the extremes

- **GIVEN** the color tokens of either mode
- **WHEN** canvas, paper, panel, text, secondary text and every `contrastText` are inspected
- **THEN** none is pure white or pure black

### Requirement: Light and dark share one structure

The two default themes SHALL share typography, spacing and shape and expose the same roles; only color values differ.

#### Scenario: Parity

- **GIVEN** `lightTheme` and `darkTheme`
- **WHEN** their typography, shape and role sets are compared
- **THEN** they are identical except for color values

### Requirement: Component colors follow the palette

Default component overrides SHALL derive their colors from `theme.palette`, so a theme created with `createPratiTheme` and a different primary color uses that color for focus rings and interactive states.

#### Scenario: Custom primary recolors the focus ring

- **GIVEN** a theme created with `createPratiTheme({ palette: { primary: { main: '#7C3AED' } } })`
- **WHEN** the focus-visible style of `MuiButtonBase` is read
- **THEN** its outline uses `#7C3AED`

### Requirement: Visible keyboard focus and reduced motion

The default theme SHALL show a 2px primary focus ring with a 2px offset for keyboard focus, and SHALL set animation and transition durations to near zero when `prefers-reduced-motion: reduce` is active.

#### Scenario: Reduced motion

- **GIVEN** a user whose system requests reduced motion
- **WHEN** the application renders with the default theme
- **THEN** CSS animations and transitions do not run

### Requirement: Decorative motion does not loop

Components SHALL NOT run decorative animations indefinitely. `AnimatedHeroCharacter` SHALL NOT animate on its own (pointer parallax and hover remain); the `HeroSection` typewriter caret SHALL blink only while text is being typed and SHALL NOT appear under reduced motion, where the headline is shown at once.

#### Scenario: Typewriter finishes

- **GIVEN** a `HeroSection` with the typewriter variant
- **WHEN** all characters have been typed
- **THEN** no caret is rendered

#### Scenario: Typewriter with reduced motion

- **GIVEN** a user who requests reduced motion
- **WHEN** the typewriter headline renders
- **THEN** the full headline is present immediately and no caret is rendered

### Requirement: Theme factory name

The theme factory SHALL be exported as `createPratiTheme`. The former name `createAstraTheme` SHALL NOT be exported.

#### Scenario: Old name is gone

- **GIVEN** the package's exports
- **WHEN** a consumer imports `createAstraTheme`
- **THEN** the import does not resolve and the consumer uses `createPratiTheme` instead
