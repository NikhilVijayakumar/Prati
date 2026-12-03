# Tasks

## Implementation

- [x] Gap check: `VersionHistorySelector` (extend), `MdViewer` (extract `MarkdownBody`), `ImageViewer` (unchanged, different role), `VerticalStepIndicator`/`MultiStepProgressIndicator` (unchanged), `Notification`/`CopyBox` (reused).
- [x] `LockedChip`, `LockToggle`, `StatusStepper`, `TabbedPage`, `PartTabs`.
- [x] `PromptPasteLoop`, `DiffViewer`, `FieldDiff`.
- [x] `MarkdownBody`, `MarkdownPanes`, `MdViewer` options.
- [x] `ImageThumb`, `Slideshow`, `ImageGallery`, `PictureCard`.
- [x] Extend `VersionHistorySelector`.
- [x] Exports, README and index counts, knowledge concept, log, coverage.
- [x] Unit tests for every component; async query timeout raised to 5 s in the test setup (lazy markdown import flaked under full-suite load).

## Verification record

- Wave-3 tests: 9 test files, 58 tests (lock and tabs, gallery, picture card, stepper, paste loop, diff views, markdown, extended version selector).
- Full suite: 397 tests passed in three consecutive runs; lint and build passed; knowledge, coverage and OpenSpec checks passed (see the session report for the final run).
- Not run: browser rendering, dialog focus handling in a real browser, clipboard across browsers, screen readers, RTL.

## Open

- Apps compute versions, steps, diffs and picture URLs and map them to these props; confirm the language keys with their translation files.
- Image zoom/pan/compare panes, timelines and canvases remain app code.
- Waves 4 and 5 (terminal and agents; usage and health) are separate changes.
