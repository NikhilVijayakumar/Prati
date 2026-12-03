# Design: Contrast-checked default theme, motion and accessibility rules

## Boundaries and interfaces

`src/theme/tokens/colors.ts` holds `colors.modes.{light,dark}` (surfaces, text, outline, seven roles with `main`/`dark`/`light`/`contrastText`) plus the legacy flat keys (light-mode values). `src/theme/appTheme.ts` builds each theme from one mode, with `buildComponents(mode)` for overrides. `createPratiTheme` merges overrides; the old `createAstraTheme` name is removed, not aliased (Prati's consumers are the maintainer's own projects and rename the import). `tertiary` is added to MUI's palette by module augmentation, with typed `color="tertiary"` on Button and Chip.

## Decisions

1. **Per-mode token set, one test.** Palette values were derived by moving only lightness until each pair passes with a margin (4.6 vs 4.5). `colors.test.ts` re-checks them, so a future edit cannot regress.
2. **Filled text is a surface color,** not white/black: the light canvas in light mode, the dark canvas in dark mode. This is why dark-mode hover shades are lighter (a darker fill fails 4.5:1).
3. **Overrides read the palette** (`({ theme }) => ...`) so consumers' palette overrides take effect. Only the input outline is a mode token because MUI has no palette key for it.
4. **Type scale stays compact.** h1-h6 and weights are unchanged (400/500 body and UI, 600/700 headings); `hero` follows the design guide (dashboard KPIs) and `overline` the guide's section-label size.
5. **Motion:** a global reduced-motion rule in `MuiCssBaseline`, and component fixes where the loop was in code. The `StatusActionCard` spinner is kept: it runs only while a check is in progress.
6. **Fonts** are not bundled (unchanged); system fallbacks apply.

## Compatibility and failure modes

Additive API plus changed values (see proposal). If a consumer sets `palette.mode` without matching tokens, the overrides still read their palette. `MuiCssBaseline.styleOverrides` is a function of the theme; consumers that spread their own CssBaseline overrides should merge, not replace.

## Knowledge and ADR

References: `knowledge/concepts/visual-tokens-and-surfaces.md`. No ADR.
