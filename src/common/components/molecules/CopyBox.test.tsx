import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CopyBox } from "./CopyBox";
import { EditablePrompt } from "./EditablePrompt";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

const setClipboard = (writeText: (t: string) => Promise<void>) => Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });

afterEach(() => vi.restoreAllMocks());

describe("CopyBox", () => {
  it("shows the text read-only under an accessible name", () => {
    render(<CopyBox text="hello" label="Prompt" />);
    const area = screen.getByRole("textbox", { name: "Prompt" }) as HTMLTextAreaElement;
    expect(area.value).toBe("hello");
    expect(area.readOnly).toBe(true);
  });

  it("copies and announces the result", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    setClipboard(writeText);
    render(<CopyBox text="hello" label="Prompt" />);
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Copy" })); });
    expect(writeText).toHaveBeenCalledWith("hello");
    expect(screen.getByRole("status").textContent).toBe("Copied");
  });

  it("announces a failure as an alert", async () => {
    setClipboard(vi.fn().mockRejectedValue(new Error("denied")));
    render(<CopyBox text="hello" label="Prompt" />);
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Copy" })); });
    expect(screen.getByRole("alert").textContent).toBe("Copy failed");
  });
});

describe("EditablePrompt", () => {
  it("edits, and Reset restores the built text only when it was changed", () => {
    const onChange = vi.fn();
    const { rerender } = render(<EditablePrompt value="built" built="built" onChange={onChange} label="Prompt" />);
    expect((screen.getByRole("button", { name: "Reset" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(screen.getByRole("textbox", { name: "Prompt" }), { target: { value: "edited" } });
    expect(onChange).toHaveBeenCalledWith("edited");
    rerender(<EditablePrompt value="edited" built="built" onChange={onChange} label="Prompt" />);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(onChange).toHaveBeenLastCalledWith("built");
  });

  it("copies the current edited text", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    setClipboard(writeText);
    render(<EditablePrompt value="edited" built="built" onChange={vi.fn()} label="Prompt" />);
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Copy" })); });
    expect(writeText).toHaveBeenCalledWith("edited");
  });
});
