import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

// jsdom has no canvas: the drawing library is stubbed, so this checks the component's own output (name, size, legend).
vi.mock("cytoscape", () => ({ default: () => ({ on: () => undefined, destroy: () => undefined, elements: () => ({ unselect: () => undefined }), getElementById: () => ({ select: () => undefined }) }) }));
import { GraphExplorer } from "./GraphExplorer";

describe("GraphExplorer", () => {
  it("names the graph with its size and lists the kinds shown", () => {
    render(<GraphExplorer nodes={[{ id: "a", kind: "task", label: "A" }, { id: "b", kind: "output", label: "B" }]} edges={[{ from: "a", to: "b", rel: "produces" }]} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("2");
    expect(screen.getByText("task")).toBeTruthy();
    expect(screen.getByText("output")).toBeTruthy();
  });
});
