# Tasks

## Implementation

- [x] Resolve the spacing policy and document it in `src/theme/tokens/spacing.ts`.
- [x] Add `radius`, `layout`, `zLayers`; set `shape.borderRadius` explicitly in both themes.
- [x] Replace spacing-as-radius usage in nine organisms.
- [x] Add `src/theme/tokens/spacing.test.ts`.
- [x] Delete the five brand documents, `knowledge/concepts/brand-context.md`, their coverage rows, and every reference in README, docs, requirements, knowledge and the design-audit prompt.
- [x] Update the design guide spacing/radius section, the visual-tokens knowledge concept, the requirement open decisions and the knowledge log.

## Verification record

- `npx vitest run`: 235 passed, 1 failed (`MdViewer.test.tsx` "renders markdown content", a timeout under full-suite load; the file passes alone, 4/4, with and without this change).
- `npm run lint`: passed. `npm run build`: passed.
- `python scripts/verify_knowledge.py`: passed (37 concepts, 0 errors, 0 warnings).
- Not run: browser visual comparison of the nine components; `openspec validate` (CLI not run in this session).

## Open

- Decide on `docs/raw/design-system/logo/company_logo.svg` and the git-ignored generated reports under `docs/raw/report/` (they still name the removed brand).
- LoadingState width contract (unchanged, still open).
