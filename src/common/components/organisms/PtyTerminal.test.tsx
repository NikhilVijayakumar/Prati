import { ThemeProvider } from "@mui/material/styles";
import { act, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { darkTheme, lightTheme } from "../../../theme/appTheme";
import { PtyTerminal, type XtermLike, type XtermModules } from "./PtyTerminal";

type Fake = XtermLike & { write: ReturnType<typeof vi.fn>; open: ReturnType<typeof vi.fn>; dispose: ReturnType<typeof vi.fn>; inputDispose: ReturnType<typeof vi.fn>; dataHandler?: (d: string) => void; initial: Record<string, unknown> };

const made = { terms: [] as Fake[], fits: [] as Array<{ fit: ReturnType<typeof vi.fn> }> };

class FakeTerminal {
  cols = 100;
  rows = 30;
  options: Record<string, unknown>;
  initial: Record<string, unknown>;
  write = vi.fn();
  open = vi.fn();
  dispose = vi.fn();
  inputDispose = vi.fn();
  dataHandler?: (d: string) => void;
  constructor(opts: Record<string, unknown>) {
    this.initial = JSON.parse(JSON.stringify(opts));
    this.options = { ...opts };
    made.terms.push(this as unknown as Fake);
  }
  loadAddon(): void {}
  onData(handler: (d: string) => void) {
    this.dataHandler = handler;
    return { dispose: this.inputDispose };
  }
}
class FakeFit {
  fit = vi.fn();
  constructor() {
    made.fits.push(this);
  }
}
const modules = (): XtermModules => ({ Terminal: FakeTerminal as unknown as XtermModules["Terminal"], FitAddon: FakeFit as unknown as XtermModules["FitAddon"] });
const loadXterm = () => Promise.resolve(modules());

beforeEach(() => {
  made.terms.length = 0;
  made.fits.length = 0;
});

const ready = () => waitFor(() => expect(made.terms).toHaveLength(1));
const base = { loadXterm, subscribe: () => () => undefined, onInput: vi.fn(), ariaLabel: "t" };

describe("PtyTerminal", () => {
  it("is a named region and opens a terminal using the theme's colors and mono font", async () => {
    render(<ThemeProvider theme={lightTheme}><PtyTerminal {...base} ariaLabel="Agent terminal" /></ThemeProvider>);
    expect(screen.getByRole("region", { name: "Agent terminal" })).toBeTruthy();
    await ready();
    expect(made.terms[0].open).toHaveBeenCalledTimes(1);
    expect(made.terms[0].initial.theme).toEqual({ background: lightTheme.palette.background.paper, foreground: lightTheme.palette.text.primary, cursor: lightTheme.palette.primary.main });
    expect(String(made.terms[0].initial.fontFamily)).toContain("Mono");
  });

  it("writes subscribed output into the terminal and forwards typed input", async () => {
    let write: ((d: string) => void) | undefined;
    const onInput = vi.fn();
    render(<PtyTerminal {...base} subscribe={(w) => { write = w; return () => undefined; }} onInput={onInput} />);
    await ready();
    await waitFor(() => expect(write).toBeDefined());
    write!("hello");
    expect(made.terms[0].write).toHaveBeenCalledWith("hello");
    made.terms[0].dataHandler!("ls\r");
    expect(onInput).toHaveBeenCalledWith("ls\r");
  });

  it("reports its size after fitting, only while visible", async () => {
    const onResize = vi.fn();
    const { rerender } = render(<PtyTerminal {...base} onResize={onResize} active={false} />);
    await ready();
    expect(made.fits[0].fit).not.toHaveBeenCalled(); // hidden: nothing to fit
    expect(onResize).not.toHaveBeenCalled();
    rerender(<PtyTerminal {...base} onResize={onResize} active />);
    await waitFor(() => expect(onResize).toHaveBeenCalledWith(100, 30));
  });

  it("stops delivery and disposes the terminal on unmount", async () => {
    const stop = vi.fn();
    const { unmount } = render(<PtyTerminal {...base} subscribe={() => stop} />);
    await ready();
    await act(async () => { unmount(); });
    expect(stop).toHaveBeenCalledTimes(1);
    expect(made.terms[0].dispose).toHaveBeenCalledTimes(1);
    expect(made.terms[0].inputDispose).toHaveBeenCalledTimes(1);
  });

  it("is hidden but stays mounted when not active", async () => {
    const { container } = render(<PtyTerminal {...base} active={false} />);
    await ready();
    expect(container.querySelector('[aria-label="t"]')).toHaveStyle({ display: "none" }); // mounted, not shown
  });

  it("changes theme live without recreating the terminal, so the screen and scrollback are kept", async () => {
    const view = (theme: typeof lightTheme) => <ThemeProvider theme={theme}><PtyTerminal {...base} /></ThemeProvider>;
    const { rerender } = render(view(lightTheme));
    await ready();
    rerender(view(darkTheme));
    await waitFor(() => expect((made.terms[0].options.theme as { background: string }).background).toBe(darkTheme.palette.background.paper));
    expect(made.terms).toHaveLength(1); // same terminal
    expect(made.terms[0].dispose).not.toHaveBeenCalled();
  });

  it("reads the loader once, so a new function on each render does not restart the terminal", async () => {
    const { rerender } = render(<PtyTerminal {...base} loadXterm={() => Promise.resolve(modules())} />);
    await ready();
    rerender(<PtyTerminal {...base} loadXterm={() => Promise.resolve(modules())} />);
    await act(async () => {});
    expect(made.terms).toHaveLength(1);
  });

  it("falls back to the generic monospace family under a plain MUI theme", async () => {
    render(<PtyTerminal {...base} />);
    await ready();
    expect(made.terms[0].initial.fontFamily).toBe("monospace");
  });
});

describe("PtyTerminal when xterm cannot be loaded", () => {
  it("says so instead of failing", async () => {
    render(<PtyTerminal {...base} loadXterm={() => Promise.reject(new Error("not installed"))} />);
    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("could not be loaded"));
  });
  it("shows the caller's own text", async () => {
    render(<PtyTerminal {...base} loadXterm={() => Promise.reject(new Error("x"))} unavailableText="Install the terminal add-on." />);
    await waitFor(() => expect(screen.getByText("Install the terminal add-on.")).toBeTruthy());
  });
});
