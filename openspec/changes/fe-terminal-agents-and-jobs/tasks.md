# Tasks

## Implementation

- [x] Gap check: `TerminalViewer` shows log lines (not a pseudo-terminal) and stays; `ConnectionBadge` and `StatusMessage` reused; no existing agent, job or settings component.
- [x] `PtyTerminal`, `TerminalTabs`, `AgentLauncher`, `AgentSelect`.
- [x] `JobList`, `ServiceStatusList`, `CheckedValueForm`.
- [x] xterm as a dev dependency for Prati's own tests only; `PtyTerminal` takes a `loadXterm` loader (no optional peer: a library-side import of an optional package breaks consumers' bundlers).
- [x] Exports, README (loader example, catalog, counts), knowledge concept, log, coverage.
- [x] Unit tests for every component (xterm stand-in; missing-package case).

## Verification record

- Component tests (run on their own): 4 files, 27 tests (PtyTerminal 6, PtyTerminal unavailable 2, terminal tabs and agents 10, jobs and services 9).
- Found and fixed while testing: `PtyTerminal` crashed under a plain MUI theme (no `monoBody`); `AgentLauncher` rendered an empty alert when unblocked.
- Full suite, lint, build, knowledge and OpenSpec: see the session report (run once after waves 4 and 5).
- Not run: real xterm rendering, resize and clipboard, screen readers, RTL.

## Open

- A terminal traps Tab; a documented escape hatch is not implemented.
- Real-browser check of the loader and the stylesheet import in a consuming app.
- Backends (pseudo-terminal service, job runner, checks) are other libraries' work; see the handoff.
