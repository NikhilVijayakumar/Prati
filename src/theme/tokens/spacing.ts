// Spacing policy: the base unit is 4px and layout rhythm moves in 8px steps.
// `spacing.*` values are MUI spacing factors (1 factor = 8px, see `muiSpacing` in appTheme.ts).
// Only `internal` (4px) and `sm` (12px) are off the 8px rhythm; they are the half-steps allowed inside
// dense components. Every step from `md` up is a multiple of 8px. Do not hardcode px values: use these tokens.
export const spacing = {
  internal: 0.5,    // 4px
  xs: 1,            // 8px
  sm: 1.5,          // 12px
  md: 2,            // 16px
  lg: 3,            // 24px
  xl: 4,            // 32px
  xxl: 6,           // 48px
  section: 8,       // 64px
  page: 12,         // 96px
};

// Corner radius. These are px strings so they can be used directly in `sx` and `styled`.
// A bare number in `sx.borderRadius` is multiplied by `theme.shape.borderRadius` (4px), so never pass a spacing token there.
export const radius = {
  xs: '4px',        // badges, chips, small inner boxes
  sm: '8px',        // buttons, inputs
  md: '12px',
  lg: '16px',       // cards, panels
  xl: '24px',
  circle: '50%',
};

// Page layout. Gutters and section gap are spacing factors; `maxWidth` is px; `measure` is the readable text width.
export const layout = {
  maxWidth: 1440,
  gutter: { xs: 2, md: 4, xl: 6 },   // 16px, 32px, 48px
  sectionGap: 6,                     // 48px minimum between sections
  measure: '65ch',
};

// Stacking order for custom layers; MUI's own components keep `theme.zIndex`.
export const zLayers = {
  base: 0,
  forward: 10,
  sticky: 100,
  overlay: 1000,
};
