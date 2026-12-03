# Proposal: Spacing policy and removal of third-party brand material

## Why

The spacing guidance and the spacing tokens disagreed: the design guide says every spacing value is a multiple of 8px, while the tokens contain 4px (`internal`) and 12px (`sm`) steps. `knowledge/concepts/visual-tokens-and-surfaces.md` recorded this as an unresolved maintainer decision. Several components also passed spacing factors as `borderRadius`, which MUI multiplies by `shape.borderRadius` (4px), so corner radii were an accident of the spacing scale. Separately, the repository carried brand documents and references belonging to another product; Prati is a general component library and must not depend on or describe that brand.

## What Changes

- **design-tokens**: Resolve the spacing policy (4px base unit, 8px rhythm, two documented half-steps); add `radius`, `layout` and `zLayers` token groups; make `shape.borderRadius` explicit (4px); replace spacing-as-radius usage in nine organisms with `radius` tokens.
- **documentation**: Delete the five third-party brand documents under `docs/raw/design-system/brand/`, the knowledge concept `brand-context`, and every reference to that brand in README, docs, requirements, knowledge and the design-audit prompt.

## Scope

In scope: `src/theme/tokens/spacing.ts`, `src/theme/appTheme.ts`, the nine components below, the design guide's spacing section, knowledge and requirement text. Excluded: colors, typography, component redesign, public API removals, the `docs/raw/design-system/logo/company_logo.svg` asset (not named after the brand; decision pending), git-ignored generated audit reports under `docs/raw/report/`.

Components touched: AlertListItem, DecisionActionCard, EntityConfidenceRow, FeatureSegmentCard, MultiPhaseWorkflowDiagram, ProfileRevealCard, SummaryListItem, TimelineNode, WeeklyReportCard.

## Public API

Additive only: new exports `radius`, `layout`, `zLayers` from `src/theme/tokens/spacing.ts` (re-exported through the package root). Existing `spacing` keys and values are unchanged. No removals.

## Knowledge References

`knowledge/concepts/visual-tokens-and-surfaces.md` (spacing conflict resolved by this change), `knowledge/concepts/theming.md`, `knowledge/concepts/visual-design-principles.md`, `knowledge/practices/design-review.md`. Requirement package: `docs/requirements/knowledge-traceability/requirement.md` (open decision on spacing closed; brand-scope decision closed).

## Risks and open questions

Visual change is limited to corner radius: `spacing.internal` as radius (2px) becomes `radius.xs` (4px) in three places; all other radii keep their pixel value. The LoadingState width contract remains open. `company_logo.svg` and the ignored reports under `docs/raw/report/` still contain or imply the removed brand; deleting them needs a maintainer decision.

## Traceability

Change ID: `fe-spacing-policy-and-brand-removal`; branch: current working branch (`master`); not committed.
