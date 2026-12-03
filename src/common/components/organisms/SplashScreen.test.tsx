import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SplashScreen } from "./SplashScreen";

const motion = vi.hoisted(() => ({ reduce: false }));
vi.mock("framer-motion", async (importOriginal) => ({
  ...(await importOriginal<typeof import("framer-motion")>()),
  useReducedMotion: () => motion.reduce,
}));

describe("SplashScreen", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    motion.reduce = false;
  });

  it("has an accessible name from the brand and tagline", () => {
    render(<SplashScreen brand="Acme" tagline="Build calmly" onDone={vi.fn()} />);
    expect(screen.getByRole("status", { name: "Acme. Build calmly" })).toBeTruthy();
  });

  it("calls onDone once after the duration", () => {
    const onDone = vi.fn();
    render(<SplashScreen brand="Acme" onDone={onDone} durationMs={1000} />);
    act(() => { vi.advanceTimersByTime(999); });
    expect(onDone).not.toHaveBeenCalled();
    act(() => { vi.advanceTimersByTime(5000); });
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it("waits only briefly under reduced motion", () => {
    motion.reduce = true;
    const onDone = vi.fn();
    render(<SplashScreen brand="Acme" onDone={onDone} durationMs={5000} />);
    act(() => { vi.advanceTimersByTime(250); });
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it("shows acronym letters with captions", () => {
    render(<SplashScreen brand="Abc" onDone={vi.fn()} letters={[{ letter: "A", caption: "Art" }, { letter: "B", caption: "Beauty" }]} />);
    expect(screen.getByText("Art")).toBeTruthy();
    expect(screen.getByText("Beauty")).toBeTruthy();
  });

  it("shows a logo instead of the brand text when given", () => {
    render(<SplashScreen brand="Acme" logo={<svg data-testid="logo" />} onDone={vi.fn()} />);
    expect(screen.getByTestId("logo")).toBeTruthy();
    expect(screen.queryByText("Acme")).toBeNull();
  });
});
