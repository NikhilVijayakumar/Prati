import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ImageThumb } from "../molecules/ImageThumb";
import { ImageGallery } from "./ImageGallery";
import { Slideshow } from "./Slideshow";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

const items = [
  { id: "a", src: "a.png", caption: "Front" },
  { id: "b", src: "b.png", caption: "Side" },
  { id: "c", caption: "Back (loading)" },
];

describe("ImageThumb", () => {
  it("shows the picture, or a named placeholder while it loads", () => {
    const { rerender } = render(<ImageThumb src="x.png" alt="Face" />);
    expect(screen.getByRole("img", { name: "Face" }).tagName).toBe("IMG");
    rerender(<ImageThumb alt="Face" />);
    expect(screen.getByRole("img", { name: "Face" }).tagName).toBe("DIV");
  });
  it("is a toggle button when clickable", () => {
    const onClick = vi.fn();
    render(<ImageThumb src="x.png" alt="Face" selected onClick={onClick} />);
    const button = screen.getByRole("button", { name: "Face" });
    expect(button.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalled();
  });
});

describe("Slideshow", () => {
  it("shows the caption, position and moves with buttons, wrapping around", () => {
    const onIndexChange = vi.fn();
    render(<Slideshow items={items} index={0} onIndexChange={onIndexChange} />);
    expect(screen.getByRole("heading", { name: "Front" })).toBeTruthy();
    expect(screen.getByText("1 / 3")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(onIndexChange).toHaveBeenLastCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onIndexChange).toHaveBeenLastCalledWith(1);
  });

  it("moves with the arrow keys", () => {
    const onIndexChange = vi.fn();
    render(<Slideshow items={items} index={1} onIndexChange={onIndexChange} />);
    const region = screen.getByLabelText("Side", { selector: "div" });
    fireEvent.keyDown(region, { key: "ArrowRight" });
    expect(onIndexChange).toHaveBeenLastCalledWith(2);
    fireEvent.keyDown(region, { key: "ArrowLeft" });
    expect(onIndexChange).toHaveBeenLastCalledWith(0);
  });

  it("has a dot button per picture that marks the current one", () => {
    const onIndexChange = vi.fn();
    render(<Slideshow items={items} index={1} onIndexChange={onIndexChange} />);
    const dots = within(screen.getByRole("list", { name: "Pictures" })).getAllByRole("button");
    expect(dots).toHaveLength(3);
    expect(dots[1].getAttribute("aria-current")).toBe("true");
    fireEvent.click(dots[2]);
    expect(onIndexChange).toHaveBeenCalledWith(2);
  });

  it("disables Previous and Next for a single picture", () => {
    render(<Slideshow items={[items[0]]} index={0} onIndexChange={vi.fn()} />);
    expect((screen.getByRole("button", { name: "Next" }) as HTMLButtonElement).disabled).toBe(true);
  });
});

describe("ImageGallery", () => {
  it("opens the slideshow at the chosen thumbnail and closes it", async () => {
    render(<ImageGallery items={items} />);
    expect(screen.getAllByRole("button")).toHaveLength(3);
    fireEvent.click(screen.getByRole("button", { name: "Side" }));
    const dialog = screen.getByRole("dialog", { name: "Pictures" });
    expect(within(dialog).getByRole("heading", { name: "Side" })).toBeTruthy();
    expect(within(dialog).getByText("2 / 3")).toBeTruthy();
    fireEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull()); // after the exit transition
  });
});
