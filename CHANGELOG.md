# Changelog

## 1.1.0

Adds one component. No breaking changes.

- **`GraphExplorer`** (organism, built on Cytoscape.js): shows nodes and links with a shape per kind, a colour per state, select and double-click-to-drill callbacks, a `layers` or `force` layout and a legend of the kinds shown. It is named for screen readers with its size. `cytoscape` is a new dependency and is bundled into the library.
- Checked in a browser on a 178-task project; the test stubs the drawing library because jsdom has no canvas.

## 1.0.1

Release-pipeline fix. There are no code changes since 1.0.0.

- `1.0.0` was **never published**: its publish run failed because `package-lock.json` was out of sync with `package.json` (`npm ci` could not install the xterm and x-charts dev dependencies). The lockfile is fixed, and a clean checkout now passes install, lint, tests, build and pack. Everything described under 1.0.0 below ships in 1.0.1.
- `docs/index.md` and the version references now read 1.0.1.

## 1.0.0

First stable release. This is a **major** version: the default theme changed and one export was removed.

### Breaking changes

- **`createAstraTheme` is removed.** Use `createPratiTheme` (same arguments, same result). There is no alias.
- **The default theme looks different.** New contrast-checked light and dark palettes (warm stone and deep navy surfaces, no pure white or black), a teal `secondary` (it was gray), a gold `tertiary` role, a 2px primary focus ring, input outlines that meet 3:1 contrast, 8px button corners (were 6px) and a reduced-motion rule. Apps that override the primary color through `createPratiTheme` keep their own look. The legacy `colors.*` keys remain and hold the light-mode values; the full per-mode set is `colors.modes`.
- **Corner radius no longer comes from spacing tokens.** Components use the new `radius` tokens; three inner corners grow from 2px to 4px. `theme.shape.borderRadius` is fixed at 4px.
- **Motion:** `AnimatedHeroCharacter` no longer floats on its own (pointer parallax and hover stay), and the `HeroSection` typewriter caret blinks only while typing and is removed under reduced motion.
- **`PtyTerminal` and the charts need a loader from your app** (`loadXterm`, `loadChart`) because Prati does not depend on xterm or `@mui/x-charts`.
- Brand documents of another product were removed from the repository's docs and knowledge.

### Added

- **Entity screens and feedback:** `EntityCrudScreen`, `EntityListView`, `FormDialog`, `ConfirmDialog`, `AsyncStateView`, `StatusMessage`, `ConnectionBadge`, `CopyBox`, `EditablePrompt`.
- **App frame and start-up:** `AppShell`, `PratiProviders`, `BootStageCard`, `BootSequenceIndicator`, `BootAnimatedHeader`, `SplashScreen`, `ScrollSpyNav` (+ `useScrollSpy`), `SectionHeader`; `LanguageSelector` can group languages and run a step before changing language.
- **Versions, steps and media:** `LockToggle`, `LockedChip`, `StatusStepper`, `TabbedPage`, `PartTabs`, `PromptPasteLoop`, `DiffViewer`, `FieldDiff`, `MarkdownBody`, `MarkdownPanes`, `ImageThumb`, `Slideshow`, `ImageGallery`, `PictureCard`; `VersionHistorySelector` gains origin, note, locked marks and Restore; `MdViewer` can replace elements and show links as text.
- **Terminal, agents and jobs:** `PtyTerminal`, `TerminalTabs`, `AgentLauncher`, `AgentSelect`, `JobList`, `ServiceStatusList`, `CheckedValueForm`.
- **Metrics and filters:** `FilterBar`, `MetricsTable`, `DrillDownPanel`, `RankChart`, `TrendChart`, `ShareChart`.
- **Tokens:** `radius`, `layout`, `zLayers`, `colors.modes`; typography variants `hero` (dashboard figures) and `overline`; spacing policy documented (4px base unit, 8px rhythm).
- 89 components in total across the four tiers. All new components take their labels from props or language keys, use theme roles instead of hard-coded colors, and are covered by unit tests.

### Fixed

- Text and filled-color contrast now meets WCAG 2.1 AA in both modes (enforced by a test); image dialogs are named; step, lock, diff and connection state no longer rely on color alone.
- `ThemeProvider`'s `CssBaseline` scrollbar styles use the function form of `styleOverrides`.

### Not verified

Rendering in a real browser, at breakpoints, with assistive technology and in right-to-left layouts; the terminal and charts with the real xterm and chart libraries (unit tests use stand-ins).
