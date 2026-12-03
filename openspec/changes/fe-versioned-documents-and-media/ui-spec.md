# UI/UX Specification: Versioned documents, step progress and media components

- **OpenSpec Change ID:** `fe-versioned-documents-and-media`
- **Related proposal:** `proposal.md` · **Specifications:** `specs/` · **Design:** `design.md`

## 1. Inventory and states

| Component | States |
|---|---|
| VersionHistorySelector | hidden (one version), shown, selected old/new, locked marks, restore enabled/disabled/busy |
| LockToggle, LockedChip | unlocked, locked, disabled |
| StatusStepper | per step: not started, in progress, finished; selected; current; horizontal, vertical with groups |
| TabbedPage, PartTabs | tab selected; part built, part upcoming; single part (no bar); controlled and uncontrolled |
| PromptPasteLoop | empty reply, has reply, busy, locked, refused (error), findings, done |
| DiffViewer, FieldDiff | lines add/remove/meta/context; fields changed/added/removed/same; nothing differs |
| MarkdownBody, MarkdownPanes | loading, rendered, empty, render failure (raw text fallback); split, source only, polished only |
| ImageThumb, Slideshow, ImageGallery | picture, loading placeholder; first/middle/last; single picture; dialog open and closed |
| PictureCard | no picture, picture, locked, large view, copied, copy failed |

## 2. Keyboard and focus

All controls are buttons, links or tabs. Slideshow: Left and Right arrows, Previous and Next, a button per picture; it takes focus when opened in the gallery dialog. Dialogs trap focus and Escape closes them (MUI). Diff region is focusable so it can be scrolled by keyboard. Tabs follow the MUI tab keyboard pattern.

## 3. Accessibility

State is never color alone: stepper names include the state words and count; locked uses text; findings and diff changes are written out (`Error:`, `Warning:`, `Changed`, `+`/`-`); copy results are live regions (`role="status"`, `alert` on failure). Dialogs have accessible names (the picture dialog from its alt text, the gallery dialog from its label). Placeholders keep the picture's name. Colors are theme roles (no hard-coded hex); filled step circles use the role's contrast text.

## 4. Localization

Props or language keys with English fallbacks: `lock.lock|unlock|locked`, `step.state.todo|partial|done`, `tabs.upcoming`, `paste.*` (`reply_label`, `prompt_label`, `reply_help`, `check`, `refused`, `findings`, `severity.error|warning`), `diff.*` (`field`, `before`, `after`, `none`, `changed`, `added`, `removed`), `panes.*` (`layout`, `split`, `source`, `polished`), `gallery.*` (`label`, `previous`, `next`), `picture.*` (`zoom`, `copy`, `download`), `state.copied`, `state.copy_failed`, `action.copy`, `action.close`, `action.save`.

## 5. Responsive behavior

Panes stack below the large breakpoint; the picture dialog and slideshow scale to the viewport (`maxWidth`, `maxHeight` in viewport units); the stepper scrolls horizontally when it does not fit; tabs scroll.

## 6. Verification

Unit tests per component. Not verified: browser rendering, dialog focus handling in a real browser, clipboard across browsers, screen readers, right-to-left.
