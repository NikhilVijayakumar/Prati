import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FilterBar, type FilterBarProps } from "./FilterBar";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

const bar = (props: Partial<FilterBarProps> = {}) =>
  render(
    <FilterBar active={[]} onRemove={vi.fn()} onApply={vi.fn()} onClear={vi.fn()} {...props}>
      <input aria-label="Workspace" />
    </FilterBar>,
  );

describe("FilterBar", () => {
  it("is closed at first and opens from a toggle that reports its state", () => {
    bar();
    const toggle = screen.getByRole("button", { name: "Filters" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("textbox", { name: "Workspace" })).toBeNull();
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("textbox", { name: "Workspace" })).toBeTruthy();
  });

  it("can be controlled", () => {
    const onOpenChange = vi.fn();
    bar({ open: false, onOpenChange });
    fireEvent.click(screen.getByRole("button", { name: "Filters" }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole("textbox", { name: "Workspace" })).toBeNull(); // the parent decides
  });

  it("shows a chip per active filter that removes it", () => {
    const onRemove = vi.fn();
    bar({ active: [{ key: "workspace", label: "Workspace: Studio" }, { key: "query", label: "Search: api" }], onRemove });
    fireEvent.click(screen.getByRole("button", { name: "Remove filter: Workspace: Studio" }));
    expect(onRemove).toHaveBeenCalledWith("workspace");
    expect(screen.getByRole("button", { name: "Remove filter: Search: api" })).toBeTruthy();
  });

  it("applies with the Apply button or by submitting the form, and clears", () => {
    const onApply = vi.fn();
    const onClear = vi.fn();
    bar({ onApply, onClear, open: true });
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(onApply).toHaveBeenCalledTimes(1);
    fireEvent.submit(screen.getByRole("textbox", { name: "Workspace" }).closest("form")!);
    expect(onApply).toHaveBeenCalledTimes(2);
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it("offers Save only when a handler is given", () => {
    const onSave = vi.fn();
    const { unmount } = bar({ open: true });
    expect(screen.queryByRole("button", { name: "Save" })).toBeNull();
    unmount();
    bar({ open: true, onSave });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it("shows a caption and an announced note", () => {
    bar({ caption: "Last 14 days", note: "Saved", noteSeverity: "success" });
    expect(screen.getByText("Last 14 days")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Saved");
  });
});
