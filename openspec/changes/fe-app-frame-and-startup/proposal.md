# Proposal: App frame, start-up screens and page navigation

## Why

The audit found the same application frame rebuilt in three internal apps (a collapsible sidebar with a top bar, sync and theme buttons, badges and role-dependent sections; two of them differ only in nav items and the sync calls, one is hand-written CSS), the same start-up sequence UI copied between two apps and re-done in a third (identical files for the header and the stage list; one copy still says another product's name), a language menu duplicated with a hard-coded 18-language list and an async-load step, a scroll-position rail with a copy-pasted section header block repeated five times, and the same provider setup file in five apps. Prati has none of these, so each app maintains them, often with English strings and hard-coded colors.

## What Changes

- **app-frame**: `AppShell`, `PratiProviders`.
- **startup-and-navigation**: `BootStageCard`, `BootSequenceIndicator`, `BootAnimatedHeader`, `SplashScreen`, `ScrollSpyNav` (+ `useScrollSpy`), `SectionHeader`, and an extension of `LanguageSelector` (groups and an optional step before changing language).

## Scope

Excluded: routing, data loading, role logic, what a boot stage does, sync buttons (they go in `headerActions`), translations. `VerticalStepIndicator` is unchanged (decorative dots, not links) and is not reused for the scroll rail. `ThemeProvider` already includes `CssBaseline`, so `PratiProviders` only composes it with the language provider.

## Public API

Additive exports: `AppShell`, `ShellNavItem`, `ShellNavSection`, `ShellUser`, `AppShellProps`, `AppShellLabels`, `PratiProviders`, `BootStageCard`, `BootStageStatus`, `BootSequenceIndicator`, `BootSequenceStage`, `BootAnimatedHeader`, `SplashScreen`, `SplashLetter`, `ScrollSpyNav`, `ScrollSpyItem`, `useScrollSpy`, `SectionHeader`, `LanguageSelectorProps`. `LanguageDefinition` gains an optional `group`. `LanguageSelector` keeps working with no props. No removals.

## Knowledge References

`knowledge/concepts/components/app-frame-and-start-up.md`, `knowledge/concepts/localization-design.md`, `knowledge/concepts/accessibility-and-inclusive-design.md`, `knowledge/concepts/theming.md`.

## Risks and open questions

Stage statuses use `loading` (two apps) not `running` (a third); the third maps its values in its own glue. The shell uses `useMediaQuery` with `noSsr`, so it renders the desktop or mobile variant from the first paint in the browser; server rendering is not a goal. Browser verification of the drawer, breakpoints and animations has not been done.

## Traceability

Change ID: `fe-app-frame-and-startup`; branch `master`; not committed. Follows `fe-entity-screens-and-feedback`.
