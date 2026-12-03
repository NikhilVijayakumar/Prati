import { describe, expect, it } from "vitest";
import * as theme from "./appTheme";
import { createPratiTheme, darkTheme, lightTheme } from "./appTheme";
import { colors } from "./tokens/colors";

describe("default theme", () => {
  it("builds both palettes from the color tokens, including the tertiary accent", () => {
    expect(lightTheme.palette.primary.main).toBe(colors.modes.light.roles.primary.main);
    expect(darkTheme.palette.primary.main).toBe(colors.modes.dark.roles.primary.main);
    expect(lightTheme.palette.tertiary.main).toBe(colors.modes.light.roles.tertiary.main);
    expect(darkTheme.palette.background.default).toBe(colors.modes.dark.canvas);
  });

  it("shares typography, spacing and shape between light and dark (only tokens change)", () => {
    // JSON drops the helper functions MUI adds; what is left is the visible typography
    expect(JSON.stringify(darkTheme.typography)).toBe(JSON.stringify(lightTheme.typography));
    expect(darkTheme.shape).toEqual(lightTheme.shape);
    expect(darkTheme.spacing(3)).toBe(lightTheme.spacing(3));
  });

  it("keeps headings compact and reserves the large fluid size for the hero (KPI) variant", () => {
    expect(lightTheme.typography.h1.fontSize).toBe("2rem");
    expect(lightTheme.typography.hero.fontSize).toBe("clamp(2rem, 4vw, 3.5rem)");
    expect(lightTheme.typography.overline.fontSize).toBe("0.6875rem");
  });

  it("keeps font weights inside the two weight sets", () => {
    const weights = new Set(
      Object.values(lightTheme.typography)
        .filter((v): v is { fontWeight: number } => typeof v === "object" && v !== null && "fontWeight" in v)
        .map((v) => Number(v.fontWeight))
        .filter(Number.isFinite), // `inherit` is not a number
    );
    expect(weights.size).toBeGreaterThan(0);
    for (const w of weights) expect([400, 500, 600, 700]).toContain(w);
  });
});

describe("createPratiTheme", () => {
  it("applies overrides on top of the defaults", () => {
    const { lightTheme: custom } = createPratiTheme({ palette: { primary: { main: "#7C3AED" } } });
    expect(custom.palette.primary.main).toBe("#7C3AED");
    expect(custom.palette.background.default).toBe(colors.modes.light.canvas);
  });

  it("no longer exports the old createAstraTheme name", () => {
    expect("createAstraTheme" in theme).toBe(false);
  });

  it("derives component colors from the palette so a custom primary recolors the focus ring", () => {
    const { lightTheme: custom } = createPratiTheme({ palette: { primary: { main: "#7C3AED" } } });
    const root = custom.components?.MuiButtonBase?.styleOverrides?.root;
    const styles = (typeof root === "function" ? root({ theme: custom } as never) : root) as Record<string, { outline: string }>;
    expect(styles["&.Mui-focusVisible"].outline).toContain("#7C3AED");
  });
});
