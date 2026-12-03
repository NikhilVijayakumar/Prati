import { createTheme, alpha } from '@mui/material/styles';
import type { ThemeOptions, Theme, Components, PaletteColor, PaletteColorOptions } from '@mui/material/styles';
import { colors } from './tokens/colors';
import type { ColorMode } from './tokens/colors';
import { typography } from './tokens/typography';
import { radius } from './tokens/spacing';

// `tertiary` is the gold accent role: emphasis and meaning only, never a default component color.
declare module '@mui/material/styles' {
  interface Palette {
    tertiary: PaletteColor;
  }
  interface PaletteOptions {
    tertiary?: PaletteColorOptions;
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    tertiary: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    tertiary: true;
  }
}

// Spacing tokens are MUI factors: one factor is 8px (policy in tokens/spacing.ts)
const muiSpacing = (factor: number) => `${Math.round(factor * 8)}px`;

// Component overrides read the palette through the theme, so a theme built with createPratiTheme
// overrides (for example another primary color) recolors buttons, focus rings and bars too.
// Only the input outline is a per-mode token: it is not a palette key.
const buildComponents = (mode: 'light' | 'dark'): Components<Theme> => ({
  MuiCssBaseline: {
    styleOverrides: (theme: Theme) => ({
      body: {
        '&::-webkit-scrollbar': { width: '8px', height: '8px' },
        '&::-webkit-scrollbar-track': { background: 'transparent' },
        '&::-webkit-scrollbar-thumb': {
          background: alpha(theme.palette.text.secondary, 0.3),
          borderRadius: radius.xs,
        },
        '&::-webkit-scrollbar-thumb:hover': { background: alpha(theme.palette.text.secondary, 0.5) },
      },
      // Visible keyboard focus everywhere (3:1 against canvas and paper, checked in colors.test.ts)
      ':focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: '2px' },
      // Motion respects the user's setting: no animation or transition runs when reduced motion is requested
      '@media (prefers-reduced-motion: reduce)': {
        '*, *::before, *::after': {
          animationDuration: '0.01ms !important',
          animationIterationCount: '1 !important',
          transitionDuration: '0.01ms !important',
          scrollBehavior: 'auto !important',
        },
      },
    }),
  },
  MuiButtonBase: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: '2px' },
      }),
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        backgroundImage: 'none', // Disable MUI's default elevation overlay
        boxShadow: 'none',
      },
    },
  },
  MuiButton: {
    styleOverrides: {
      root: {
        boxShadow: 'none',
        borderRadius: radius.sm,
        '&:hover': { boxShadow: 'none' },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: radius.lg,
        backgroundColor: theme.palette.background.paper,
        backgroundImage: 'none',
        boxShadow: 'none',
        border: `1px solid ${theme.palette.divider}`,
      }),
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: radius.sm,
        // Input borders are UI parts: they need 3:1 against the surface (default MUI outline is far below that)
        '& .MuiOutlinedInput-notchedOutline': { borderColor: colors.modes[mode].outline },
        '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.text.primary },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.main, borderWidth: 2 },
      }),
    },
  },
  MuiAppBar: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
        backgroundImage: 'none',
        boxShadow: 'none',
        borderBottom: `1px solid ${theme.palette.divider}`,
      }),
    },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: ({ theme }) => ({
        backgroundColor: theme.palette.background.paper,
        backgroundImage: 'none',
        borderRight: `1px solid ${theme.palette.divider}`,
      }),
    },
  },
});

const buildOptions = (mode: 'light' | 'dark'): ThemeOptions => {
  const m: ColorMode = colors.modes[mode];
  return {
    palette: {
      mode,
      primary: m.roles.primary,
      secondary: m.roles.secondary,
      tertiary: m.roles.tertiary,
      error: m.roles.error,
      warning: m.roles.warning,
      info: m.roles.info,
      success: m.roles.success,
      background: { default: m.canvas, paper: m.paper },
      text: { primary: m.text, secondary: m.textSecondary, disabled: m.textDisabled },
      divider: colors.border[mode],
    },
    typography,
    spacing: muiSpacing,
    shape: { borderRadius: parseInt(radius.xs, 10) }, // a numeric sx borderRadius is a multiple of this (4px)
    components: buildComponents(mode),
  };
};

const baseLightOptions = buildOptions('light');
const baseDarkOptions = buildOptions('dark');

export const lightTheme = createTheme(baseLightOptions);
export const darkTheme = createTheme(baseDarkOptions);

/**
 * Creates custom light and dark themes by merging the Prati default theme with your overrides.
 *
 * @param lightOverrides - MUI ThemeOptions to override in light mode.
 * @param darkOverrides - MUI ThemeOptions to override in dark mode.
 * @returns { lightTheme, darkTheme } to be passed to ThemeProvider.
 */
export const createPratiTheme = (
  lightOverrides?: ThemeOptions,
  darkOverrides?: ThemeOptions
) => {
  return {
    lightTheme: createTheme(baseLightOptions, lightOverrides ?? {}),
    darkTheme: createTheme(baseDarkOptions, darkOverrides ?? {}),
  };
};
