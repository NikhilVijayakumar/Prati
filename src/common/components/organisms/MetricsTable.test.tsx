import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DrillDownPanel } from "./DrillDownPanel";
import { MetricsTable, type MetricsColumn, type MetricsRow } from "./MetricsTable";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

const columns: MetricsColumn[] = [{ id: "name", label: "Project" }, { id: "tokens", label: "Tokens", numeric: true }];
const rows: MetricsRow[] = [
  { id: "a", cells: { name: "Alpha", tokens: "1,200" } },
  { id: "a1", cells: { name: "Alpha / claude", tokens: "700" }, indent: true },
  { id: "b", cells: { name: "Beta", tokens: "300" } },
];

describe("MetricsTable", () => {
  it("is a named table with a header row and the data", () => {
    render(<MetricsTable columns={columns} rows={rows} ariaLabel="Usage by project" />);
    const table = screen.getByRole("table", { name: "Usage by project" });
    expect(within(table).getAllByRole("columnheader").map((h) => h.textContent)).toEqual(["Project", "Tokens"]);
    expect(within(table).getAllByRole("row")).toHaveLength(4); // header + 3
  });

  it("right-aligns numeric columns", () => {
    render(<MetricsTable columns={columns} rows={rows} ariaLabel="t" />);
    expect(screen.getByRole("columnheader", { name: "Tokens" }).className).toContain("alignRight");
    expect(screen.getByRole("columnheader", { name: "Project" }).className).not.toContain("alignRight");
  });

  it("adds a totals row", () => {
    render(<MetricsTable columns={columns} rows={rows} ariaLabel="t" totals={{ name: "Total", tokens: "2,200" }} />);
    expect(screen.getByText("Total")).toBeTruthy();
    expect(screen.getByText("2,200")).toBeTruthy();
  });

  it("says so when there are no rows", () => {
    render(<MetricsTable columns={columns} rows={[]} ariaLabel="t" emptyText="No usage yet" />);
    expect(screen.getByText("No usage yet")).toBeTruthy();
  });

  it("makes rows selectable by click, Enter and Space, and marks the selected one", () => {
    const onRowSelect = vi.fn();
    render(<MetricsTable columns={columns} rows={rows} ariaLabel="t" onRowSelect={onRowSelect} selectedId="b" />);
    const alpha = screen.getByRole("row", { name: /Alpha 1,200/ });
    expect(alpha.getAttribute("tabindex")).toBe("0");
    fireEvent.click(alpha);
    fireEvent.keyDown(alpha, { key: "Enter" });
    fireEvent.keyDown(alpha, { key: " " });
    expect(onRowSelect).toHaveBeenCalledTimes(3);
    expect(onRowSelect).toHaveBeenCalledWith("a");
    expect(screen.getByRole("row", { name: /Beta/ }).getAttribute("aria-selected")).toBe("true");
  });

  it("does not make rows focusable without a handler", () => {
    render(<MetricsTable columns={columns} rows={rows} ariaLabel="t" />);
    expect(screen.getByRole("row", { name: /Alpha 1,200/ }).getAttribute("tabindex")).toBeNull();
  });
});

describe("DrillDownPanel", () => {
  it("is a named region with the item count and a Close button", () => {
    const onClose = vi.fn();
    render(<DrillDownPanel title="Failing repositories" count={7} onClose={onClose}><p>details</p></DrillDownPanel>);
    const region = screen.getByRole("region", { name: "Failing repositories" });
    expect(within(region).getByText("7")).toBeTruthy();
    expect(within(region).getByText("details")).toBeTruthy();
    fireEvent.click(within(region).getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("omits the count when not given", () => {
    render(<DrillDownPanel title="Opened" onClose={vi.fn()}>x</DrillDownPanel>);
    expect(screen.getByRole("region", { name: "Opened" }).querySelector(".MuiChip-root")).toBeNull();
  });
});
