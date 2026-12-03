import type { FC, MouseEvent, ReactElement } from "react";
import { Box, Tooltip } from "@mui/material";
import type { Breakpoint, SxProps, Theme } from "@mui/material/styles";
import { useReducedMotion } from "framer-motion";
import { useScrollSpy } from "./useScrollSpy";

export interface ScrollSpyItem {
  /** Id of the section element on the page. */
  id: string;
  label: string;
}

export interface ScrollSpyNavProps {
  items: ScrollSpyItem[];
  /** Accessible name of the navigation. */
  ariaLabel: string;
  /** Called after the page scrolls to a chosen section. */
  onSelect?: (id: string) => void;
  /** Where the active section changes, as a share of the viewport height (default one third). */
  triggerRatio?: number;
  /** The smallest breakpoint at which the rail is shown (default `lg`; `xs` shows it always). */
  showFrom?: Breakpoint;
  sx?: SxProps<Theme>;
}

/**
 * A rail of dots, one per page section, that follows the scroll position. Each dot is a real link to its section
 * (keyboard focusable, `aria-current="location"` on the active one) and has a tooltip with the section name.
 * Shown from the `showFrom` breakpoint up (default large).
 */
export const ScrollSpyNav: FC<ScrollSpyNavProps> = ({ items, ariaLabel, onSelect, triggerRatio, showFrom = "lg", sx }): ReactElement => {
  const { activeId } = useScrollSpy(items.map((item) => item.id), triggerRatio);
  const reduceMotion = useReducedMotion();

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string): void => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    onSelect?.(id);
  };

  return (
    <Box
      component="nav"
      aria-label={ariaLabel}
      sx={[
        {
          position: "fixed",
          left: { xs: 20, md: 60 },
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 100,
          display: showFrom === "xs" ? "flex" : { xs: "none", [showFrom]: "flex" },
          flexDirection: "column",
          gap: 2,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <Tooltip key={item.id} title={item.label} placement="right">
            <Box
              component="a"
              href={`#${item.id}`}
              aria-label={item.label}
              aria-current={active ? "location" : undefined}
              onClick={(event: MouseEvent<HTMLAnchorElement>) => go(event, item.id)}
              sx={{
                // a 24px target around an 8px dot
                width: 24,
                height: 24,
                display: "grid",
                placeItems: "center",
                borderRadius: "50%",
                "&::before": {
                  content: '""',
                  width: active ? 10 : 8,
                  height: active ? 10 : 8,
                  borderRadius: "50%",
                  bgcolor: active ? "primary.main" : "text.disabled",
                  transition: "background-color 0.2s, width 0.2s, height 0.2s",
                },
              }}
            />
          </Tooltip>
        );
      })}
    </Box>
  );
};
