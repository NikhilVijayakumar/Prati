import { useEffect, useState } from "react";

/**
 * Which section of the page is current while scrolling: the last section whose top has passed
 * `triggerRatio` of the viewport height (default one third). Sections are found by element id.
 * Returns the active id and index (the first section when none has passed, or -1 for no ids).
 */
export function useScrollSpy(ids: string[], triggerRatio = 1 / 3): { activeId: string | undefined; activeIndex: number } {
  const [activeIndex, setActiveIndex] = useState(ids.length > 0 ? 0 : -1);
  const key = ids.join("|");

  useEffect(() => {
    const list = key ? key.split("|") : [];
    if (typeof window === "undefined" || list.length === 0) {
      setActiveIndex(list.length > 0 ? 0 : -1);
      return undefined;
    }
    const update = (): void => {
      const trigger = window.innerHeight * triggerRatio;
      let current = 0;
      list.forEach((id, index) => {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= trigger) current = index;
      });
      setActiveIndex(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [key, triggerRatio]);

  const list = key ? key.split("|") : [];
  return { activeId: list[activeIndex], activeIndex };
}
