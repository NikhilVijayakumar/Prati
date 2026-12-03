import { describe, expect, it } from "vitest";
import { colors } from "./colors";
import type { ColorMode } from "./colors";

// WCAG 2.1 relative luminance and contrast ratio
const luminance = (hex: string): number => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string): number => {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

const TEXT = 4.5; // WCAG 2.1 AA, normal text
const UI = 3; // WCAG 2.1 AA, UI components and focus indicators
const modes = Object.entries(colors.modes) as Array<["light" | "dark", ColorMode]>;

describe.each(modes)("%s mode contrast (WCAG 2.1 AA)", (_name, m) => {
  it("keeps body text readable on canvas and paper", () => {
    for (const surface of [m.canvas, m.paper, m.panel]) {
      expect(ratio(m.text, surface)).toBeGreaterThanOrEqual(TEXT);
      expect(ratio(m.textSecondary, surface)).toBeGreaterThanOrEqual(TEXT);
    }
  });

  it.each(Object.keys(m.roles))("keeps the %s role readable as text, as a fill and on hover", (role) => {
    const r = m.roles[role as keyof ColorMode["roles"]];
    expect(ratio(r.main, m.canvas), "text on canvas").toBeGreaterThanOrEqual(TEXT);
    expect(ratio(r.main, m.paper), "text on paper").toBeGreaterThanOrEqual(TEXT);
    expect(ratio(r.contrastText, r.main), "filled text").toBeGreaterThanOrEqual(TEXT);
    expect(ratio(r.contrastText, r.dark), "filled text on hover").toBeGreaterThanOrEqual(TEXT);
  });

  it("keeps the focus ring and input outline visible (3:1)", () => {
    for (const surface of [m.canvas, m.paper]) {
      expect(ratio(m.roles.primary.main, surface)).toBeGreaterThanOrEqual(UI);
      expect(ratio(m.outline, surface)).toBeGreaterThanOrEqual(UI);
    }
  });

  it("uses neither pure white nor pure black for surfaces or text", () => {
    const used = [m.canvas, m.paper, m.panel, m.text, m.textSecondary, ...Object.values(m.roles).map((r) => r.contrastText)];
    for (const hex of used) expect(["#FFFFFF", "#000000"]).not.toContain(hex.toUpperCase());
  });
});

describe("theme parity", () => {
  it("gives light and dark the same set of roles", () => {
    expect(Object.keys(colors.modes.light.roles)).toEqual(Object.keys(colors.modes.dark.roles));
  });
});
