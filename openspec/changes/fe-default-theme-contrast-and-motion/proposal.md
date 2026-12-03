# Proposal: Contrast-checked default theme, motion and accessibility rules

## Why

The default theme failed or risked WCAG 2.1 AA in several places: primary text on the light canvas (4.28:1 for the generic indigo scale), filled secondary/success/warning/info colors with white text (2.4 to 4.1:1), dark-mode error text (3.9:1), and input borders far below 3:1. Surfaces and filled text used pure white, and component overrides read hard-coded token values, so a consumer's custom primary color did not recolor focus rings or bars. Two components ran decorative animations forever (an autonomous float and a typewriter caret that never stopped), and neither the theme nor those components honored the user's reduced-motion setting consistently. The design guide and the code disagreed on type tracking and variants (`hero`, `overline`).

## What Changes

- **default-theme**: New per-mode color tokens (`colors.modes`) with a contrast-checked role set (`primary`, `secondary`, `tertiary`, `success`, `error`, `warning`, `info`); palette, `tertiary` accent and component overrides built from them; visible 2px focus ring; 3:1 input outlines; reduced-motion rule; `createPratiTheme` replaces `createAstraTheme`, which is removed; `hero` and `overline` typography variants.
- **motion**: Remove the autonomous infinite float from `AnimatedHeroCharacter`; the `HeroSection` typewriter caret blinks only while typing and the headline appears at once under reduced motion.
- **documentation**: Design guide, token docs, README, knowledge and index reconciled with the code.

## Scope

Excluded: component redesign, heading scale beyond the existing compact h1-h6, font bundling (fonts are still not shipped; system fallbacks apply), `StatusActionCard` spinner (state-bound loading indicator, ends with the state), the gold/`crisis` color pairing (not part of the checked roles), applying layout/z-layer tokens.

## Public API

**Breaking (pre-1.0, next minor):** `createAstraTheme` is removed and replaced by `createPratiTheme`; consumers rename the import. Additive: `colors.modes`, `ColorRole`/`ColorMode` types, palette key `tertiary` (Button/Chip `color="tertiary"` typed), typography variants `hero` and `overline` values. Changed values: palette colors, button radius 6px to 8px, secondary color from gray to teal. Legacy `colors.*` keys remain and hold the light-mode values. Removed: `createAstraTheme` only.

## Knowledge References

`knowledge/concepts/visual-tokens-and-surfaces.md`, `knowledge/concepts/accessibility-and-inclusive-design.md`, `knowledge/concepts/theming.md`, `knowledge/practices/design-review.md`.

## Risks and open questions

Visible color change for every consumer of the default theme (deeper light-mode colors, teal secondary, gold tertiary, warm stone/navy surfaces); consumers that override the primary color keep their own look. `PlayableMediaCard` subtitle and `TimelineNode` accents use `secondary` and change from gray to teal. Other consumers' hard-coded colors are not affected. Browser visual comparison was not run.

## Traceability

Change ID: `fe-default-theme-contrast-and-motion`; branch: `master`; not committed. Builds on `fe-spacing-policy-and-brand-removal`.
