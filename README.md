# Prati

For project knowledge and change planning, start with [knowledge](knowledge/index.md), [requirements](docs/requirements/README.md), and the [OpenSpec workflow](openspec/README.md). These initial knowledge and requirement documents are drafts.

A **React design system and component library** providing 89 UI components organized by Atomic Design, Material UI 7 theming with design tokens, localization infrastructure, an interactive prototype runtime, and a Handlebars template renderer.

Prati is a standalone UI library. It depends on no state-management or architecture library: components are stateless and take data and callbacks as props, so they work with whatever state you use.

> **For full documentation and AI context, see [docs/raw/](docs/raw/)** — component catalog, design system rules, theming, and atomic design methodology.

## What Prati Is Not

- Not a routing library — use React Router or your framework's router
- Not a state management solution — bring your own (Redux, Zustand, plain hooks)
- Not a backend service — Prati is purely a UI layer
- Not an application framework — Prati provides components, not application structure

## Features

- **46 UI Components**: Atoms → Molecules → Organisms → Templates organized by Atomic Design
- **Theming**: MUI 7 `ThemeProvider` with built-in light/dark token sets, `createPratiTheme` for brand overrides, persistent theme preference, and `ThemeToggle` component
- **Design Tokens**: Color palette, 8px base spacing scale (`spacing.xs`=8px, `spacing.md`=16px), and typography system
- **Localization**: `LanguageProvider`, `useLanguage` hook, and `LanguageSelector` UI — runtime language switching with dictionary-based translations, no page reload required
- **Proto Runtime**: Interactive prototype generation — navigation, mock data, local persistence, and workflow simulation for stakeholder review without a backend
- **Template Renderer**: Handlebars-based HTML generator for email and notification content — `otp-email`, `alert`, `task-summary`, and `base-layout` templates bundled at build time
- **Type Safety**: Fully written in TypeScript

## Installation

```bash
npm install @nikhilvijayakumar/prati
```

Update imports from `prati` to `@nikhilvijayakumar/prati`, or retain existing imports using the npm alias `npm install prati@npm:@nikhilvijayakumar/prati`.

The first registry release and trusted publishing require the account setup described in [the release guide](https://github.com/NikhilVijayakumar/Prati/blob/develop/docs/releasing.md).

## Peer Dependencies

```json
"peerDependencies": {
  "react": ">=19.0.0",
  "react-dom": ">=19.0.0",
  "@mui/material": ">=7.0.0",
  "@emotion/react": ">=11.0.0",
  "@emotion/styled": ">=11.0.0"
}
```

Prati has **no dependency on xterm or on `@mui/x-charts`**. The two component groups that need them take a loader from your application, so apps that do not use them install nothing and their bundlers never look for those packages:

```tsx
// Terminal: install @xterm/xterm and @xterm/addon-fit, and import "@xterm/xterm/css/xterm.css" once
<PtyTerminal loadXterm={async () => ({ Terminal: (await import("@xterm/xterm")).Terminal, FitAddon: (await import("@xterm/addon-fit")).FitAddon })} ... />

// Charts: install @mui/x-charts
<RankChart loadChart={() => import("@mui/x-charts/BarChart").then((m) => m.BarChart)} ... />   {/* LineChart for TrendChart, PieChart for ShareChart */}
```

## Quick Start

### Provider Hierarchy

Prati requires two providers at the application root. **Nesting order is fixed:**

```tsx
<ThemeProvider ...>          {/* outermost — always first */}
  <LanguageProvider ...>    {/* inside ThemeProvider — always second */}
    <YourApp />
  </LanguageProvider>
</ThemeProvider>
```

Consumer providers (Auth, Router) go inside both Prati providers.

### 1. Theming

```tsx
import { ThemeProvider, lightTheme, darkTheme } from "@nikhilvijayakumar/prati";

function App() {
  return (
    <ThemeProvider lightTheme={lightTheme} darkTheme={darkTheme}>
      <YourApp />
    </ThemeProvider>
  );
}
```

Use `createPratiTheme` to merge your brand overrides with the default tokens:

```tsx
import { ThemeProvider, createPratiTheme } from "@nikhilvijayakumar/prati";

// createPratiTheme accepts light and dark override objects
const { lightTheme, darkTheme } = createPratiTheme(
  { palette: { primary: { main: "#FF5722" } } },
  { palette: { primary: { main: "#FF7043" } } }
);
```

Add `ThemeToggle` to let users switch between light and dark mode:

```tsx
import { useTheme, ThemeToggle } from "@nikhilvijayakumar/prati";

function AppHeader() {
  const themeContext = useTheme();
  return <ThemeToggle themeContext={themeContext} />;
}
```

### 2. Localization

Prati exports `LanguageProvider` — pass your translation dictionaries directly:

```tsx
import { LanguageProvider, useLanguage, LanguageSelector } from "@nikhilvijayakumar/prati";

const translations = {
  en: { "app.title": "My App", "ui.save": "Save" },
  es: { "app.title": "Mi App", "ui.save": "Guardar" },
};

function App() {
  return (
    <ThemeProvider lightTheme={lightTheme} darkTheme={darkTheme}>
      <LanguageProvider
        translations={translations}
        availableLanguages={[
          { code: "en", label: "English" },
          { code: "es", label: "Español" },
        ]}
        defaultLanguage="en"
      >
        <YourApp />
      </LanguageProvider>
    </ThemeProvider>
  );
}

// In any component — access translations via useLanguage
function MyComponent() {
  const { literal } = useLanguage();
  return <h1>{literal["app.title"]}</h1>;
}
```

Translation keys use **flat dot-notation** (`"app.title"`, `"ui.save"`) — not nested objects.

### 3. Components

```tsx
import {
  DataTable,
  Card,
  StatusDot,
  SeverityBadge,
  PageHeader,
  HeroSection,
} from "@nikhilvijayakumar/prati";
```

### 4. Design Tokens

```tsx
import { colors, spacing, typography, fonts } from "@nikhilvijayakumar/prati";

// spacing base unit: 8px (MUI standard)
// spacing.xs = 1   → 8px
// spacing.md = 2   → 16px
// spacing.internal = 0.5 → 4px (sub-unit)
// colors.modes.light.roles.primary.main = '#575BF0'
// colors.background.dark = '#0B1120'
```

### 5. Template Renderer

```tsx
import { createTemplateRenderer, bundledTemplates } from "@nikhilvijayakumar/prati";

const renderer = createTemplateRenderer({ templates: bundledTemplates });
const result = await renderer.render({
  templateName: "otp-email",
  data: { name: "Alice", code: "123456", title: "Your OTP" },
});
// result.success: true, result.html: rendered HTML string
```

## Component Catalog

**Atoms** — Fundamental UI primitives:
`StatusDot`, `SeverityBadge`, `LoadingState`, `ErrorState`, `EmptyState`, `StatusMessage`, `LockedChip`

**Molecules** — Composed functional units:
`Card`, `Notification`, `TrendMetricCard`, `ImageViewer`, `JsonViewer`, `MdViewer`, `ConnectionBadge`, `ConfirmDialog`, `FormDialog`, `CopyBox`, `EditablePrompt`, `SectionHeader`, `BootStageCard`, `BootAnimatedHeader`, `MarkdownBody`, `LockToggle`, `TabbedPage`, `PartTabs`, `ImageThumb`, `AgentSelect`

**Organisms** — Complex UI sections (58 components):
`DataTable`, `FileTree`, `TerminalViewer`, `AudioPlayerBar`, `AnimatedHeroCharacter`, `CanvasNote`, `CanvasGroup`, `StatusActionCard`, `VersionHistorySelector`, `MultiPhaseWorkflowDiagram`, `FileViewerRouter`, `CsvViewer`, `EntryLayoutFrame`, `OperationHealthPanel`, `VerticalStepIndicator`, `InteractiveStepNode`, `FeatureSegmentCard`, `PlayableMediaCard`, `IconDescriptionListItem`, `ProfileRevealCard`, `StatusListRow`, `EntityConfidenceRow`, `AlertListItem`, `SummaryListItem`, `DecisionActionCard`, `WeeklyReportCard`, `ReviewDecisionDialog`, `MultiStepProgressIndicator`, `FormLayout`, `DrawerComponent`, `ToolbarComponent`, `TimelineNode`, `AsyncStateView`, `EntityListView`, `EntityCrudScreen`, `BootSequenceIndicator`, `SplashScreen`, `ScrollSpyNav`, `Slideshow`, `ImageGallery`, `PictureCard`, `StatusStepper`, `PromptPasteLoop`, `DiffViewer`, `FieldDiff`, `MarkdownPanes`, `AgentLauncher`, `PtyTerminal`, `TerminalTabs`, `JobList`, `ServiceStatusList`, `CheckedValueForm`, `FilterBar`, `MetricsTable`, `DrillDownPanel`, `RankChart`, `TrendChart`, `ShareChart`

**Templates** — Page-level layouts:
`PageHeader`, `SummaryPanel`, `HeroSection`, `AppShell`

## Design System

Prati ships one default design system: a curated set of color, spacing, and typography rules:

- **Colors**: Indigo primary (`#575BF0` light / `#7678F3` dark), warm stone light and deep navy dark surfaces, a gold accent role, semantic status colors; every text/background pair is checked for WCAG 2.1 AA in `colors.test.ts`
- **Spacing**: 4px base unit, 8px rhythm — use `spacing.*` tokens, never hardcode px values
- **Typography**: Inter (sans) + IBM Plex Mono — custom MUI variants including `monoBody`, `splashTitle`, `micro`, `overline` and `hero` (dashboard KPIs)
- **Rules**: Never hardcode colors. All components consume theme tokens. Always localize strings.

See `docs/raw/design-system/rules/` for full design rules and checklist.

## Proto Runtime

Proto Runtime enables interactive application prototyping using Prati's design system — without a backend:

- **Navigation**: Route and workflow navigation between screens
- **Mock Data**: Realistic prototype data without API services
- **Persistence**: Local session persistence between page reloads
- **Workflow Simulation**: CRUD flows, wizard flows, approval flows

```
Prati
├── Components      — UI primitives (this repo)
├── Theming         — Light/dark mode + tokens
├── Localization    — Runtime i18n
├── Proto Runtime   — Interactive prototype generation
└── Templates       — Handlebars HTML rendering
```

## Connecting Your State

Prati components take plain props, so any state source works. For example, `AsyncStateView` reads a plain `{ status, data, error }` shape and `EntityCrudScreen` takes its rows, form values and handlers as props:

```tsx
import { AsyncStateView, DataTable } from "@nikhilvijayakumar/prati";

// map whatever your state library returns to { status: "idle" | "loading" | "error" | "ready", data, error }
<AsyncStateView state={{ status: "ready", data: rows }} isEmpty={(r) => r.length === 0}>
  {(r) => <DataTable columns={columns} data={r} keyField="id" />}
</AsyncStateView>
```

## Development

```bash
npm install
npm run build      # vite build → dist/prati.es.js
npm test           # vitest
npm run coverage   # istanbul coverage
```

## Project Structure

```
src/
  common/
    components/     # atoms, molecules, organisms, templates (89 components)
    localization/   # LanguageProvider, LanguageContext, useLanguage, LanguageSelector
    theme/          # ThemeProvider, ThemeToggle
  proto-runtime/    # Interactive prototype generator (navigation, persistence, mock data, workflows)
  services/         # Handlebars template renderer service
  templates/        # Handlebars templates (alert, otp-email, task-summary, base-layout)
  theme/            # Design tokens (colors, spacing, typography) + appTheme + createPratiTheme
  types/            # Shared TypeScript interfaces and types
  lib.ts            # Public entry point — all exports
```

## Documentation

- `docs/raw/design-system/` — Design guide, design rules, tokens
- `docs/raw/feature/components/` — Component catalog by Atomic Design tier
- `docs/raw/feature/theming/` — ThemeProvider, ThemeToggle, tokens
- `docs/raw/feature/localization/` — LanguageProvider, translation patterns
- `docs/raw/feature/proto-runtime/` — Proto Runtime overview and subsystem docs
- `docs/raw/feature/templates/` — Template renderer and Handlebars template docs
- `docs/raw/architecture/invariants/` — Atomic hierarchy rules, theme sovereignty, MVVM invariants
- `docs/raw/architecture/integration-contracts/` — Getting started, state management, feature structure

## License

Copyright (c) 2026 Nikhil Vijayakumar. Licensed under the [MIT License](LICENSE).
