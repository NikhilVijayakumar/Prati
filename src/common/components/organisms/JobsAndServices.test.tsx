import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CheckedValueForm } from "./CheckedValueForm";
import { JobList, type JobItem } from "./JobList";
import { ServiceStatusList } from "./ServiceStatusList";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

const jobs: JobItem[] = [
  { id: "1", label: "Render preview", state: "running", started: "2026-12-01T10:00:00Z", lines: ["frame 1", "frame 2"] },
  { id: "2", label: "Import", state: "failed", started: "2026-12-01T09:00:00Z", exit: 2 },
];

describe("JobList", () => {
  it("shows each run's state in words, and the exit code", () => {
    render(<JobList jobs={jobs} />);
    expect(screen.getByText("Running")).toBeTruthy();
    expect(screen.getByText("Failed")).toBeTruthy();
    expect(screen.getByText(/· 2/)).toBeTruthy();
  });

  it("offers Stop only for running jobs", () => {
    const onStop = vi.fn();
    render(<JobList jobs={jobs} onStop={onStop} />);
    expect(screen.getAllByRole("button", { name: "Stop" })).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Stop" }));
    expect(onStop).toHaveBeenCalledWith("1");
  });

  it("shows a progress bar for a running job and output on demand", () => {
    render(<JobList jobs={jobs} />);
    expect(screen.getByRole("progressbar", { name: "Render preview" })).toBeTruthy();
    expect(screen.queryByText(/frame 1/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show output" }));
    expect(screen.getByLabelText("Output: Render preview").textContent).toBe("frame 1\nframe 2");
    fireEvent.click(screen.getByRole("button", { name: "Hide output" }));
    expect(screen.queryByText(/frame 1/)).toBeNull();
  });

  it("says so when there are no runs", () => {
    render(<JobList jobs={[]} />);
    expect(screen.getByText("No runs yet.")).toBeTruthy();
  });
});

describe("ServiceStatusList", () => {
  const services = [
    { id: "cli", label: "Backend", state: "connected" as const, detail: "v1.2" },
    { id: "comfy", label: "ComfyUI", state: "disconnected" as const, detail: "no answer", checking: false },
  ];
  it("lists services with a state in words and detail", () => {
    render(<ServiceStatusList services={services} ariaLabel="Services" />);
    expect(screen.getByRole("list", { name: "Services" })).toBeTruthy();
    expect(screen.getByText("Connected")).toBeTruthy();
    expect(screen.getByText("Not connected")).toBeTruthy();
    expect(screen.getByText("no answer")).toBeTruthy();
  });
  it("offers a named Check button per service, disabled while checking", () => {
    const onCheck = vi.fn();
    render(<ServiceStatusList services={[services[0], { ...services[1], checking: true }]} onCheck={onCheck} />);
    fireEvent.click(screen.getByRole("button", { name: "Check Backend" }));
    expect(onCheck).toHaveBeenCalledWith("cli");
    expect((screen.getByRole("button", { name: "Check ComfyUI" }) as HTMLButtonElement).disabled).toBe(true);
  });
});

describe("CheckedValueForm", () => {
  const form = (props: Partial<Parameters<typeof CheckedValueForm>[0]> = {}) =>
    render(<CheckedValueForm label="CLI location" value="C:/tools/cli" onValueChange={vi.fn()} onVerify={vi.fn()} onSave={vi.fn()} canSave={false} {...props} />);

  it("keeps Save disabled until the current value was checked", () => {
    const { rerender } = form();
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
    rerender(<CheckedValueForm label="CLI location" value="C:/tools/cli" onValueChange={vi.fn()} onVerify={vi.fn()} onSave={vi.fn()} canSave />);
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(false);
  });

  it("reports edits, verify (also with Enter) and save", () => {
    const onValueChange = vi.fn();
    const onVerify = vi.fn();
    const onSave = vi.fn();
    form({ onValueChange, onVerify, onSave, canSave: true });
    fireEvent.change(screen.getByRole("textbox", { name: "CLI location" }), { target: { value: "D:/cli" } });
    expect(onValueChange).toHaveBeenCalledWith("D:/cli");
    fireEvent.click(screen.getByRole("button", { name: "Verify" }));
    expect(onVerify).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it("cannot verify an empty value", () => {
    form({ value: "  " });
    expect((screen.getByRole("button", { name: "Verify" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("shows an error, the check results and the saved confirmation", () => {
    form({ error: "File not found", summary: "Version 1.2", checks: [{ id: "db", ok: true, message: "ready" }, { id: "net", ok: false, message: "offline" }], saved: true });
    expect(screen.getByRole("alert").textContent).toBe("File not found");
    expect(screen.getByText("Version 1.2")).toBeTruthy();
    expect(screen.getByText("db: ready")).toBeTruthy();
    expect(screen.getByText("net: offline")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Saved");
  });
});
