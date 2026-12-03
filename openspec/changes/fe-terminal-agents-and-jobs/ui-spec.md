# UI/UX Specification: Terminal sessions, agent launchers, jobs and service status

- **OpenSpec Change ID:** `fe-terminal-agents-and-jobs`
- **Related proposal:** `proposal.md` · **Specifications:** `specs/` · **Design:** `design.md`

## 1. Inventory and states

| Component | States |
|---|---|
| PtyTerminal | loading (packages loading), ready, unavailable (notice), hidden (mounted, not shown) |
| TerminalTabs | no sessions, sessions running, session ended with exit code, active tab, with or without New |
| AgentLauncher | agents installed and not, busy, start error, scope required (several scopes, none chosen), scope chosen, single scope (no picker) |
| AgentSelect | installed and not installed options, selected |
| JobList | empty, running (progress, Stop), done, failed (exit code), stopped, output hidden or shown |
| ServiceStatusList | connected, unhealthy, disconnected, checking (Check disabled), with or without detail |
| CheckedValueForm | unchecked (Save disabled), checked (Save enabled), blank (Verify disabled), busy, error, results, saved |

## 2. Keyboard and focus

Tabs follow the MUI tab keyboard pattern. Buttons are normal tab stops. The terminal takes focus on click and **captures Tab and most keys while focused** (documented limitation of terminals; the surrounding controls stay reachable by clicking out or using the tab strip). The job output block is focusable so long output can be scrolled by keyboard. Enter in the checked-value form verifies.

## 3. Accessibility

The terminal is a named region; screen-reader mode is available and off by default. Ended sessions, job states, agent availability, connection states and check results are text, never color alone. Errors use alerts; the saved confirmation is a status. Progress bars have names. Decorative icons are hidden.

## 4. Localization

Props or language keys with English fallbacks: `agent.not_found`, `agent.not_found_named`, `agent.start`, `agent.open_in`, `agent.scope`, `agent.scope_required`, `terminal.exited` (`{code}`), `terminal.new`, `terminal.close` (`{title}`), `terminal.empty`, `jobs.*` (`empty`, `label`, `state.*`, `show_output`, `hide_output`, `output`), `action.stop`, `service.check` (`{name}`), `check.verify`, `check.results`, `state.saved`.

## 5. Responsive behavior

Tabs scroll; the terminal fills its pane and refits on resize (`ResizeObserver`); job rows wrap; the launcher wraps its buttons.

## 6. Verification

Unit tests per component, with xterm and its fit add-on replaced by stand-ins (and one test where the import fails). Not verified: real terminal rendering, resize, clipboard, focus handling, screen readers.
