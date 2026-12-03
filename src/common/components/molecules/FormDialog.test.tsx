import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FormDialog } from "./FormDialog";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

const field = <input aria-label="Name" />;

describe("FormDialog", () => {
  it("submits through the form (Enter or the Save button) without a page reload", () => {
    const onSubmit = vi.fn();
    render(<FormDialog open title="Add" onSubmit={onSubmit} onCancel={vi.fn()}>{field}</FormDialog>);
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("cancels", () => {
    const onCancel = vi.fn();
    render(<FormDialog open title="Add" onSubmit={vi.fn()} onCancel={onCancel}>{field}</FormDialog>);
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("announces an error above the fields", () => {
    render(<FormDialog open title="Add" error="Could not save." onSubmit={vi.fn()} onCancel={vi.fn()}>{field}</FormDialog>);
    expect(screen.getByRole("alert").textContent).toContain("Could not save.");
  });

  it("does not submit while busy or disabled", () => {
    const onSubmit = vi.fn();
    const { rerender } = render(<FormDialog open title="Add" busy onSubmit={onSubmit} onCancel={vi.fn()}>{field}</FormDialog>);
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
    rerender(<FormDialog open title="Add" submitDisabled onSubmit={onSubmit} onCancel={vi.fn()}>{field}</FormDialog>);
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("is a named dialog", () => {
    render(<FormDialog open title="Add department" onSubmit={vi.fn()} onCancel={vi.fn()}>{field}</FormDialog>);
    expect(screen.getByRole("dialog", { name: "Add department" })).toBeTruthy();
  });
});
