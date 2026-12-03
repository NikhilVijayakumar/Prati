// Color tokens. Every text/background and filled-color pair below is checked against WCAG 2.1 AA
// (text 4.5:1, UI parts and focus ring 3:1) by colors.test.ts. Change a value only together with that test.
//
// Rules this palette follows:
// - No pure white or pure black: surfaces are warm stone (light) and deep navy (dark); filled text is off-white or navy.
// - Dark and light share one structure; only these values differ.
// - Accent colors carry meaning (status, emphasis); `tertiary` is the gold accent and is not a default component color.
// - In dark mode the hover shade (`dark`) is LIGHTER than `main`: filled text there is the dark canvas color, so a darker
//   fill would fall below 4.5:1. `light` shades are decorative (tints, borders) and never carry text.

export type ColorRole = { main: string; dark: string; light: string; contrastText: string };
export type ColorMode = {
  canvas: string;
  paper: string;
  panel: string;
  text: string;
  textSecondary: string;
  textDisabled: string;
  /** Border of inputs and other UI parts (needs 3:1 against canvas and paper). */
  outline: string;
  roles: { primary: ColorRole; secondary: ColorRole; tertiary: ColorRole; success: ColorRole; error: ColorRole; warning: ColorRole; info: ColorRole };
};

const light: ColorMode = {
  canvas: '#F5F5F4',
  paper: '#FAFAF9',
  panel: '#FAFAF9',
  text: '#1C1917',
  textSecondary: '#57534E',
  textDisabled: '#A8A29E',
  outline: '#78716C',
  roles: {
    primary: { main: '#575BF0', dark: '#3236ED', light: '#8F92F5', contrastText: '#F5F5F4' },
    secondary: { main: '#04788C', dark: '#035664', light: '#06ABC8', contrastText: '#F5F5F4' },
    tertiary: { main: '#996206', dark: '#724904', light: '#D48808', contrastText: '#F5F5F4' },
    success: { main: '#117F3A', dark: '#0C5B2A', light: '#18B553', contrastText: '#F5F5F4' },
    error: { main: '#D82323', dark: '#B51D1D', light: '#E35555', contrastText: '#F5F5F4' },
    warning: { main: '#BE480A', dark: '#973908', light: '#F36013', contrastText: '#F5F5F4' },
    info: { main: '#0275B0', dark: '#025A88', light: '#039DED', contrastText: '#F5F5F4' },
  },
};

const dark: ColorMode = {
  canvas: '#0B1120',
  paper: '#151B2B',
  panel: '#1E2436',
  text: '#F5F5F4',
  textSecondary: '#D6D3D1',
  textDisabled: '#57534E',
  outline: '#A8A29E',
  roles: {
    primary: { main: '#7678F3', dark: '#9294F5', light: '#B8B9F9', contrastText: '#0B1120' },
    secondary: { main: '#06B6D4', dark: '#07D0F2', light: '#28DBF9', contrastText: '#0B1120' },
    tertiary: { main: '#F59E0B', dark: '#F6AA28', light: '#F8B950', contrastText: '#0B1120' },
    success: { main: '#16A34A', dark: '#1ABE56', light: '#20E167', contrastText: '#0B1120' },
    error: { main: '#E35454', dark: '#E76E6E', light: '#ED9191', contrastText: '#0B1120' },
    warning: { main: '#EA580C', dark: '#F46921', light: '#F68348', contrastText: '#0B1120' },
    info: { main: '#028CD4', dark: '#02A0F2', light: '#20B1FD', contrastText: '#0B1120' },
  },
};

export const colors = {
  /** The full per-mode token set: use this to build themes. */
  modes: { light, dark },

  // Legacy single-value keys (kept for compatibility; they hold the light-mode values).
  primary: light.roles.primary.main,
  primaryHover: light.roles.primary.dark,
  secondary: light.roles.secondary.main,

  background: {
    light: light.canvas,
    paperLight: light.paper,
    dark: dark.canvas,
    paperDark: dark.paper,
    panelDark: dark.panel,
  },

  // Borders & Dividers (decorative, alpha so they work on any surface)
  border: {
    light: '#00000014',
    dark: '#ffffff14',
  },

  text: {
    primaryLight: light.text,
    secondaryLight: light.textSecondary,
    primaryDark: dark.text,
    secondaryDark: dark.textSecondary,
  },

  // Status colors (light-mode values; dark-mode values are in modes.dark.roles)
  status: {
    error: light.roles.error.main,
    warning: light.roles.warning.main,
    success: light.roles.success.main,
    info: light.roles.info.main,
    // Crisis Protocol Safety Red override (not part of the contrast-checked roles)
    crisis: '#F85149',
  },
};
