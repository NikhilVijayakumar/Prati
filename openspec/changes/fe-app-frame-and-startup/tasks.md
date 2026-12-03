# Tasks

## Implementation

- [x] Gap check: `ThemeProvider` already includes `CssBaseline`; `VerticalStepIndicator` is decorative; `LanguageSelector` lacks groups and the async step; `ThemeToggle` unchanged.
- [x] `AppShell`, `PratiProviders`.
- [x] `BootStageCard`, `BootSequenceIndicator`, `BootAnimatedHeader`, `SplashScreen`.
- [x] `ScrollSpyNav`, `useScrollSpy`, `SectionHeader`.
- [x] Extend `LanguageSelector` (groups, `onBeforeChange`, failure message); `LanguageDefinition.group`.
- [x] Exports, README catalog and counts, knowledge concept, log, coverage.
- [x] Unit tests for every component and the extension.

## Verification record

- Wave-2 tests: 9 test files, 40 tests (AppShell wide, collapsed, controlled, narrow; boot stages and sequence; header; splash; scroll rail; section header; providers; language selector).
- Full suite, lint, build, knowledge, OpenSpec: see the session report for this change.
- Not run: browser rendering and breakpoints, drawer focus trap in a real browser, screen readers, RTL.

## Open

- Apps map their own stage names and nav ids; confirm the label keys with their translation files.
- `ThemeToggle` still has a hard-coded English aria-label (existing, unchanged here).
- Later waves (versioned documents, terminal, usage) are separate changes.
