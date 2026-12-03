---
type: Concept
title: "Terminal Sessions, Agents, Jobs and Service Status"
description: "Prop-driven components for agent terminals, long runs, service checks and verified settings."
status: draft
generated: { by: anthropic/claude, at: 2026-12-03T00:00:00Z }
sources:
  - id: source-1
    resource: https://github.com/NikhilVijayakumar/Prati/blob/3e08389071e07af92f9bc0574c6d3bd00aea98ef/docs/raw/design-system/design.md
---

# Terminal Sessions, Agents, Jobs and Service Status

Components for tools that run coding agents and long jobs and that depend on local services. They are views: the process, the job runner and the service checks live elsewhere, and the components show what they are given and report what the user does.

## Components

- `PtyTerminal`: an xterm.js screen for a session that runs elsewhere. It receives output through a subscribe function, reports typed input and its size, stays mounted while hidden so scrollback is kept, takes its colors and font from the theme and changes them live without clearing the screen, and shows a notice when xterm could not be loaded. Prati does not depend on xterm: the application installs it and passes a loader (`loadXterm`), which is read once when the terminal mounts. The application imports xterm's stylesheet. A terminal captures the Tab key while it has focus; screen-reader mode is available but off by default.
- `TerminalTabs`: tabs for sessions with an ended state written out ("Ended (code 1)"), New and Close buttons (Close is named after the active session) and panes that stay mounted while hidden. The caller draws each pane.
- `AgentLauncher` and `AgentSelect`: buttons or a menu of coding agents. An agent that is not installed is disabled with the reason in text; when there is more than one scope (for example project folders) one must be chosen first, otherwise a message explains.
- `JobList`: long runs with their state in words, start time, exit code, a progress bar and Stop while running, and the latest output on demand.
- `ServiceStatusList`: one row per service with a connection state in words, detail text and a named Check button.
- `CheckedValueForm`: a value (for example a program path) that must be verified before it can be saved; editing it invalidates the last check; results are listed with their state in words.

## Documented boundaries

- Starting processes, choosing folders, running checks and saving belong to the application or its backend. Nothing here talks to a process or a network.
- Labels come from props or language keys such as `agent.*`, `terminal.*`, `jobs.*`, `service.check`, `check.*`, `action.stop`, `state.saved`, with English fallbacks.
- State is never color alone: states, exit codes and availability are text.
- Terminal behavior with a real pseudo-terminal, focus handling and screen readers has not been verified; unit tests use a stand-in for xterm.
