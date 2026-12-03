import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionHeader } from "./SectionHeader";

describe("SectionHeader", () => {
  it("renders the title as an h2 by default, with overline and lede", () => {
    render(<SectionHeader overline="Roadmap" title="What is next" lede="A short description." />);
    expect(screen.getByRole("heading", { level: 2, name: "What is next" })).toBeTruthy();
    expect(screen.getByText("Roadmap")).toBeTruthy();
    expect(screen.getByText("A short description.")).toBeTruthy();
  });

  it("lets the heading level differ from the visual size", () => {
    render(<SectionHeader title="Page" titleComponent="h1" titleVariant="h3" />);
    expect(screen.getByRole("heading", { level: 1, name: "Page" })).toBeTruthy();
  });

  it("shows a status chip only when given", () => {
    const { rerender } = render(<SectionHeader title="Gallery" />);
    expect(screen.queryByText("Coming soon")).toBeNull();
    rerender(<SectionHeader title="Gallery" chip="Coming soon" />);
    expect(screen.getByText("Coming soon")).toBeTruthy();
  });
});
