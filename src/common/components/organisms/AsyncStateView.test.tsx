import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AsyncStateView, type ViewState } from "./AsyncStateView";

vi.mock("../../localization/LanguageContext", () => ({
  useLanguage: () => ({ literal: { loading_message: "Loading…", no_data_found: "No data", unknown_message: "Unknown" } }),
}));

const view = (state: ViewState<string[]>, extra: Partial<Parameters<typeof AsyncStateView<string[]>>[0]> = {}) =>
  render(
    <AsyncStateView<string[]> state={state} {...extra}>
      {(items) => <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>}
    </AsyncStateView>,
  );

describe("AsyncStateView", () => {
  it("shows the loading state while idle or loading", () => {
    const { rerender } = view({ status: "idle" });
    expect(screen.getByRole("status", { name: "Loading…" })).toBeTruthy();
    rerender(<AsyncStateView<string[]> state={{ status: "loading" }}>{() => <p>never</p>}</AsyncStateView>);
    expect(screen.getByRole("status", { name: "Loading…" })).toBeTruthy();
  });

  it("renders children with the data when ready", () => {
    view({ status: "ready", data: ["a", "b"] });
    expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["a", "b"]);
  });

  it("shows the empty state for missing or empty data, with optional text", () => {
    const { rerender } = view({ status: "ready", data: null });
    expect(screen.getByText("No data")).toBeTruthy();
    rerender(
      <AsyncStateView<string[]> state={{ status: "ready", data: [] }} isEmpty={(d) => d.length === 0} emptyText="Add one to start">
        {() => <p>never</p>}
      </AsyncStateView>,
    );
    expect(screen.getByText("No data")).toBeTruthy();
    expect(screen.getByText("Add one to start")).toBeTruthy();
  });

  it("keeps the previous data while reloading when asked", () => {
    view({ status: "loading", data: ["a"] }, { keepDataOnReload: true });
    expect(screen.getByRole("listitem").textContent).toBe("a");
    expect(screen.queryByRole("status", { name: "Loading…" })).toBeNull();
  });

  it("shows a generic error with its message", () => {
    view({ status: "error", error: { message: "boom" } }, { errorTitle: "Failed to load" });
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toContain("Failed to load");
    expect(alert.textContent).toContain("boom");
  });

  it("presents a coded error as configured, with an action", () => {
    const onAction = vi.fn();
    view(
      { status: "error", error: { code: "not_configured", message: "raw message" } },
      { errorKinds: { not_configured: { severity: "warning", title: "Not configured", help: "Choose the backend in Settings.", actionLabel: "Open settings", onAction } } },
    );
    expect(screen.getByRole("alert").textContent).toContain("Choose the backend in Settings.");
    expect(screen.getByRole("alert").textContent).not.toContain("raw message");
    fireEvent.click(screen.getByRole("button", { name: "Open settings" }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
