import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DiffViewer } from "./DiffViewer";
import { FieldDiff, type FieldDiffRow } from "./FieldDiff";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

describe("DiffViewer", () => {
  const text = "--- a\n+++ b\n@@ -1 +1 @@\n-old line\n+new line\n context";
  it("classifies lines and keeps the + and - marks", () => {
    const { container } = render(<DiffViewer text={text} ariaLabel="Changes" />);
    const kinds = [...container.querySelectorAll("[data-kind]")].map((n) => n.getAttribute("data-kind"));
    expect(kinds).toEqual(["meta", "meta", "meta", "remove", "add", "context"]);
    expect(screen.getByText("-old line")).toBeTruthy();
    expect(screen.getByText("+new line")).toBeTruthy();
  });
  it("is a focusable, named region so it can be scrolled by keyboard", () => {
    render(<DiffViewer text={text} ariaLabel="Changes" />);
    expect(screen.getByRole("region", { name: "Changes" }).getAttribute("tabindex")).toBe("0");
  });
});

describe("FieldDiff", () => {
  const rows: FieldDiffRow[] = [
    { field: "name", before: "Ana", after: "Anna", change: "changed" },
    { field: "age", before: "", after: "30", change: "added" },
    { field: "city", before: "Pune", after: "Pune", change: "same" },
    { field: "nick", before: "A", after: "", change: "removed" },
  ];
  it("lists only the fields that differ, naming the kind of change", () => {
    render(<FieldDiff rows={rows} ariaLabel="Differences" />);
    expect(screen.getByRole("table", { name: "Differences" })).toBeTruthy();
    expect(screen.getByText("Changed")).toBeTruthy();
    expect(screen.getByText("Added")).toBeTruthy();
    expect(screen.getByText("Removed")).toBeTruthy();
    expect(screen.queryByText("city")).toBeNull();
  });
  it("can show unchanged fields too", () => {
    render(<FieldDiff rows={rows} showUnchanged />);
    expect(screen.getByText("city")).toBeTruthy();
  });
  it("says so when nothing differs", () => {
    render(<FieldDiff rows={[rows[2]]} />);
    expect(screen.getByText("No differences.")).toBeTruthy();
  });
});
