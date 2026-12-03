import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AgentSelect } from "../molecules/AgentSelect";
import { AgentLauncher } from "./AgentLauncher";
import { TerminalTabs, type TerminalTab } from "./TerminalTabs";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

const agents = [{ id: "claude", label: "Claude Code", installed: true }, { id: "codex", label: "Codex CLI", installed: false }];

describe("AgentSelect", () => {
  it("lists agents and disables those that are not installed, with the reason in text", () => {
    render(<AgentSelect agents={agents} value="claude" onChange={vi.fn()} label="Agent" />);
    fireEvent.mouseDown(screen.getByRole("combobox", { name: "Agent" }));
    const codex = screen.getByRole("option", { name: "Codex CLI (not found on PATH)" });
    expect(codex.getAttribute("aria-disabled")).toBe("true");
    expect(screen.getByRole("option", { name: "Claude Code" }).getAttribute("aria-disabled")).toBeNull();
  });
  it("reports the chosen agent", () => {
    const onChange = vi.fn();
    render(<AgentSelect agents={[...agents, { id: "agy", label: "Antigravity", installed: true }]} value="claude" onChange={onChange} label="Agent" />);
    fireEvent.mouseDown(screen.getByRole("combobox", { name: "Agent" }));
    fireEvent.click(screen.getByRole("option", { name: "Antigravity" }));
    expect(onChange).toHaveBeenCalledWith("agy");
  });
});

describe("AgentLauncher", () => {
  it("starts an installed agent and disables one that is not installed", () => {
    const onStart = vi.fn();
    render(<AgentLauncher agents={agents} onStart={onStart} />);
    fireEvent.click(screen.getByRole("button", { name: "Claude Code" }));
    expect(onStart).toHaveBeenCalledWith("claude");
    expect((screen.getByRole("button", { name: "Codex CLI" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("disables everything while busy and announces an error", () => {
    render(<AgentLauncher agents={agents} onStart={vi.fn()} busy error="Could not start" />);
    expect((screen.getByRole("button", { name: "Claude Code" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByRole("alert").textContent).toBe("Could not start");
  });

  it("requires a scope when there are several, and starts once one is chosen", () => {
    const onStart = vi.fn();
    const scopes = [{ id: "a", label: "Checkout A" }, { id: "b", label: "Checkout B" }];
    const { rerender } = render(<AgentLauncher agents={agents} onStart={onStart} scopes={scopes} scopeId="" onScopeChange={vi.fn()} />);
    expect(screen.getByRole("status").textContent).toBe("Choose which folder to work in.");
    rerender(<AgentLauncher agents={agents} onStart={onStart} scopes={scopes} scopeId="a" onScopeChange={vi.fn()} />);
    expect(screen.getByRole("status").textContent).toBe("");
    fireEvent.click(screen.getByRole("button", { name: "Claude Code" }));
    expect(onStart).toHaveBeenCalledWith("claude");
  });

  it("shows no scope picker for a single scope", () => {
    render(<AgentLauncher agents={agents} onStart={vi.fn()} scopes={[{ id: "a", label: "Only" }]} />);
    expect(screen.queryByRole("combobox")).toBeNull();
  });
});

describe("TerminalTabs", () => {
  const tabs: TerminalTab[] = [{ id: "t1", title: "proj / claude", subtitle: "Agent" }, { id: "t2", title: "build / App", exited: 1 }];
  const tabsView = (props: Partial<Parameters<typeof TerminalTabs>[0]> = {}) =>
    render(<TerminalTabs tabs={tabs} activeId="t1" onSelect={vi.fn()} onClose={vi.fn()} ariaLabel="Terminals" renderPane={(tab, active) => <p data-testid={`pane-${tab.id}`}>{active ? "active" : "idle"}</p>} {...props} />);

  it("is a named tab list with the ended state in words", () => {
    tabsView();
    expect(screen.getByRole("tablist", { name: "Terminals" })).toBeTruthy();
    expect(screen.getByRole("tab", { name: /proj \/ claude/ }).getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tab", { name: /build \/ App/ }).textContent).toContain("Ended (code 1)");
  });

  it("keeps every pane mounted and shows only the active one", () => {
    tabsView();
    expect(screen.getByTestId("pane-t1").textContent).toBe("active");
    expect(screen.getByTestId("pane-t2").textContent).toBe("idle"); // mounted although hidden
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1); // only the visible one is exposed
  });

  it("reports selection, new and close of the active tab", () => {
    const onSelect = vi.fn();
    const onClose = vi.fn();
    const onNew = vi.fn();
    tabsView({ onSelect, onClose, onNew });
    fireEvent.click(screen.getByRole("tab", { name: /build \/ App/ }));
    expect(onSelect).toHaveBeenCalledWith("t2");
    fireEvent.click(screen.getByRole("button", { name: "Close proj / claude" }));
    expect(onClose).toHaveBeenCalledWith("t1");
    fireEvent.click(screen.getByRole("button", { name: "New" }));
    expect(onNew).toHaveBeenCalled();
  });

  it("says so when there are no sessions", () => {
    tabsView({ tabs: [], activeId: "" });
    expect(screen.getByText("No terminal is open.")).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Close/ })).toBeNull();
  });
});
