import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ConfirmDialog } from "./ConfirmDialog";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

const base = { open: true, title: "Delete record", message: "Cannot be undone.", onConfirm: vi.fn(), onCancel: vi.fn() };

describe("ConfirmDialog", () => {
  it("is a named, described dialog", () => {
    render(<ConfirmDialog {...base} />);
    const dialog = screen.getByRole("dialog", { name: "Delete record" });
    expect(dialog.getAttribute("aria-describedby")).toBeTruthy();
    expect(screen.getByText("Cannot be undone.")).toBeTruthy();
  });

  it("calls confirm and cancel", () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    render(<ConfirmDialog {...base} onConfirm={onConfirm} onCancel={onCancel} confirmLabel="Delete" />);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("disables both buttons and shows the busy label while busy", () => {
    render(<ConfirmDialog {...base} confirmLabel="Delete" busyLabel="Deleting" busy destructive />);
    expect((screen.getByRole("button", { name: "Cancel" }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole("button", { name: "Deleting" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("does not close on Escape while busy, and does otherwise", () => {
    const onCancel = vi.fn();
    const { rerender } = render(<ConfirmDialog {...base} onCancel={onCancel} busy />);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(onCancel).not.toHaveBeenCalled();
    rerender(<ConfirmDialog {...base} onCancel={onCancel} />);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("renders nothing when closed", () => {
    render(<ConfirmDialog {...base} open={false} />);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
