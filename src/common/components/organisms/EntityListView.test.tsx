import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EntityListView } from "./EntityListView";

vi.mock("../../localization/LanguageContext", () => ({
  useLanguage: () => ({ literal: { no_data_found: "No data", loading_message: "Loading…" } }),
}));

type Dept = { id: string; name: string; status: string };
const rows: Dept[] = [
  { id: "1", name: "Sales", status: "active" },
  { id: "2", name: "Support", status: "inactive" },
];
const columns = [
  { id: "name", label: "Name" },
  { id: "status", label: "Status" },
];

const list = (props: Partial<Parameters<typeof EntityListView<Dept>>[0]> = {}) =>
  render(<EntityListView<Dept> title="Departments" columns={columns} rows={rows} keyField="id" rowLabel={(r) => r.name} {...props} />);

describe("EntityListView", () => {
  it("shows the title and the rows", () => {
    list();
    expect(screen.getByRole("heading", { name: "Departments" })).toBeTruthy();
    expect(screen.getByText("Sales")).toBeTruthy();
    expect(screen.getByText("Support")).toBeTruthy();
  });

  it("offers Add only when a handler is given", () => {
    const onAdd = vi.fn();
    const { unmount } = list();
    expect(screen.queryByRole("button", { name: "Add" })).toBeNull();
    unmount();
    list({ onAdd });
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(onAdd).toHaveBeenCalledTimes(1);
  });

  it("gives each row Edit and Delete buttons named after the row", () => {
    const onEdit = vi.fn();
    const onDelete = vi.fn();
    list({ onEdit, onDelete });
    fireEvent.click(screen.getByRole("button", { name: "Edit Sales" }));
    fireEvent.click(screen.getByRole("button", { name: "Delete Support" }));
    expect(onEdit).toHaveBeenCalledWith(rows[0]);
    expect(onDelete).toHaveBeenCalledWith(rows[1]);
  });

  it("filters rows with the search box over the chosen fields", () => {
    list({ searchFields: ["name"] });
    fireEvent.change(screen.getByRole("textbox", { name: "Search" }), { target: { value: "supp" } });
    const table = screen.getByRole("table");
    expect(within(table).queryByText("Sales")).toBeNull();
    expect(within(table).getByText("Support")).toBeTruthy();
  });

  it("has no search box without searchFields", () => {
    list();
    expect(screen.queryByRole("textbox")).toBeNull();
  });

  it("shows a progress bar while loading and the empty state when there is nothing", () => {
    const { unmount } = list({ loading: true });
    expect(screen.getByRole("progressbar", { name: "Loading…" })).toBeTruthy();
    unmount();
    list({ rows: [], emptyText: "Add a department" });
    expect(screen.getByText("No data")).toBeTruthy();
    expect(screen.getByText("Add a department")).toBeTruthy();
  });
});
