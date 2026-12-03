import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ConnectionBadge } from "./ConnectionBadge";

vi.mock("../../localization/LanguageContext", () => ({
  useLanguage: () => ({ literal: { "connection.connected": "Verbunden" } }),
}));

describe("ConnectionBadge", () => {
  it("names the dot with the state text when the label is hidden", () => {
    render(<ConnectionBadge state="disconnected" />);
    expect(screen.getByRole("img", { name: "Not connected" })).toBeTruthy();
  });

  it("uses a localized text when the language provides one", () => {
    render(<ConnectionBadge state="connected" showLabel />);
    expect(screen.getByText("Verbunden")).toBeTruthy();
    expect(screen.queryByRole("img")).toBeNull(); // the visible text names the state; no duplicate
  });

  it("lets the caller override the text and exposes the state", () => {
    const { container } = render(<ConnectionBadge state="unhealthy" label="CLI: needs attention" showLabel />);
    expect(screen.getByText("CLI: needs attention")).toBeTruthy();
    expect(container.querySelector("[data-state='unhealthy']")).toBeTruthy();
  });
});
