import type { FC, ReactElement, ReactNode } from "react";
import type { Theme } from "@mui/material/styles";
import { LanguageProvider, type TranslationMap } from "../localization/LanguageProvider";
import type { LanguageDefinition } from "../localization/LanguageContext";
import { ThemeProvider } from "../theme/ThemeProvider";
import { darkTheme as defaultDarkTheme, lightTheme as defaultLightTheme } from "../../theme/appTheme";

export interface PratiProvidersProps {
  children: ReactNode;
  translations: TranslationMap;
  availableLanguages: LanguageDefinition[];
  defaultLanguage?: string;
  /** Defaults to Prati's light theme. */
  lightTheme?: Theme;
  /** Defaults to Prati's dark theme. */
  darkTheme?: Theme;
  /** Lock the mode (for example in tests or a design tool). */
  forceTheme?: "light" | "dark";
}

/**
 * Theme (with CssBaseline) outside, language inside: the provider order Prati components expect.
 * Anything else the app needs (state, routing) goes inside or outside as the app decides.
 */
export const PratiProviders: FC<PratiProvidersProps> = ({
  children,
  translations,
  availableLanguages,
  defaultLanguage,
  lightTheme = defaultLightTheme,
  darkTheme = defaultDarkTheme,
  forceTheme,
}): ReactElement => (
  <ThemeProvider lightTheme={lightTheme} darkTheme={darkTheme} forceTheme={forceTheme}>
    <LanguageProvider translations={translations} availableLanguages={availableLanguages} defaultLanguage={defaultLanguage}>
      {children}
    </LanguageProvider>
  </ThemeProvider>
);
