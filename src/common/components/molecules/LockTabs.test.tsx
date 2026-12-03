import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LockedChip } from "../atoms/LockedChip";
import { LockToggle } from "./LockToggle";
import { PartTabs } from "./PartTabs";
import { TabbedPage } from "./TabbedPage";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

describe("LockedChip", () => {
  it("says Locked in text", () => {
    render(<LockedChip />);
    expect(screen.getByText("Locked")).toBeTruthy();
  });
  it("takes its own text", () => {
    render(<LockedChip label="Confirmed" />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
});

describe("LockToggle", () => {
  it("names the action and reports the state", () => {
    const onToggle = vi.fn();
    const { rerender } = render(<LockToggle locked={false} onToggle={onToggle} />);
    const lock = screen.getByRole("button", { name: "Lock" });
    expect(lock.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(lock);
    expect(onToggle).toHaveBeenCalledTimes(1);
    rerender(<LockToggle locked onToggle={onToggle} />);
    expect(screen.getByRole("button", { name: "Unlock" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("can be disabled", () => {
    render(<LockToggle locked={false} onToggle={vi.fn()} disabled />);
    expect((screen.getByRole("button", { name: "Lock" }) as HTMLButtonElement).disabled).toBe(true);
  });
});

describe("TabbedPage", () => {
  const tabs = [{ id: "a", label: "Alpha" }, { id: "b", label: "Beta" }];
  it("shows the tab list and the page, and reports a change", () => {
    const onChange = vi.fn();
    render(<TabbedPage tabs={tabs} value="a" onChange={onChange} ariaLabel="Sections"><p>Page A</p></TabbedPage>);
    expect(screen.getByRole("tablist", { name: "Sections" })).toBeTruthy();
    expect(screen.getByRole("tab", { name: "Alpha" }).getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toBe("Page A");
    fireEvent.click(screen.getByRole("tab", { name: "Beta" }));
    expect(onChange).toHaveBeenCalledWith("b");
  });
});

describe("PartTabs", () => {
  it("switches content between built parts (uncontrolled)", () => {
    render(<PartTabs ariaLabel="Parts" parts={[{ id: "read", label: "Read", content: <p>Reading</p> }, { id: "notes", label: "Notes", content: <p>Notes body</p> }]} />);
    expect(screen.getByRole("tabpanel").textContent).toBe("Reading");
    fireEvent.click(screen.getByRole("tab", { name: "Notes" }));
    expect(screen.getByRole("tabpanel").textContent).toBe("Notes body");
  });

  it("marks an unbuilt part as upcoming and shows its notice", () => {
    render(<PartTabs ariaLabel="Parts" parts={[{ id: "read", label: "Read", content: <p>Reading</p> }, { id: "gen", label: "Generate", upcomingText: "Not built yet." }]} />);
    expect(screen.getByRole("tab", { name: /Generate/ }).textContent).toContain("Soon");
    fireEvent.click(screen.getByRole("tab", { name: /Generate/ }));
    expect(screen.getByText("Not built yet.")).toBeTruthy();
  });

  it("shows a single built part without a tab bar", () => {
    render(<PartTabs ariaLabel="Parts" parts={[{ id: "read", label: "Read", content: <p>Only</p> }]} />);
    expect(screen.queryByRole("tablist")).toBeNull();
    expect(screen.getByText("Only")).toBeTruthy();
  });

  it("can be controlled", () => {
    const onChange = vi.fn();
    render(<PartTabs ariaLabel="Parts" value="read" onChange={onChange} parts={[{ id: "read", label: "Read", content: <p>R</p> }, { id: "notes", label: "Notes", content: <p>N</p> }]} />);
    fireEvent.click(screen.getByRole("tab", { name: "Notes" }));
    expect(onChange).toHaveBeenCalledWith("notes");
    expect(screen.getByRole("tabpanel").textContent).toBe("R"); // the parent decides
  });
});
