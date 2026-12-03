import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ScrollSpyNav } from "./ScrollSpyNav";

const items = [{ id: "one", label: "One" }, { id: "two", label: "Two" }, { id: "three", label: "Three" }];
const tops: Record<string, number> = {};

beforeEach(() => {
  Object.assign(tops, { one: 0, two: 800, three: 1600 });
  Object.defineProperty(window, "innerHeight", { value: 900, configurable: true });
  for (const { id } of items) {
    const el = document.createElement("section");
    el.id = id;
    el.getBoundingClientRect = () => ({ top: tops[id] }) as DOMRect;
    el.scrollIntoView = vi.fn();
    document.body.appendChild(el);
  }
});
afterEach(() => { document.body.innerHTML = ""; });

const current = () => screen.getAllByRole("link").find((a) => a.getAttribute("aria-current") === "location")?.getAttribute("aria-label");
const scrollTo = (positions: Record<string, number>) => act(() => { Object.assign(tops, positions); fireEvent.scroll(window); });

describe("ScrollSpyNav", () => {
  it("is a named navigation with one real link per section", () => {
    render(<ScrollSpyNav items={items} ariaLabel="Page sections" showFrom="xs" />);
    expect(screen.getByRole("navigation", { name: "Page sections" })).toBeTruthy();
    expect(screen.getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual(["#one", "#two", "#three"]);
  });

  it("starts on the first section and follows the scroll position", () => {
    render(<ScrollSpyNav items={items} ariaLabel="Page sections" showFrom="xs" />);
    expect(current()).toBe("One");
    scrollTo({ one: -700, two: 100, three: 900 }); // section two's top passed one third of 900px
    expect(current()).toBe("Two");
    scrollTo({ one: -1500, two: -800, three: 200 });
    expect(current()).toBe("Three");
  });

  it("scrolls to the section and reports the choice", () => {
    const onSelect = vi.fn();
    render(<ScrollSpyNav items={items} ariaLabel="Page sections" onSelect={onSelect} showFrom="xs" />);
    fireEvent.click(screen.getByRole("link", { name: "Two" }));
    expect((document.getElementById("two")!.scrollIntoView as ReturnType<typeof vi.fn>)).toHaveBeenCalled();
    expect(onSelect).toHaveBeenCalledWith("two");
  });
});

describe("ScrollSpyNav visibility", () => {
  it("is hidden below its breakpoint by default so it never covers narrow screens", () => {
    render(<ScrollSpyNav items={items} ariaLabel="Page sections" />);
    expect(screen.queryByRole("navigation", { name: "Page sections" })).toBeNull();
  });
});
