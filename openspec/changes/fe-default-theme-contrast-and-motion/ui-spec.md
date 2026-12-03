# UI/UX Specification: Contrast-checked default theme, motion and accessibility rules

- **OpenSpec Change ID:** `fe-default-theme-contrast-and-motion`
- **Related proposal:** `proposal.md` · **Specifications:** `specs/` · **Design:** `design.md`

## 1. Purpose and scope

Fixes the default theme's contrast, focus visibility and motion behavior. Affects every component that reads palette colors, plus `HeroSection` (typewriter) and `AnimatedHeroCharacter`. No new screen or copy; no localization impact (no strings changed).

## 2. Visible changes

| Area | Before | After |
|---|---|---|
| Light surfaces | canvas `#F5F5F7`, paper `#FFFFFF` | canvas `#F5F5F4`, paper `#FAFAF9` |
| Dark surfaces | `#0e1015`, `#16181D`, `#1E2028` | `#0B1120`, `#151B2B`, `#1E2436` |
| Primary | `#5A60F5` both modes | `#575BF0` light, `#7678F3` dark |
| Secondary | gray `#8a8f98` | teal `#04788C` light, `#06B6D4` dark |
| Text | `#111318`/`#687076`, dark `#EDEDEF`/`#8A8F98` | `#1C1917`/`#57534E`, dark `#F5F5F4`/`#D6D3D1` |
| Status | `#ED5F74`, `#F5A623`, `#34C759`, `#5A60F5` | per-mode set in `colors.modes` |
| Filled text | default MUI contrast text | `#F5F5F4` (light) / `#0B1120` (dark) |
| Button radius | 6px | 8px |
| Input border | MUI default (about 1.5:1) | 3:1 outline token; focus 2px primary |
| Focus | browser/MUI defaults | 2px primary ring, 2px offset |

## 3. State and interaction model

| Component | State | Behavior |
|---|---|---|
| Buttons, links, inputs | focus-visible | 2px primary ring, 2px offset, at least 3:1 on canvas and paper |
| Contained buttons | hover | light mode darker fill; dark mode lighter fill; text stays at least 4.5:1 |
| Inputs | default / hover / focus / error | outline token; text-primary on hover; primary 2px on focus; error uses the `error` role |
| HeroSection (typewriter) | typing | caret blinks; **complete**: caret removed; **reduced motion**: full headline at once, no caret |
| AnimatedHeroCharacter | idle | static; pointer parallax and hover scale only; reduced motion freezes both |
| All animated elements | reduced motion | animation and transition durations near zero |

Loading, empty, error, disabled: unchanged (disabled colors are exempt from the 4.5:1 rule). Status is not conveyed by color alone: existing icons and labels are retained.

## 4. Accessibility, responsive, localization

Contrast and focus rules above; keyboard order unchanged. Responsive behavior unchanged. No translated strings added or changed.

## 5. Verification

Unit tests: `colors.test.ts` (contrast, no pure white/black, parity), `appTheme.test.ts` (palette from tokens, parity, typography, removed old factory name, palette-driven focus ring), `HeroSection.motion.test.tsx`. Browser checks not run.
