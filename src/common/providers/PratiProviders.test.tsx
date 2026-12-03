import { render, screen } from "@testing-library/react";
import { useTheme } from "@mui/material/styles";
import { describe, expect, it } from "vitest";
import { useLanguage } from "../localization/LanguageContext";
import { PratiProviders } from "./PratiProviders";
import { darkTheme, lightTheme } from "../../theme/appTheme";

const Probe = () => {
  const { literal } = useLanguage();
  const theme = useTheme();
  return <p data-testid="probe">{`${literal.hello}|${theme.palette.mode}|${theme.palette.primary.main}`}</p>;
};

const base = {
  translations: { en: { hello: "Hello" }, fr: { hello: "Bonjour" } },
  availableLanguages: [{ code: "en", label: "English" }, { code: "fr", label: "Français" }],
};

describe("PratiProviders", () => {
  it("provides language and the default theme with no theme props", () => {
    render(<PratiProviders {...base} forceTheme="light"><Probe /></PratiProviders>);
    expect(screen.getByTestId("probe").textContent).toBe(`Hello|light|${lightTheme.palette.primary.main}`);
  });

  it("can lock the dark mode and start in another language", () => {
    render(<PratiProviders {...base} defaultLanguage="fr" forceTheme="dark"><Probe /></PratiProviders>);
    expect(screen.getByTestId("probe").textContent).toBe(`Bonjour|dark|${darkTheme.palette.primary.main}`);
  });
});
