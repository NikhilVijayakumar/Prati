# UI/UX Specification: App frame, start-up screens and page navigation

- **OpenSpec Change ID:** `fe-app-frame-and-startup`
- **Related proposal:** `proposal.md` · **Specifications:** `specs/` · **Design:** `design.md`

## 1. Scope and inventory

Eight components and one extension. Colors, spacing, radius and focus come from the theme and tokens.

| Component | States |
|---|---|
| AppShell | wide expanded, wide collapsed, narrow closed, narrow open; active, disabled, badge, hidden items; with or without user block and header actions |
| BootStageCard | pending, loading, success, error, skipped; with or without detail or error text; last stage (no connector) |
| BootSequenceIndicator | idle, busy (a stage loading), failed with Retry, complete |
| BootAnimatedHeader | animated (once), static (reduced motion or `animated=false`), with or without subtitle |
| SplashScreen | revealing, done; brand text, logo, or acronym letters; reduced motion |
| LanguageSelector | closed, open, loading (menu items disabled, busy trigger), failed, grouped, flat |
| ScrollSpyNav | hidden (below breakpoint), shown, active section, focus |
| SectionHeader | with or without overline, chip, lede; centered or start aligned |

## 2. Keyboard and focus

Shell: skip link is the first tab stop and becomes visible on focus; the collapse and menu buttons and every nav item are buttons; on a narrow screen the open drawer traps focus and Escape closes it (MUI Drawer). Scroll rail: each dot is a link with a 24px target and a tooltip; Enter follows it. Language menu: arrow keys, Escape (MUI Menu). Focus ring: theme default.

## 3. Accessibility

Navigations are named. The active item uses `aria-current="page"` (shell) or `"location"` (rail). Boot status is text, not only an icon or color; the list is `aria-live="polite"` and `aria-busy` while loading. Decorative icons and per-letter animation spans are hidden from assistive technology while the heading keeps one accessible name. Failures use `role="alert"`. Animations run once, never loop, and are removed under reduced motion.

## 4. Localization

Props first, then language keys with English fallbacks: `shell.navigation|collapse|expand|open_menu|skip_to_content`, `boot.label`, `boot.status.pending|loading|success|error|skipped`, `action.retry`, `language.load_failed`. Right-to-left layout has not been verified.

## 5. Responsive behavior

Shell switches at the medium breakpoint (permanent drawer, 260 px expanded / 64 px collapsed, versus temporary drawer). The rail is hidden below its breakpoint (large by default). Boot card is full width up to 480 px. Section header wraps its chip.

## 6. Verification

Unit tests per component. Not verified: browser rendering at breakpoints, drawer behavior with a real viewport, screen readers, RTL.
