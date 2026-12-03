import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusMessage } from "./StatusMessage";

describe("StatusMessage", () => {
  it("renders a polite live region that exists even when empty", () => {
    render(<StatusMessage />);
    const region = screen.getByRole("status");
    expect(region.getAttribute("aria-live")).toBe("polite");
    expect(region.textContent).toBe("");
  });

  it("announces the message", () => {
    render(<StatusMessage message="Saved" severity="success" />);
    expect(screen.getByRole("status").textContent).toBe("Saved");
  });

  it("uses an assertive alert for errors", () => {
    render(<StatusMessage message="Failed" severity="error" />);
    const alert = screen.getByRole("alert");
    expect(alert.getAttribute("aria-live")).toBe("assertive");
    expect(alert.textContent).toBe("Failed");
  });
});
