import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PromptPasteLoop, type PromptPasteLoopProps } from "./PromptPasteLoop";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

const loop = (props: Partial<PromptPasteLoopProps> = {}) =>
  render(<PromptPasteLoop prompt="Write the plot" reply="" onReplyChange={vi.fn()} onSubmit={vi.fn()} {...props} />);

describe("PromptPasteLoop", () => {
  it("shows the prompt to copy and a reply box", () => {
    loop();
    expect((screen.getByRole("textbox", { name: "Prompt" }) as HTMLTextAreaElement).value).toBe("Write the plot");
    expect(screen.getByRole("textbox", { name: "Pasted reply" })).toBeTruthy();
  });

  it("holds the pasted text in the parent: edits are reported, nothing is cleared", () => {
    const onReplyChange = vi.fn();
    loop({ reply: "draft", onReplyChange });
    fireEvent.change(screen.getByRole("textbox", { name: "Pasted reply" }), { target: { value: "draft 2" } });
    expect(onReplyChange).toHaveBeenCalledWith("draft 2");
    expect((screen.getByRole("textbox", { name: "Pasted reply" }) as HTMLTextAreaElement).value).toBe("draft");
  });

  it("keeps Save and Check disabled until there is text, and while busy or locked", () => {
    const { rerender } = loop({ onCheck: vi.fn() });
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole("button", { name: "Check" }) as HTMLButtonElement).disabled).toBe(true);
    rerender(<PromptPasteLoop prompt="p" reply="text" onReplyChange={vi.fn()} onSubmit={vi.fn()} onCheck={vi.fn()} />);
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(false);
    rerender(<PromptPasteLoop prompt="p" reply="text" onReplyChange={vi.fn()} onSubmit={vi.fn()} busy />);
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
    rerender(<PromptPasteLoop prompt="p" reply="text" onReplyChange={vi.fn()} onSubmit={vi.fn()} locked />);
    expect((screen.getByRole("textbox", { name: "Pasted reply" }) as HTMLTextAreaElement).disabled).toBe(true);
  });

  it("calls check and submit", () => {
    const onCheck = vi.fn();
    const onSubmit = vi.fn();
    loop({ reply: "text", onCheck, onSubmit });
    fireEvent.click(screen.getByRole("button", { name: "Check" }));
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onCheck).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("explains a refusal and says the text is kept", () => {
    loop({ reply: "text", error: "Line 3: unknown id" });
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toContain("Your text is kept");
    expect(alert.textContent).toContain("Line 3: unknown id");
  });

  it("lists findings with severity in words", () => {
    loop({ reply: "text", findings: [{ severity: "error", message: "Missing title", detail: "line 2" }, { severity: "warning", message: "Long summary" }] });
    const region = screen.getByRole("region", { name: "Findings" });
    expect(region.textContent).toContain("Error: Missing title");
    expect(region.textContent).toContain("line 2");
    expect(region.textContent).toContain("Warning: Long summary");
  });

  it("announces success", () => {
    loop({ reply: "text", done: "Saved as v3" });
    expect(screen.getAllByRole("status").some((el) => el.textContent?.includes("Saved as v3"))).toBe(true);
  });
});
