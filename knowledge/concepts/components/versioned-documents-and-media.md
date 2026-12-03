---
type: Concept
title: "Versioned Documents, Steps and Media"
description: "Prop-driven components for versions and locks, step progress, tabs, copy-and-paste agent loops, diffs, markdown and pictures."
status: draft
generated: { by: anthropic/claude, at: 2026-12-03T00:00:00Z }
sources:
  - id: source-1
    resource: https://github.com/NikhilVijayakumar/Prati/blob/3e08389071e07af92f9bc0574c6d3bd00aea98ef/docs/raw/design-system/design.md
---

# Versioned Documents, Steps and Media

Components for tools that keep versions of documents and pictures, move work through steps, and exchange text with an outside agent. They take data and callbacks as props, hold only transient UI state and make no assumption about where data comes from. The meaning of locking, restoring or approving belongs to the application.

## Components

- `VersionHistorySelector`: a version list that can show where each version came from (origin and note), mark locked versions and the newest one, show a locked marker for the selected version, and offer Restore for an older version (blocked while busy or when the newest version is locked). It stays hidden for a single version unless asked to show.
- `LockToggle` and `LockedChip`: lock and unlock control (its name states the action, `aria-pressed` the state) and a text marker for a locked item.
- `StatusStepper`: numbered steps, each finished, in progress or not started, horizontal for a workflow trail or vertical with group headings. Every step is a button whose name includes its number, label, state and count, so state never relies on color. The step being worked on can differ from the one being looked at.
- `TabbedPage` and `PartTabs`: tabs above a page, and tabs for the parts of one view where parts that are not built yet show an "upcoming" mark and a notice; a single built part renders without tabs.
- `PromptPasteLoop`: copy a prompt out, paste the reply, check and save it. The pasted text stays with the caller, so a refusal keeps it; findings and errors are written out with their severity.
- `DiffViewer` and `FieldDiff`: a unified text diff that keeps its `+` and `-` marks, and a before/after table of fields that differ with the kind of change written out. Comparing is done by the caller.
- `MarkdownBody` and `MarkdownPanes`: styled markdown that can replace elements (for example images from a private store) and can show links as plain text so a click never navigates the host window; and source and rendered markdown side by side or alone with a Copy button. `MdViewer` uses `MarkdownBody` and accepts the same options.
- `ImageThumb`, `Slideshow`, `ImageGallery`, `PictureCard`: pictures with a placeholder while loading, a slideshow with Previous and Next that wrap, a dot per picture and arrow keys, a thumbnail grid that opens it in a named dialog, and a picture card with view large, copy as PNG, download, a lock toggle and slots for extra badges and actions. Resolving picture sources is the caller's job.

## Documented boundaries

- Labels come from props or language keys such as `lock.lock|unlock|locked`, `step.state.todo|partial|done`, `tabs.upcoming`, `paste.*`, `diff.*`, `panes.*`, `gallery.*`, `picture.*` and `state.copied|copy_failed`, with English fallbacks.
- Dialogs are named; decorative icons are hidden from assistive technology; success and failure of copy are announced.
- Browser rendering, screen-reader output and clipboard behavior across browsers have not been verified; copying an image needs a secure context and `ClipboardItem` support.
