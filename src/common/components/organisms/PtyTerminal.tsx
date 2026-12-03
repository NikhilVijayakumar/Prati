/* eslint-disable @typescript-eslint/no-explicit-any -- the xterm classes are supplied by the application; their exact types stay out of Prati's public API */
import { useEffect, useRef, useState, type FC, type ReactElement } from "react";
import { Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { StatusMessage } from "../atoms/StatusMessage";

/** The part of an xterm `Terminal` this component uses. */
export interface XtermLike {
  cols: number;
  rows: number;
  options: any;
  open(element: HTMLElement): void;
  write(data: string): void;
  onData(listener: (data: string) => void): { dispose(): void };
  loadAddon(addon: any): void;
  dispose(): void;
}

/** The xterm classes, supplied by the application so that Prati never imports xterm itself. */
export interface XtermModules {
  Terminal: new (options: any) => XtermLike;
  FitAddon: new () => { fit(): void };
}

export interface PtyTerminalProps {
  /**
   * Loads xterm for this terminal. Prati does not depend on xterm: the application installs `@xterm/xterm` and
   * `@xterm/addon-fit` and passes a loader, for example
   * `async () => ({ Terminal: (await import("@xterm/xterm")).Terminal, FitAddon: (await import("@xterm/addon-fit")).FitAddon })`.
   * It is read once, when the component mounts. If it rejects, `unavailableText` is shown.
   */
  loadXterm: () => Promise<XtermModules>;
  /**
   * Called once when the terminal is ready, with a function that writes output into it. Return a function that stops delivery.
   * Output that arrived before the terminal was ready is the caller's to buffer and replay inside this call.
   */
  subscribe: (write: (data: string) => void) => () => void;
  /** Called with the characters the user types or pastes. */
  onInput: (data: string) => void;
  /** Called with the new size (columns, rows) whenever the terminal is fitted to its box. */
  onResize?: (cols: number, rows: number) => void;
  /** Whether the terminal is visible. It stays mounted while hidden so its scrollback is kept, and refits when shown again. */
  active?: boolean;
  /** Accessible name of the terminal. */
  ariaLabel: string;
  /** Shown when xterm could not be loaded. */
  unavailableText?: string;
  fontSize?: number;
  scrollback?: number;
  /** Turns on xterm's screen-reader mode (slower, but output is exposed to assistive technology). */
  screenReaderMode?: boolean;
}

type Status = "loading" | "ready" | "unavailable";

/**
 * A terminal screen (xterm.js) for a pseudo-terminal session that lives elsewhere. It does not start or own the process: it
 * shows the output you give it and reports input and size. Colors and font follow the theme and change live without
 * clearing the screen. Import xterm's stylesheet (`@xterm/xterm/css/xterm.css`) once in the application. Note: a terminal
 * captures the Tab key while it has focus.
 */
export const PtyTerminal: FC<PtyTerminalProps> = ({
  loadXterm,
  subscribe,
  onInput,
  onResize,
  active = true,
  ariaLabel,
  unavailableText,
  fontSize = 13,
  scrollback = 5000,
  screenReaderMode = false,
}): ReactElement => {
  const theme = useTheme();
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");
  const term = useRef<XtermLike | null>(null);
  const activeRef = useRef(active);
  const refit = useRef<(() => void) | undefined>(undefined);
  const handlers = useRef({ loadXterm, subscribe, onInput, onResize });
  handlers.current = { loadXterm, subscribe, onInput, onResize };
  activeRef.current = active;

  // monoBody exists in Prati themes; a plain MUI theme falls back to the generic monospace family
  const fontFamily = (theme.typography as { monoBody?: { fontFamily?: string } }).monoBody?.fontFamily ?? "monospace";
  const colors = { background: theme.palette.background.paper, foreground: theme.palette.text.primary, cursor: theme.palette.primary.main };
  const settings = useRef({ fontFamily, fontSize, scrollback, screenReaderMode, colors });
  settings.current = { fontFamily, fontSize, scrollback, screenReaderMode, colors };

  // Created once. Later changes of theme, font or size are applied to the live terminal below, so its screen is never cleared.
  useEffect(() => {
    const el = host.current;
    if (!el) return undefined;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      try {
        const { Terminal, FitAddon } = await handlers.current.loadXterm();
        if (cancelled) return;
        const s = settings.current;
        const instance = new Terminal({ fontFamily: s.fontFamily, fontSize: s.fontSize, cursorBlink: true, scrollback: s.scrollback, screenReaderMode: s.screenReaderMode, theme: s.colors });
        const fit = new FitAddon();
        instance.loadAddon(fit);
        instance.open(el);
        term.current = instance;
        const stop = handlers.current.subscribe((data) => instance.write(data));
        const input = instance.onData((data) => handlers.current.onInput(data));
        const doFit = (): void => {
          if (!activeRef.current) return; // hidden: it has no size to fit
          try {
            fit.fit();
            handlers.current.onResize?.(instance.cols, instance.rows);
          } catch {
            /* not ready yet */
          }
        };
        refit.current = doFit;
        const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(doFit) : undefined;
        observer?.observe(el);
        doFit();
        setStatus("ready");
        cleanup = () => {
          refit.current = undefined;
          term.current = null;
          observer?.disconnect();
          input.dispose();
          stop();
          instance.dispose();
        };
      } catch {
        if (!cancelled) setStatus("unavailable");
      }
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  useEffect(() => {
    const instance = term.current;
    if (!instance) return;
    instance.options.theme = colors;
    instance.options.fontFamily = fontFamily;
    instance.options.fontSize = fontSize;
    instance.options.scrollback = scrollback;
    instance.options.screenReaderMode = screenReaderMode;
    refit.current?.();
  }, [colors.background, colors.foreground, colors.cursor, fontFamily, fontSize, scrollback, screenReaderMode, status]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (active) refit.current?.();
  }, [active]);

  return (
    <Box role="region" aria-label={ariaLabel} sx={{ position: "relative", width: "100%", height: "100%", display: active ? "block" : "none" }}>
      {status === "unavailable" && <StatusMessage severity="warning" message={unavailableText ?? "The terminal could not be loaded."} />}
      <Box ref={host} sx={{ position: "absolute", inset: 8 }} />
    </Box>
  );
};
