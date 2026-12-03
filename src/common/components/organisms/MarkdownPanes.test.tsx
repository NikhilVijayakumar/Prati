import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageContext } from "../../localization/LanguageContext";
import { MarkdownBody } from "../molecules/MarkdownBody";
import { MarkdownPanes } from "./MarkdownPanes";

const withLang = (ui: React.ReactElement) =>
  render(
    <LanguageContext.Provider value={{ currentLanguage: "en", setCurrentLanguage: () => {}, literal: { "viewer.empty_markdown": "Nothing here", "msg.loading": "Loading" }, availableLanguages: [{ code: "en", label: "English" }] }}>
      {ui}
    </LanguageContext.Provider>,
  );

afterEach(() => vi.restoreAllMocks());

describe("MarkdownBody", () => {
  it("renders markdown", async () => {
    withLang(<MarkdownBody content="# Title" />);
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Title");
  });
  it("shows the empty message for blank content", () => {
    withLang(<MarkdownBody content="  " />);
    expect(screen.getByText("Nothing here")).toBeTruthy();
  });
  it("shows links as plain text in text mode", async () => {
    withLang(<MarkdownBody content="See [the docs](https://example.com)" linkMode="text" />);
    await screen.findByText("the docs");
    expect(screen.queryByRole("link")).toBeNull();
  });
  it("renders normal links by default", async () => {
    withLang(<MarkdownBody content="See [the docs](https://example.com)" />);
    expect((await screen.findByRole("link", { name: "the docs" })).getAttribute("href")).toBe("https://example.com");
  });
  it("lets the caller replace elements", async () => {
    withLang(<MarkdownBody content="![alt text](private/a.png)" components={{ img: ({ alt }) => <span data-testid="pic">{alt}</span> }} />);
    expect((await screen.findByTestId("pic")).textContent).toBe("alt text");
  });
});

describe("MarkdownPanes", () => {
  it("starts split and shows both panes", async () => {
    withLang(<MarkdownPanes text="# Hello" />);
    expect(screen.getByRole("region", { name: "Markdown" })).toBeTruthy();
    expect(screen.getByRole("region", { name: "Polished" })).toBeTruthy();
    await screen.findByRole("heading", { level: 1 });
  });

  it("switches layout (uncontrolled) and reports it", () => {
    const onLayoutChange = vi.fn();
    withLang(<MarkdownPanes text="# Hello" onLayoutChange={onLayoutChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Markdown" }));
    expect(screen.queryByRole("region", { name: "Polished" })).toBeNull();
    expect(onLayoutChange).toHaveBeenCalledWith("source");
    fireEvent.click(screen.getByRole("button", { name: "Polished" }));
    expect(screen.queryByRole("region", { name: "Markdown" })).toBeNull();
  });

  it("can be controlled", () => {
    withLang(<MarkdownPanes text="x" layout="polished" onLayoutChange={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "Markdown" }));
    expect(screen.queryByRole("region", { name: "Markdown" })).toBeNull(); // the parent decides
  });

  it("replaces the source pane with a custom node", () => {
    withLang(<MarkdownPanes text="x" source={<textarea aria-label="Editor" />} defaultLayout="source" />);
    expect(screen.getByRole("textbox", { name: "Editor" })).toBeTruthy();
  });

  it("copies the source text and announces it", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    withLang(<MarkdownPanes text="# Hello" defaultLayout="source" />);
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Copy" })); });
    expect(writeText).toHaveBeenCalledWith("# Hello");
    expect(screen.getByRole("status").textContent).toBe("Copied");
  });
});
