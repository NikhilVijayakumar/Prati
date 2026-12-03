---
type: Concept
title: "Visual Tokens and Surfaces"
description: "Design guidance describes semantic color, spacing, typography and elevation."
status: draft
generated: { by: openai/codex, at: 2026-10-30T00:00:00Z }
sources:
  - id: source-1
    resource: https://github.com/NikhilVijayakumar/Prati/blob/3e08389071e07af92f9bc0574c6d3bd00aea98ef/docs/raw/design-system/design.md
  - id: source-2
    resource: https://github.com/NikhilVijayakumar/Prati/blob/3e08389071e07af92f9bc0574c6d3bd00aea98ef/docs/raw/design-system/rules/atomic-rules.md
  - id: source-3
    resource: https://github.com/NikhilVijayakumar/Prati/blob/3e08389071e07af92f9bc0574c6d3bd00aea98ef/docs/raw/design-system/rules/mui-tokens.md
  - id: source-4
    resource: https://github.com/NikhilVijayakumar/Prati/blob/3e08389071e07af92f9bc0574c6d3bd00aea98ef/docs/raw/design-system/rules/theme.md
---

# Visual Tokens and Surfaces

The default theme uses an indigo primary, warm stone light and deep navy dark surfaces with separate paper surfaces, a gold accent role (`tertiary`) reserved for meaning, semantic status colors and understated dividers. Values live per mode in `src/theme/tokens/colors.ts`. Neither mode uses pure white or pure black for surfaces or text, and both share one structure; only token values differ. Text, role colors, focus ring and input outlines are checked against WCAG 2.1 AA by a unit test (`colors.test.ts`); the test covers the tokens, not every component's actual rendering. In dark mode the hover shade is lighter than the base so filled text keeps its contrast.

Spacing policy (maintainer decision, 2026-12-03): the base unit is 4px and layout rhythm moves in 8px steps. Every spacing step is a multiple of 4px and every step from `md` upward is a multiple of 8px; only `internal` (4px) and `sm` (12px) are off the 8px rhythm, as the half-steps allowed inside dense components. This replaces the earlier "all multiples of 8px" statement; token values did not change. A unit test (`src/theme/tokens/spacing.test.ts`) enforces the policy for the exported tokens; it does not prove that every hard-coded value in every component follows it.

Corner radius has its own token group (`radius`: 4, 8, 12, 16, 24 px and a circle). Components must not derive radius from spacing tokens: a numeric `sx.borderRadius` is a multiple of `theme.shape.borderRadius`, which is fixed at 4px. The mockup guidance describes CSS-variable mappings and specific generated artifacts; those are not established requirements for every React component.
