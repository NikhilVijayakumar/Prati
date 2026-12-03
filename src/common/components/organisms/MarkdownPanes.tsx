import { useState, type FC, type ReactElement, type ReactNode } from "react";
import { Box, Button, Stack, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import type { Components } from "react-markdown";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { StatusMessage } from "../atoms/StatusMessage";
import { MarkdownBody } from "../molecules/MarkdownBody";
import { useCopyToClipboard } from "../molecules/useCopyToClipboard";

export type PaneLayout = "split" | "source" | "polished";

export interface MarkdownPanesLabels {
  layout?: string;
  split?: string;
  source?: string;
  polished?: string;
  copy?: string;
  copied?: string;
  copyFailed?: string;
}

export interface MarkdownPanesProps {
  text: string;
  /** Replaces the plain markdown pane (for example an editor). The polished pane always renders `text`. */
  source?: ReactNode;
  /** Controlled layout; omit both `layout` and `onLayoutChange` for an uncontrolled one (starts as `defaultLayout`). */
  layout?: PaneLayout;
  defaultLayout?: PaneLayout;
  onLayoutChange?: (layout: PaneLayout) => void;
  components?: Components;
  linkMode?: "default" | "text";
  labels?: MarkdownPanesLabels;
  maxHeight?: number | string;
}

/** Markdown source and its rendering side by side, or either alone, with a Copy button for the source text. */
export const MarkdownPanes: FC<MarkdownPanesProps> = ({
  text,
  source,
  layout: layoutProp,
  defaultLayout = "split",
  onLayoutChange,
  components,
  linkMode,
  labels,
  maxHeight = 620,
}): ReactElement => {
  const { literal } = useLanguage();
  const [own, setOwn] = useState<PaneLayout>(defaultLayout);
  const layout = layoutProp ?? own;
  const { status, copy } = useCopyToClipboard(text);
  const name = {
    split: labels?.split ?? literal["panes.split"] ?? "Split",
    source: labels?.source ?? literal["panes.source"] ?? "Markdown",
    polished: labels?.polished ?? literal["panes.polished"] ?? "Polished",
  };
  const message =
    status === "copied" ? (labels?.copied ?? literal["state.copied"] ?? "Copied") : status === "failed" ? (labels?.copyFailed ?? literal["state.copy_failed"] ?? "Copy failed") : "";

  const choose = (next: PaneLayout | null): void => {
    if (!next) return;
    if (layoutProp === undefined) setOwn(next);
    onLayoutChange?.(next);
  };
  const pane = (label: string, body: ReactNode): ReactElement => (
    <Box component="section" aria-label={label} sx={{ border: 1, borderColor: "divider", borderRadius: 3, bgcolor: "background.paper", overflow: "auto", maxHeight, minWidth: 0 }}>
      <Typography variant="overline" sx={{ display: "block", px: spacing.md, py: spacing.xs, borderBottom: 1, borderColor: "divider" }}>
        {label}
      </Typography>
      <Box sx={{ p: spacing.md }}>{body}</Box>
    </Box>
  );

  return (
    <Stack spacing={1.5}>
      <Stack direction="row" spacing={1.5} alignItems="center">
        <ToggleButtonGroup exclusive size="small" value={layout} onChange={(_event, next: PaneLayout | null) => choose(next)} aria-label={labels?.layout ?? literal["panes.layout"] ?? "Layout"}>
          <ToggleButton value="split" sx={{ minHeight: 36 }}>{name.split}</ToggleButton>
          <ToggleButton value="source" sx={{ minHeight: 36 }}>{name.source}</ToggleButton>
          <ToggleButton value="polished" sx={{ minHeight: 36 }}>{name.polished}</ToggleButton>
        </ToggleButtonGroup>
        <Button size="small" onClick={() => void copy()}>{labels?.copy ?? literal["action.copy"] ?? "Copy"}</Button>
        <StatusMessage message={message} severity={status === "failed" ? "error" : "success"} />
      </Stack>
      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: layout === "split" ? { xs: "1fr", lg: "1fr 1fr" } : "1fr", alignItems: "start" }}>
        {layout !== "polished" &&
          pane(name.source, source ?? <Box component="pre" sx={(theme) => ({ m: 0, ...theme.typography.monoBody, whiteSpace: "pre-wrap" })}>{text}</Box>)}
        {layout !== "source" && pane(name.polished, <MarkdownBody content={text} components={components} linkMode={linkMode} />)}
      </Box>
    </Stack>
  );
};
