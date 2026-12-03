import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { StatusStepper, type StatusStepperItem } from "./StatusStepper";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: { "step.state.partial": "Läuft" } }) }));

const items: StatusStepperItem[] = [
  { id: "overview", label: "Overview", state: "done", section: "Plan" },
  { id: "brief", label: "Brief", state: "partial", done: 2, total: 5, section: "Plan" },
  { id: "pages", label: "Pages", state: "todo", section: "Make" },
];

const stepper = (props: Partial<Parameters<typeof StatusStepper>[0]> = {}) =>
  render(<StatusStepper items={items} selectedId="brief" onSelect={vi.fn()} ariaLabel="Steps" {...props} />);

describe("StatusStepper", () => {
  it("is a named navigation of buttons whose names carry the number, label, state and count", () => {
    stepper();
    expect(screen.getByRole("navigation", { name: "Steps" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "1. Overview, Finished" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "2. Brief, Läuft (2/5)" })).toBeTruthy(); // localized state text
    expect(screen.getByRole("button", { name: "3. Pages, Not started" })).toBeTruthy();
  });

  it("marks the selected step as pressed and as current when no current id is given", () => {
    stepper();
    const brief = screen.getByRole("button", { name: /Brief/ });
    expect(brief.getAttribute("aria-pressed")).toBe("true");
    expect(brief.getAttribute("aria-current")).toBe("step");
    expect(screen.getByRole("button", { name: /Overview/ }).getAttribute("aria-current")).toBeNull();
  });

  it("separates the step being worked on from the one being looked at", () => {
    stepper({ currentId: "pages" });
    expect(screen.getByRole("button", { name: /Pages/ }).getAttribute("aria-current")).toBe("step");
    expect(screen.getByRole("button", { name: /Brief/ }).getAttribute("aria-current")).toBeNull();
    expect(screen.getByRole("button", { name: /Brief/ }).getAttribute("aria-pressed")).toBe("true");
  });

  it("reports the chosen step", () => {
    const onSelect = vi.fn();
    stepper({ onSelect });
    fireEvent.click(screen.getByRole("button", { name: /Pages/ }));
    expect(onSelect).toHaveBeenCalledWith("pages");
  });

  it("shows group headings in the vertical layout only", () => {
    const { unmount } = stepper({ orientation: "vertical" });
    expect(screen.getByText("Plan")).toBeTruthy();
    expect(screen.getByText("Make")).toBeTruthy();
    unmount();
    stepper();
    expect(screen.queryByText("Plan")).toBeNull();
  });

  it("accepts its own state words", () => {
    stepper({ stateLabels: { done: "Complete" } });
    expect(screen.getByRole("button", { name: "1. Overview, Complete" })).toBeTruthy();
  });
});
