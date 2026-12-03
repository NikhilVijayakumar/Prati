import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LanguageSelector } from "./LanguageComponent";
import { LanguageProvider } from "./LanguageProvider";

const languages = [
  { code: "en", label: "English", group: "Europe" },
  { code: "fr", label: "Français", group: "Europe" },
  { code: "hi", label: "हिन्दी", group: "India" },
];
const translations = { en: { greeting: "Hello" }, fr: { greeting: "Bonjour" }, hi: { greeting: "नमस्ते" } };

const setup = (onBeforeChange?: (code: string) => void | Promise<void>) =>
  render(
    <LanguageProvider translations={translations} availableLanguages={languages}>
      <LanguageSelector onBeforeChange={onBeforeChange} />
    </LanguageProvider>,
  );

const openMenu = () => fireEvent.click(screen.getByRole("button", { name: /English/ }));

describe("LanguageSelector", () => {
  it("lists languages under their group headings", () => {
    setup();
    openMenu();
    expect(screen.getByText("Europe")).toBeTruthy();
    expect(screen.getByText("India")).toBeTruthy();
    expect(screen.getAllByRole("menuitem").map((i) => i.textContent)).toEqual(["English", "Français", "हिन्दी"]);
  });

  it("still changes language without any props", () => {
    setup();
    openMenu();
    fireEvent.click(screen.getByRole("menuitem", { name: "Français" }));
    expect(screen.getByRole("button", { name: /Français/ })).toBeTruthy();
  });

  it("runs onBeforeChange first and changes the language after it resolves", async () => {
    let finish: () => void = () => undefined;
    const pending = new Promise<void>((resolve) => { finish = resolve; });
    const onBeforeChange = vi.fn(() => pending);
    setup(onBeforeChange);
    openMenu();
    fireEvent.click(screen.getByRole("menuitem", { name: "हिन्दी" }));
    expect(onBeforeChange).toHaveBeenCalledWith("hi");
    expect(screen.getByRole("button", { name: /English/, hidden: true }).getAttribute("aria-busy")).toBe("true");
    await act(async () => { finish(); });
    expect(screen.getByRole("button", { name: /हिन्दी/ })).toBeTruthy();
  });

  it("keeps the language and shows a message when onBeforeChange fails", async () => {
    setup(() => Promise.reject(new Error("offline")));
    openMenu();
    await act(async () => { fireEvent.click(screen.getByRole("menuitem", { name: "Français" })); });
    expect(screen.getByRole("alert").textContent).toBe("The language could not be loaded.");
    expect(screen.getByRole("button", { name: /English/, hidden: true })).toBeTruthy();
  });
});
