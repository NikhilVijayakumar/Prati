# UI/UX Specification: Spacing policy and removal of third-party brand material

- **OpenSpec Change ID:** `fe-spacing-policy-and-brand-removal`
- **Related proposal:** `proposal.md` · **Specifications:** `specs/` · **Design:** `design.md`

## 1. Purpose and scope

This change adds tokens and replaces how nine organisms obtain corner radius. It introduces no new screen, state, interaction, copy or localization. The visible effect is limited to corner radius.

## 2. Component inventory

| Component | Radius before | Radius after | Requirement |
|---|---|---|---|
| AlertListItem, DecisionActionCard, WeeklyReportCard, SummaryListItem (outer) | `spacing.xs` = 4px | `radius.xs` 4px | Radius tokens |
| FeatureSegmentCard | `spacing.md` = 8px | `radius.sm` 8px | Radius tokens |
| MultiPhaseWorkflowDiagram, ProfileRevealCard | `theme.spacing(2)` = 16px | `radius.lg` 16px | Radius tokens |
| EntityConfidenceRow, TimelineNode, SummaryListItem (inner) | `spacing.internal` = 2px | `radius.xs` 4px | Radius tokens |

## 3. States, keyboard, accessibility, localization, responsive behavior

Not applicable: no state, focus order, label, text or breakpoint changes. Colors and text are unchanged, so contrast and theme parity are unaffected.

## 4. Verification

Unit tests on the tokens and on `theme.shape.borderRadius`; existing component tests; lint and build. Visual comparison in a browser: not run (see tasks).
