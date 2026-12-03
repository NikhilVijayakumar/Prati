# Design: Versioned documents, step progress and media components

## Boundaries and interfaces

New files in the atoms, molecules and organisms tiers, exported through the tier indexes. `MarkdownBody` is extracted from `MdViewer` so the viewer and `MarkdownPanes` share one renderer; `MdViewer` keeps its look and now forwards `components` and `linkMode`.

## Decisions

1. **Extend rather than duplicate `VersionHistorySelector`.** It had no consumer; the audited app's `VersionBar` is a superset, so the existing component gains optional props and keeps its defaults (hidden for one version). Its select now has an accessible name.
2. **One stepper.** The vertical list, horizontal graph and workflow trail differ only in layout, so `StatusStepper` takes `orientation`. State has three values (`todo`, `partial`, `done`) shared with the audited helpers. Selected (`aria-pressed`) and current (`aria-current="step"`) are separate because the work can be on a step other than the one being viewed.
3. **View only.** Diffs, version labels, step states and picture sources are computed by the caller. `FieldDiff` takes rows; `DiffViewer` takes text. This keeps components independent of any data layer.
4. **Fixes to the source behavior:** diff colors use `success.main` and `error.main` and keep `+`/`-` marks; step circles use the role's contrast text instead of pure white; the picture dialog and gallery dialog get names through the paper's `aria-label` (the dialog root does not name the dialog); the lock marker is text.
5. **`PromptPasteLoop` is controlled.** The reply text lives in the parent so a refusal cannot lose it.
6. **Copy image** converts non-PNG sources through a canvas, needs `ClipboardItem`, and reports failure instead of throwing.
7. **`ScrollSpyNav`-style rails and image editing panes are out of scope;** `ImageViewer` keeps its file-viewer role.

## Compatibility and failure modes

Additive; existing `VersionHistorySelector` and `MdViewer` tests pass unchanged. A markdown render failure shows the raw text. Missing `navigator.clipboard` or `ClipboardItem` shows "copy failed". A picture without `src` shows a named placeholder and disables its actions.

## Knowledge and ADR

`knowledge/concepts/components/versioned-documents-and-media.md`. No ADR.
