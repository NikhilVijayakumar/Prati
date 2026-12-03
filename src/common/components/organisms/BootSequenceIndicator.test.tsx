import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BootSequenceIndicator, type BootSequenceStage } from "./BootSequenceIndicator";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

const stages: BootSequenceStage[] = [
  { id: "a", title: "Verify schema", status: "success" },
  { id: "b", title: "Sync sheets", status: "loading", detailMessage: "Reading" },
  { id: "c", title: "Verify data", status: "pending" },
];

describe("BootSequenceIndicator", () => {
  it("is a named list of the stages, announced politely and busy while one loads", () => {
    render(<BootSequenceIndicator stages={stages} />);
    const list = screen.getByRole("list", { name: "Start-up progress" });
    expect(list.getAttribute("aria-live")).toBe("polite");
    expect(list.getAttribute("aria-busy")).toBe("true");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("is not busy when nothing is loading", () => {
    render(<BootSequenceIndicator stages={stages.map((s) => ({ ...s, status: "success" as const }))} />);
    expect(screen.getByRole("list").getAttribute("aria-busy")).toBe("false");
  });

  it("offers Retry only when allowed and a handler exists", () => {
    const onRetry = vi.fn();
    const { rerender } = render(<BootSequenceIndicator stages={stages} onRetry={onRetry} />);
    expect(screen.queryByRole("button", { name: "Retry" })).toBeNull();
    rerender(<BootSequenceIndicator stages={stages} onRetry={onRetry} canRetry retryLabel="Try again" />);
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
