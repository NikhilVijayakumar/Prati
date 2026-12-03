import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EntityCrudScreen, type EntityCrudScreenProps } from "./EntityCrudScreen";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: { no_data_found: "No data" } }) }));

type Dept = { id: string; name: string; status: string };
const rows: Dept[] = [{ id: "1", name: "Sales", status: "active" }];

const props = (extra: Partial<EntityCrudScreenProps<Dept>> = {}): EntityCrudScreenProps<Dept> => ({
  title: "Departments",
  columns: [{ id: "name", label: "Name" }],
  rows,
  keyField: "id",
  rowLabel: (r) => r.name,
  fields: [
    { name: "name", label: "Department name", required: true },
    { name: "status", label: "Status", type: "select", options: [{ value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }] },
  ],
  values: { name: "", status: "active" },
  onFieldChange: vi.fn(),
  dialogOpen: false,
  onAdd: vi.fn(),
  onEdit: vi.fn(),
  onSave: vi.fn(),
  onCancelDialog: vi.fn(),
  onDelete: vi.fn(),
  onConfirmDelete: vi.fn(),
  onCancelDelete: vi.fn(),
  snack: { open: false, message: "" },
  onCloseSnack: vi.fn(),
  ...extra,
});

describe("EntityCrudScreen", () => {
  it("lists rows and forwards Add, Edit and Delete", () => {
    const p = props();
    render(<EntityCrudScreen<Dept> {...p} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    fireEvent.click(screen.getByRole("button", { name: "Edit Sales" }));
    fireEvent.click(screen.getByRole("button", { name: "Delete Sales" }));
    expect(p.onAdd).toHaveBeenCalled();
    expect(p.onEdit).toHaveBeenCalledWith(rows[0]);
    expect(p.onDelete).toHaveBeenCalledWith(rows[0]);
  });

  it("renders the form with values, errors and a title for add or edit", () => {
    const { rerender } = render(<EntityCrudScreen<Dept> {...props({ dialogOpen: true, values: { name: "Ops", status: "active" }, errors: { name: "Name is required" } })} />);
    expect(screen.getByRole("dialog", { name: "Add" })).toBeTruthy();
    expect((screen.getByLabelText(/Department name/) as HTMLInputElement).value).toBe("Ops");
    expect(screen.getByText("Name is required")).toBeTruthy();
    rerender(<EntityCrudScreen<Dept> {...props({ dialogOpen: true, editing: true })} />);
    expect(screen.getByRole("dialog", { name: "Edit" })).toBeTruthy();
  });

  it("reports field changes and saves through the form", () => {
    const p = props({ dialogOpen: true });
    render(<EntityCrudScreen<Dept> {...p} />);
    fireEvent.change(screen.getByLabelText(/Department name/), { target: { value: "Ops" } });
    expect(p.onFieldChange).toHaveBeenCalledWith("name", "Ops");
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(p.onSave).toHaveBeenCalled();
  });

  it("asks before deleting and forwards the answer", () => {
    const p = props({ deleteTarget: rows[0], labels: { deleteTitle: "Delete department", deleteMessage: "Sales will be removed.", delete: "Delete" } });
    render(<EntityCrudScreen<Dept> {...p} />);
    expect(screen.getByRole("dialog", { name: "Delete department" })).toBeTruthy();
    expect(screen.getByText("Sales will be removed.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(p.onConfirmDelete).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(p.onCancelDelete).toHaveBeenCalled();
  });

  it("shows the feedback toast", () => {
    render(<EntityCrudScreen<Dept> {...props({ snack: { open: true, message: "Department created", severity: "success" } })} />);
    expect(screen.getByText("Department created")).toBeTruthy();
  });
});
