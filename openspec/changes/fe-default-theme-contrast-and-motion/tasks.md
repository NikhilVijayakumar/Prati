# Tasks

## Implementation

- [x] Add per-mode color tokens with seven contrast-checked roles; keep legacy flat keys.
- [x] Build palettes and component overrides from the tokens via the theme; add `tertiary`; focus ring, input outline, reduced-motion rule, AppBar/Drawer/Card/Button overrides.
- [x] Rename `createAstraTheme` to `createPratiTheme`; remove the old name (no alias, no deprecation period).
- [x] Add `hero` and `overline` typography per the design guide.
- [x] Stop the autonomous float in `AnimatedHeroCharacter`; caret only while typing and reduced-motion handling in `HeroSection`.
- [x] Tests: `colors.test.ts`, `appTheme.test.ts`, `HeroSection.motion.test.tsx`.
- [x] Reconcile design guide (colors, type scale, surfaces, buttons, CSS variables), token docs, theme rules, README, index and knowledge with the code.

## Verification record

- `npx vitest run`: 57 files, 266 tests passed (includes `colors.test.ts` with 72+ contrast assertions per role and mode, `appTheme.test.ts`, `HeroSection.motion.test.tsx`, `spacing.test.ts`).
- `npm run lint`: passed. `npm run build`: passed.
- `python scripts/verify_knowledge.py`: passed (37 concepts, 0 errors, 0 warnings). `python scripts/knowledge_coverage.py --check`: passed.
- `openspec validate fe-default-theme-contrast-and-motion`: valid; `fe-spacing-policy-and-brand-removal`: valid.
- Not run: browser visual comparison; screen-reader check of the typewriter headline.

## Open

- Browser comparison of light and dark rendering of the affected components, including `PlayableMediaCard` and `TimelineNode` (secondary color change).
- Font delivery (Inter / IBM Plex Mono are referenced, not bundled).
- Layout and z-layer tokens are defined but not yet applied by components.
- `crisis` color pairing (not contrast-checked).
