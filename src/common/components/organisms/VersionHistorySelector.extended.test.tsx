import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { VersionHistorySelector } from "./VersionHistorySelector";

const entries = [
  { version: 1, createdAt: "2024-01-01T10:00:00Z", origin: "owner" },
  { version: 2, createdAt: "2024-01-02T10:00:00Z", note: "tightened", locked: true },
  { version: 3, createdAt: "2024-01-03T10:00:00Z" },
];
const base = { entries, latestVersion: 3, onVersionChange: vi.fn(), versionLabel: "Versions", latestLabel: "current" };

describe("VersionHistorySelector (extended)", () => {
  it("has an accessible name from its label", () => {
    render(<VersionHistorySelector {...base} selectedVersion={3} />);
    expect(screen.getByRole("combobox", { name: "Versions" })).toBeTruthy();
  });

  it("shows a single version only when asked", () => {
    const one = [entries[0]];
    const { container, rerender } = render(<VersionHistorySelector {...base} entries={one} selectedVersion={1} latestVersion={1} />);
    expect(container.firstChild).toBeNull();
    rerender(<VersionHistorySelector {...base} entries={one} selectedVersion={1} latestVersion={1} alwaysShow />);
    expect(screen.getByRole("combobox", { name: "Versions" })).toBeTruthy();
  });

  it("marks a locked selected version with the locked label", () => {
    render(<VersionHistorySelector {...base} selectedVersion={2} lockedLabel="Locked" />);
    expect(screen.getByText("Locked")).toBeTruthy();
  });

  it("offers Restore only for an older version and when a handler is given", () => {
    const onRestore = vi.fn();
    const { rerender } = render(<VersionHistorySelector {...base} selectedVersion={3} onRestore={onRestore} />);
    expect(screen.queryByRole("button", { name: "Restore" })).toBeNull();
    rerender(<VersionHistorySelector {...base} selectedVersion={1} onRestore={onRestore} restoreLabel="Restore" />);
    fireEvent.click(screen.getByRole("button", { name: "Restore" }));
    expect(onRestore).toHaveBeenCalledWith(1);
  });

  it("blocks Restore while busy or when the newest version is locked", () => {
    const { rerender } = render(<VersionHistorySelector {...base} selectedVersion={1} onRestore={vi.fn()} busy />);
    expect((screen.getByRole("button", { name: "Restore" }) as HTMLButtonElement).disabled).toBe(true);
    rerender(<VersionHistorySelector {...base} entries={entries.map((e) => (e.version === 3 ? { ...e, locked: true } : e))} selectedVersion={1} onRestore={vi.fn()} />);
    expect((screen.getByRole("button", { name: "Restore" }) as HTMLButtonElement).disabled).toBe(true);
  });
});
