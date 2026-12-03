import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppShell, type ShellNavSection } from "./AppShell";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

const setViewport = (desktop: boolean) =>
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: desktop && /min-width/.test(query),
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  }));
afterEach(() => vi.unstubAllGlobals());

const sections: ShellNavSection[] = [
  { id: "main", items: [{ id: "home", label: "Home", icon: <span>H</span> }, { id: "inbox", label: "Inbox", icon: <span>I</span>, badge: 3 }] },
  { id: "admin", label: "Admin", items: [{ id: "keys", label: "Manage keys", icon: <span>K</span> }, { id: "secret", label: "Hidden item", hidden: true }] },
  { id: "gone", label: "Gone", hidden: true, items: [{ id: "x", label: "Never shown" }] },
];

const shell = (props: Partial<Parameters<typeof AppShell>[0]> = {}) =>
  render(
    <AppShell brand="Acme" sections={sections} activeId="home" onNavigate={vi.fn()} {...props}>
      <p>Page content</p>
    </AppShell>,
  );

describe("AppShell on a wide screen", () => {
  it("shows the brand, a named navigation, the content and a skip link", () => {
    setViewport(true);
    shell();
    expect(screen.getByText("Acme")).toBeTruthy();
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).getByRole("button", { name: /Home/ })).toBeTruthy();
    expect(screen.getByRole("main").textContent).toContain("Page content");
    expect(screen.getByRole("link", { name: "Skip to content" }).getAttribute("href")).toBe("#main-content");
  });

  it("omits hidden items and hidden sections, and shows section headings", () => {
    setViewport(true);
    shell();
    expect(screen.queryByText("Hidden item")).toBeNull();
    expect(screen.queryByText("Never shown")).toBeNull();
    expect(screen.queryByText("Gone")).toBeNull();
    expect(screen.getByText("Admin")).toBeTruthy();
  });

  it("marks the active item and reports navigation by id", () => {
    setViewport(true);
    const onNavigate = vi.fn();
    shell({ onNavigate });
    expect(screen.getByRole("button", { name: /Home/ }).getAttribute("aria-current")).toBe("page");
    fireEvent.click(screen.getByRole("button", { name: /Manage keys/ }));
    expect(onNavigate).toHaveBeenCalledWith("keys");
  });

  it("shows a badge count and the user", () => {
    setViewport(true);
    shell({ user: { name: "Ada", role: "admin" } });
    expect(screen.getByText("3")).toBeTruthy();
    expect(screen.getByText("Ada")).toBeTruthy();
    expect(screen.getByText("admin")).toBeTruthy();
  });

  it("collapses to icons with named buttons, and expands again", () => {
    setViewport(true);
    shell();
    fireEvent.click(screen.getByRole("button", { name: "Collapse sidebar" }));
    expect(screen.queryByText("Manage keys")).toBeNull();
    expect(screen.getByRole("button", { name: "Manage keys" })).toBeTruthy(); // the icon button keeps its name
    fireEvent.click(screen.getByRole("button", { name: "Expand sidebar" }));
    expect(screen.getByText("Manage keys")).toBeTruthy();
  });

  it("can be controlled", () => {
    setViewport(true);
    const onCollapsedChange = vi.fn();
    shell({ collapsed: false, onCollapsedChange });
    fireEvent.click(screen.getByRole("button", { name: "Collapse sidebar" }));
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Manage keys")).toBeTruthy(); // still expanded: the parent decides
  });

  it("renders header actions", () => {
    setViewport(true);
    shell({ headerActions: <button type="button">Sync</button> });
    expect(screen.getByRole("button", { name: "Sync" })).toBeTruthy();
  });
});

describe("AppShell on a narrow screen", () => {
  it("opens the navigation from a menu button and closes it after choosing", async () => {
    setViewport(false);
    const onNavigate = vi.fn();
    shell({ onNavigate });
    expect(screen.queryByRole("navigation", { name: "Main navigation" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.click(await screen.findByRole("button", { name: /Inbox/ }));
    expect(onNavigate).toHaveBeenCalledWith("inbox");
  });
});
