import type { FC, KeyboardEvent, ReactElement } from "react";
import { Box, Button, ButtonBase, Stack, Typography } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { radius } from "../../../theme/tokens/spacing";

export interface SlideshowItem {
  id: string;
  /** Picture URL or data URL; empty shows a placeholder. */
  src?: string;
  caption: string;
}

export interface SlideshowLabels {
  previous?: string;
  next?: string;
  gallery?: string;
}

export interface SlideshowProps {
  items: SlideshowItem[];
  index: number;
  onIndexChange: (index: number) => void;
  /** Focus the slideshow on mount so the arrow keys work at once (for example inside a dialog). */
  autoFocus?: boolean;
  labels?: SlideshowLabels;
}

/**
 * One picture large with its caption, Previous and Next buttons that wrap around, a dot per picture and
 * a "n / total" count. Left and Right arrow keys move; the dots are buttons that mark the current picture.
 */
export const Slideshow: FC<SlideshowProps> = ({ items, index, onIndexChange, autoFocus, labels }): ReactElement => {
  const { literal } = useLanguage();
  const item = items[index];
  if (!item) return <></>;
  const step = (delta: number): void => onIndexChange((index + delta + items.length) % items.length);
  const onKey = (event: KeyboardEvent): void => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };
  const previous = labels?.previous ?? literal["gallery.previous"] ?? "Previous";
  const next = labels?.next ?? literal["gallery.next"] ?? "Next";
  return (
    <Stack spacing={1} alignItems="center" tabIndex={0} autoFocus={autoFocus} onKeyDown={onKey} aria-label={item.caption} sx={{ outline: "none" }}>
      <Typography variant="h3" component="h2" sx={{ textAlign: "center" }}>
        {item.caption}
      </Typography>
      {item.src ? (
        <Box component="img" src={item.src} alt={item.caption} sx={{ maxWidth: "100%", maxHeight: "68vh", objectFit: "contain", borderRadius: radius.sm }} />
      ) : (
        <Box role="img" aria-label={item.caption} sx={{ width: 480, maxWidth: "100%", height: 270, borderRadius: radius.sm, bgcolor: "action.hover" }} />
      )}
      <Stack direction="row" spacing={1} alignItems="center">
        <Button size="small" onClick={() => step(-1)} disabled={items.length < 2}>
          {previous}
        </Button>
        <Stack direction="row" component="ul" spacing={0.75} aria-label={labels?.gallery ?? literal["gallery.label"] ?? "Pictures"} sx={{ listStyle: "none", m: 0, p: 0 }}>
          {items.map((it, i) => (
            <li key={it.id}>
              <ButtonBase
                aria-label={`${i + 1}: ${it.caption}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => onIndexChange(i)}
                sx={{ width: 24, height: 24, borderRadius: "50%", display: "grid", placeItems: "center", "&::before": { content: '""', width: 10, height: 10, borderRadius: "50%", bgcolor: i === index ? "primary.main" : "text.disabled" } }}
              />
            </li>
          ))}
        </Stack>
        <Button size="small" onClick={() => step(1)} disabled={items.length < 2}>
          {next}
        </Button>
      </Stack>
      <Typography variant="caption" color="text.secondary">
        {index + 1} / {items.length}
      </Typography>
    </Stack>
  );
};
