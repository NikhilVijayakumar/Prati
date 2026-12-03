import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PictureCard } from "./PictureCard";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

afterEach(() => vi.unstubAllGlobals());

describe("PictureCard", () => {
  it("disables the actions while there is no picture", () => {
    render(<PictureCard alt="Face" />);
    for (const name of ["View large", "Copy image", "Download image"]) {
      expect((screen.getByRole("button", { name }) as HTMLButtonElement).disabled).toBe(true);
    }
  });

  it("opens the picture large in a named dialog", () => {
    render(<PictureCard src="a.png" alt="Face" />);
    fireEvent.click(screen.getByRole("button", { name: "View large" }));
    expect(screen.getByRole("dialog", { name: "Face" })).toBeTruthy();
  });

  it("copies the picture as PNG and announces it", async () => {
    const write = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("ClipboardItem", class { constructor(public items: unknown) {} });
    vi.stubGlobal("fetch", async () => ({ blob: async () => new Blob(["x"], { type: "image/png" }) }));
    Object.defineProperty(navigator, "clipboard", { value: { write }, configurable: true });
    render(<PictureCard src="a.png" alt="Face" />);
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Copy image" })); });
    expect(write).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("status").textContent).toBe("Copied");
  });

  it("announces a failed copy as an alert", async () => {
    vi.stubGlobal("ClipboardItem", undefined);
    render(<PictureCard src="a.png" alt="Face" />);
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Copy image" })); });
    expect(screen.getByRole("alert").textContent).toBe("Copy failed");
  });

  it("shows a locked marker and a lock toggle only when a handler is given", () => {
    const onToggleLock = vi.fn();
    const { rerender } = render(<PictureCard src="a.png" alt="Face" locked />);
    expect(screen.getByText("Locked")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Unlock" })).toBeNull();
    rerender(<PictureCard src="a.png" alt="Face" locked onToggleLock={onToggleLock} />);
    fireEvent.click(screen.getByRole("button", { name: "Unlock" }));
    expect(onToggleLock).toHaveBeenCalledTimes(1);
  });

  it("renders extra badges and actions from the caller", () => {
    render(<PictureCard src="a.png" alt="Face" badges={<span>Score 0.8</span>} actions={<button type="button">Reject</button>} />);
    expect(screen.getByText("Score 0.8")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Reject" })).toBeTruthy();
  });
});

describe("PictureCard download failure", () => {
  it("announces a failed download instead of leaving an unhandled rejection", async () => {
    vi.stubGlobal("fetch", async () => { throw new Error("network"); });
    render(<PictureCard src="a.png" alt="Face" />);
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Download image" })); });
    expect(screen.getByRole("alert").textContent).toBe("Download failed");
  });
});
