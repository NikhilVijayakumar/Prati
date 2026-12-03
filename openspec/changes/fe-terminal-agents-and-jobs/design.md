# Design: Terminal sessions, agent launchers, jobs and service status

## Boundaries and interfaces

New files in the molecules and organisms tiers, exported through the tier indexes. `PtyTerminal` does not import xterm. It receives `loadXterm: () => Promise<{ Terminal, FitAddon }>` and uses a minimal structural type (`XtermLike`) so xterm's own types stay out of Prati's declarations.

## Decisions

1. **The terminal is a view over a stream.** It never starts a process: `subscribe(write)` gives output in, `onInput` and `onResize` give events out. Buffering output that arrives before the terminal is ready, and the process itself, belong to the caller.
2. **Theme, not hex, and live.** Colors come from `palette.background.paper`, `text.primary` and `primary.main`; the font from `typography.monoBody` with a `monospace` fallback (a plain MUI theme has no `monoBody`: a test covers this).
3. **Dependency injection, graceful absence.** The application names `@xterm/*` in its own code; a rejected loader sets an "unavailable" state with a notice and nothing throws. The loader is read once at mount, so passing a new function each render does not restart the terminal. Stylesheet import is left to the application so the library has no CSS side effects.
4. **Keep panes mounted.** `TerminalTabs` renders every pane and hides inactive ones, so scrollback survives tab switches; only the visible pane is exposed to assistive technology. Close acts on the active tab through a separate button, avoiding a button nested inside a tab.
5. **Availability and state as text.** `AgentSelect` appends a not-found suffix; `AgentLauncher` uses a tooltip and a disabled button; scope-required is an announced message, not a silent no-op. Job state, exit code and ended sessions are words.
6. **`CheckedValueForm` has no logic of its own:** `canSave` comes from the caller, so any rule such as "only after the current value was checked" is the caller's, and the form invalidates nothing by itself.
7. **Fixes to the source behavior:** the terminal no longer hard-codes dark colors; the Katha-style "expanded" page-height toggle is app layout and is omitted.

## Compatibility and failure modes

Additive. Missing xterm: notice. `ResizeObserver` absent: fits once on mount and when shown. Fit errors while the pane has no size are ignored. A hidden terminal does not fit.

## Knowledge and ADR

`knowledge/concepts/components/terminal-agents-and-jobs.md`. No ADR.
