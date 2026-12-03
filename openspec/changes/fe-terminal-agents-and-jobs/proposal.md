# Proposal: Terminal sessions, agent launchers, jobs and service status

## Why

Three internal apps run coding agents in an in-app terminal and each carries its own copy of the screen (the same xterm options, fit logic, keep-mounted views and "ended" handling), the tab strip, and the agent buttons with an "agent not found on PATH" hint (three more copies of the select). Two of them also list long runs and check local services (a CLI, ComfyUI, LM Studio) and verify a program path before saving it. Prati has none of these views, so each app re-implements them, with hard-coded dark colors and English text.

## What Changes

- **terminal-and-agents**: `PtyTerminal`, `TerminalTabs`, `AgentLauncher`, `AgentSelect`.
- **jobs-and-services**: `JobList`, `ServiceStatusList`, `CheckedValueForm`.
- **No dependency on xterm.** `PtyTerminal` takes a `loadXterm` loader from the application, so Prati never imports `@xterm/*`; the packages are dev dependencies of Prati only for its own tests.

## Scope

Excluded: starting or owning processes and pseudo-terminals, choosing working folders, running jobs or checks, saving settings, and the terminal's stylesheet (the app imports `@xterm/xterm/css/xterm.css`). The views take output, state and handlers as props.

## Public API

Additive exports: `PtyTerminal`, `TerminalTabs`, `AgentLauncher`, `AgentSelect`, `JobList`, `ServiceStatusList`, `CheckedValueForm` and their prop and item types (`TerminalTab`, `AgentOption`, `LauncherScope`, `JobItem`, `JobState`, `ServiceStatus`, `ValueCheck`). Required prop `loadXterm` on `PtyTerminal`. No new peer dependencies. No removals.

## Knowledge References

`knowledge/concepts/components/terminal-agents-and-jobs.md`, `knowledge/concepts/accessibility-and-inclusive-design.md`.

## Risks and open questions

Applications that never render `PtyTerminal` install nothing and their bundlers never look for xterm, because the package is named only in the application's own loader (a library that imported an optional peer itself would make Vite and webpack fail to resolve it in every consuming app). If the loader fails the component shows a notice. A terminal captures Tab (a known keyboard-trap limitation that is documented, not solved). Unit tests replace xterm with a stand-in, so real rendering, resize and clipboard behavior are not covered. Version `@xterm/xterm` 6 and `@xterm/addon-fit` 0.11 are the ones used by the audited apps.

## Traceability

Change ID: `fe-terminal-agents-and-jobs`; branch `master`; not committed. Follows `fe-versioned-documents-and-media`.
