# Design: App frame, start-up screens and page navigation

## Boundaries and interfaces

New files in the molecules, organisms and templates tiers plus `src/common/providers`; the tier indexes and `src/lib.ts` re-export them. `LanguageSelector` stays in `src/common/localization` and keeps its export name; `LanguageDefinition` gains an optional field.

## Decisions

1. **Router-agnostic shell.** It takes `sections` and reports `onNavigate(id)`. Apps map ids to routes. Role logic is the app's: it sets `hidden`.
2. **One status vocabulary.** `pending|loading|success|error|skipped`, matching the two apps that share the code. The third app's `running` and `ok` are mapped in its glue; no alias type is exported.
3. **Status as text.** The stage's status is added as visually hidden text next to the title; the list is a polite live region. Decorative icons are hidden from assistive technology.
4. **Motion once.** Header and splash animate once; reduced motion renders static content. The earlier infinite spinner in the shell (sync in progress) is not part of this component; apps put their own state-bound indicator in `headerActions`.
5. **Scroll rail as links.** Unlike the existing decorative `VerticalStepIndicator`, each dot is a link with a tooltip, so keyboard and screen-reader users can use it. The active section is computed at a trigger ratio (default one third of the viewport) on scroll and resize; `useScrollSpy` is public so other layouts can reuse it.
6. **`showFrom` instead of an `sx` display override:** the rail's responsive `display` rule cannot be overridden by a caller's `sx`, so the breakpoint is a prop.
7. **Language selector:** the async step lives in the component (it owns the menu state); the loading of texts stays the app's job, passed as `onBeforeChange`. The provider keeps its static `translations` map: an app that loads languages lazily updates that map.
8. **Providers:** `PratiProviders` composes only Prati's own providers. Any other provider is added by the app.

## Compatibility and failure modes

Additive. `LanguageSelector` without props behaves as before. If `onBeforeChange` rejects, no language change happens. The shell reads `useMediaQuery` with `noSsr`; without `matchMedia` the narrow layout renders. Heavy animation is limited to framer-motion transitions that run once.

## Knowledge and ADR

`knowledge/concepts/components/app-frame-and-start-up.md`. No ADR.
