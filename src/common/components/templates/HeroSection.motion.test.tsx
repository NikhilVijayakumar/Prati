import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HeroSection } from "./HeroSection";

const motion = vi.hoisted(() => ({ reduce: false }));
vi.mock("framer-motion", async (importOriginal) => ({
  ...(await importOriginal<typeof import("framer-motion")>()),
  useReducedMotion: () => motion.reduce,
}));

const hero = <HeroSection headline="Hello" animationVariant="typewriter" animationDuration={100} animationDelay={0} />;

describe("HeroSection typewriter motion", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    motion.reduce = false;
  });

  it("blinks the caret only while typing, then stops", async () => {
    render(hero);
    expect(screen.getByText("|")).toBeTruthy();
    await act(async () => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Hello");
    expect(screen.queryByText("|")).toBeNull();
  });

  it("shows the whole headline at once, with no caret, when reduced motion is requested", () => {
    motion.reduce = true;
    render(hero);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Hello");
    expect(screen.queryByText("|")).toBeNull();
  });
});
