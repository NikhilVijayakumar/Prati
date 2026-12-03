import { describe, expect, it } from "vitest";
import { lightTheme, darkTheme } from "../appTheme";
import { layout, radius, spacing, zLayers } from "./spacing";

const px = (factor: number) => factor * 8; // one MUI spacing factor is 8px

describe("spacing policy: 4px base unit, 8px rhythm", () => {
  it("keeps every step on the 4px grid", () => {
    for (const [name, factor] of Object.entries(spacing)) {
      expect(px(factor) % 4, name).toBe(0);
    }
  });

  it("allows only `internal` (4px) and `sm` (12px) off the 8px rhythm", () => {
    const off = Object.entries(spacing).filter(([, factor]) => px(factor) % 8 !== 0).map(([name]) => name);
    expect(off.sort()).toEqual(["internal", "sm"]);
  });

  it("keeps the public step values and increases monotonically", () => {
    expect(Object.values(spacing).map(px)).toEqual([4, 8, 12, 16, 24, 32, 48, 64, 96]);
  });

  it("matches MUI spacing for both themes", () => {
    for (const theme of [lightTheme, darkTheme]) {
      expect(theme.spacing(spacing.md)).toBe("16px");
      expect(theme.spacing(spacing.internal)).toBe("4px");
    }
  });
});

describe("radius tokens", () => {
  it("are px strings that increase, ending with a circle", () => {
    const steps = [radius.xs, radius.sm, radius.md, radius.lg, radius.xl].map((v) => parseInt(v, 10));
    expect(steps).toEqual([4, 8, 12, 16, 24]);
    expect(radius.circle).toBe("50%");
  });

  it("freezes the numeric sx borderRadius multiplier at 4px in both themes", () => {
    for (const theme of [lightTheme, darkTheme]) expect(theme.shape.borderRadius).toBe(parseInt(radius.xs, 10));
  });
});

describe("layout and layer tokens", () => {
  it("keeps gutters and section gap on the 8px rhythm", () => {
    for (const factor of [...Object.values(layout.gutter), layout.sectionGap]) expect(px(factor) % 8).toBe(0);
  });

  it("limits readable text width to 60-75 characters", () => {
    const ch = parseInt(layout.measure, 10);
    expect(ch).toBeGreaterThanOrEqual(60);
    expect(ch).toBeLessThanOrEqual(75);
  });

  it("orders custom layers below the MUI modal layer", () => {
    const values = Object.values(zLayers);
    expect([...values].sort((a, b) => a - b)).toEqual(values);
    expect(Math.max(...values)).toBeLessThan(lightTheme.zIndex.modal);
  });
});
