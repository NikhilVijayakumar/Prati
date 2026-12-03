# Proposal: Versioned documents, step progress and media components

## Why

The two largest internal apps (about 200 screens) share one family of patterns that each keeps in its own copy: a version header with current and locked marks and Restore; a lock control and a "locked" marker (referenced in about 67 files); a numbered step trail in three forms (a vertical list, a horizontal graph, a workflow trail) that share one state-color map; tabs where unbuilt parts show an "upcoming" mark; a copy-the-prompt, paste-the-reply, check, save loop (about 29 files); a text diff and a field-by-field before/after view; markdown with private pictures and links shown as text; and a picture slideshow and picture card. Prati has a simple version selector and a basic markdown viewer but none of the rest, and the source copies hard-code colors (diff green and red, pure white on step circles), give an image dialog no accessible name, and rely on color for step state.

## What Changes

- **versions-and-steps**: extend `VersionHistorySelector` (origin, note, locked, Restore, always-show, accessible name); add `LockToggle`, `LockedChip`, `StatusStepper`, `TabbedPage`, `PartTabs`.
- **documents-and-media**: add `PromptPasteLoop`, `DiffViewer`, `FieldDiff`, `MarkdownBody`, `MarkdownPanes`, `ImageThumb`, `Slideshow`, `ImageGallery`, `PictureCard`; extend `MdViewer` (replaceable elements, links as text) by moving its rendering into `MarkdownBody`.

## Scope

Excluded: how versions, locks, steps or diffs are computed (callers pass already-computed data), where pictures come from (callers pass URLs), what approving or restoring does, image editing (zoom, pan, compare panes), timelines and canvases. `VerticalStepIndicator` and `MultiStepProgressIndicator` are unchanged (decorative or non-interactive). The test setup raises the async query timeout to 5 s because lazily imported markdown can exceed 1 s when the whole suite runs in parallel.

## Public API

Additive exports: `LockedChip`, `LockToggle`, `StatusStepper` (+ item and state types), `TabbedPage`, `PartTabs` (+ types), `PromptPasteLoop` (+ finding and label types), `DiffViewer`, `FieldDiff` (+ row types), `MarkdownBody`, `MarkdownPanes`, `ImageThumb`, `Slideshow`, `ImageGallery`, `PictureCard` (+ types). `VersionHistorySelector` gains optional props and `HistoryEntry` gains optional fields; defaults keep its behavior. `MdViewer` gains optional props. No removals.

## Knowledge References

`knowledge/concepts/components/versioned-documents-and-media.md`, `knowledge/concepts/accessibility-and-inclusive-design.md`.

## Risks and open questions

Copying an image uses `ClipboardItem` (secure context; not in every browser) and falls back to a "copy failed" message. The stepper's state words and the diff's change words come from language keys with English fallbacks. Behavior in a real browser (dialog focus, clipboard, scrolling rail) has not been verified.

## Traceability

Change ID: `fe-versioned-documents-and-media`; branch `master`; not committed. Follows `fe-app-frame-and-startup`.
