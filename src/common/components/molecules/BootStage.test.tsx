import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BootStageCard, type BootStageStatus } from "./BootStageCard";
import { BootAnimatedHeader } from "./BootAnimatedHeader";

const motion = vi.hoisted(() => ({ reduce: false }));
vi.mock("framer-motion", async (importOriginal) => ({
  ...(await importOriginal<typeof import("framer-motion")>()),
  useReducedMotion: () => motion.reduce,
}));
vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: { "boot.status.success": "Erledigt" } }) }));

describe("BootStageCard", () => {
  it.each([["pending", "Waiting"], ["loading", "In progress"], ["error", "Failed"], ["skipped", "Skipped"]] as Array<[BootStageStatus, string]>)(
    "tells assistive technology the %s status in words",
    (status, text) => {
      render(<div role="list"><BootStageCard title="Check schema" status={status} /></div>);
      expect(screen.getByRole("listitem").textContent).toContain(`Check schema: ${text}`);
      expect(screen.getByRole("listitem").getAttribute("data-status")).toBe(status);
    },
  );

  it("uses a localized status text when the language provides it", () => {
    render(<div role="list"><BootStageCard title="Sync" status="success" /></div>);
    expect(screen.getByRole("listitem").textContent).toContain("Sync: Erledigt");
  });

  it("shows detail while loading and after success, and the error text in its own box", () => {
    const { rerender } = render(<div role="list"><BootStageCard title="Sync" status="loading" detailMessage="Reading sheet" /></div>);
    expect(screen.getByText("Reading sheet")).toBeTruthy();
    rerender(<div role="list"><BootStageCard title="Sync" status="error" detailMessage="ignored" errorMessage="Sheet not found" /></div>);
    expect(screen.getByText("Sheet not found")).toBeTruthy();
    expect(screen.queryByText("ignored")).toBeNull();
  });

  it("hides detail for stages that have not started", () => {
    render(<div role="list"><BootStageCard title="Sync" status="pending" detailMessage="hidden" /></div>);
    expect(screen.queryByText("hidden")).toBeNull();
  });
});

describe("BootAnimatedHeader", () => {
  it("is one named heading even when animated letter by letter", () => {
    motion.reduce = false;
    render(<BootAnimatedHeader title="ARPANA" subtitle="Initialization" />);
    expect(screen.getByRole("heading", { level: 1, name: "ARPANA" })).toBeTruthy();
    expect(screen.getByText("Initialization")).toBeTruthy();
  });

  it("is static text under reduced motion", () => {
    motion.reduce = true;
    render(<BootAnimatedHeader title="ARPANA" titleComponent="h2" />);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("ARPANA");
    motion.reduce = false;
  });
});
