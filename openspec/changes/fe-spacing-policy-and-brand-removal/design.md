# Design: Spacing policy and removal of third-party brand material

## Boundaries and interfaces

`src/theme/tokens/spacing.ts` keeps `spacing` unchanged and adds `radius`, `layout` and `zLayers`. `src/theme/appTheme.ts` sets `shape.borderRadius` from `radius.xs` for both themes; MUI's default was already 4px, so this documents existing behavior. The package root re-exports the theme tokens, so the new names become public (additive).

## Decisions

1. **Policy over rewrite.** Changing `internal` or `sm` to fit a strict 8px grid would alter 38 usages across components. The policy is aligned to the tokens instead: 4px base unit, 8px rhythm for layout, two half-steps. A test enforces it.
2. **Radius as px strings.** A numeric `sx.borderRadius` is multiplied by `shape.borderRadius`, so px strings are unambiguous.
3. **Radius ladder** 4, 8, 12, 16, 24 matches the default design system's component radii; `xs` covers badges and inner boxes that previously borrowed `spacing.xs`.
4. **Layout and layer tokens** are provided but not yet applied by components. Marketing-scale section gaps and gutters are intentionally not adopted: gutters 16/32/48px and a 48px section gap follow the design guide.

## Compatibility and failure modes

Additive exports; no removals. Three inner radii grow from 2px to 4px. Consumers that read `theme.shape.borderRadius` get the same 4px as before. Name collisions at the package root were checked: `radius`, `layout`, `zLayers` are not otherwise exported.

## Knowledge and ADR

References: `knowledge/concepts/visual-tokens-and-surfaces.md`. No ADR: the policy is recorded in knowledge and the design guide.
