---
type: Concept
title: "App Frame, Start-up and Page Navigation"
description: "Prop-driven components for the app shell, start-up screens, language choice and in-page navigation."
status: draft
generated: { by: anthropic/claude, at: 2026-12-03T00:00:00Z }
sources:
  - id: source-1
    resource: https://github.com/NikhilVijayakumar/Prati/blob/3e08389071e07af92f9bc0574c6d3bd00aea98ef/docs/raw/design-system/design.md
---

# App Frame, Start-up and Page Navigation

Components for the parts that surround an application's pages. They take data and callbacks as props, keep only transient UI state (collapsed sidebar, open menu, scroll position) and do not depend on a router or a state library.

## Components

- `AppShell`: top bar, navigation sidebar and content area. From the medium breakpoint up the sidebar is permanent and can collapse to icons; below it the sidebar opens from a menu button and closes after navigation. Navigation is grouped into sections; items and sections can be hidden (for example by role), carry a badge count, and the active item is marked with `aria-current="page"`. It reports the chosen item id; the app navigates. A skip link leads to the content.
- `BootSequenceIndicator`, `BootStageCard`, `BootAnimatedHeader`, `SplashScreen`: a start-up experience. Stages are `pending`, `loading`, `success`, `error` or `skipped`; each stage's status is available as text, not only as an icon; the list is announced politely and marked busy while a stage loads; Retry is optional. Animations run once and are removed when the user asks for reduced motion.
- `LanguageSelector`: the language menu. Languages can be grouped under headings, and an optional step can run before a language is applied (for example loading its texts), with progress and a failure message that leaves the language unchanged.
- `ScrollSpyNav` and `useScrollSpy`: a rail of links, one per page section, that follows the scroll position and marks the current section; hidden below its breakpoint.
- `SectionHeader`: overline, title, optional status chip and lede for a page section.
- `PratiProviders`: theme (with CssBaseline) outside and language inside, in the order the components expect; the default themes are used when none are passed.

## Documented boundaries

- Labels come from props or language keys such as `shell.navigation`, `shell.collapse`, `shell.expand`, `shell.open_menu`, `shell.skip_to_content`, `boot.label`, `boot.status.<status>`, `action.retry` and `language.load_failed`, with English fallbacks.
- Which items a user may see, how data is loaded and what a stage does belong to the application.
- Colors, spacing and radius come from the theme and tokens.

Behavior is covered by unit tests; rendering in a browser, at breakpoints and with assistive technology has not been verified.
