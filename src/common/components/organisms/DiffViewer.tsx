import type { FC, ReactElement } from "react";
import { Box } from "@mui/material";

export interface DiffViewerProps {
  /** A unified diff (lines starting with `+`, `-`, `@@`, `+++`, `---`). */
  text: string;
  /** Accessible name of the diff region. */
  ariaLabel?: string;
  maxHeight?: number | string;
}

type LineKind = "add" | "remove" | "meta" | "context";

const kindOf = (line: string): LineKind =>
  line.startsWith("+++") || line.startsWith("---") || line.startsWith("@@") ? "meta" : line.startsWith("+") ? "add" : line.startsWith("-") ? "remove" : "context";

const colorOf: Record<LineKind, string | undefined> = { add: "success.main", remove: "error.main", meta: "text.secondary", context: undefined };

/** A unified diff, one line per row. Added and removed lines keep their `+` and `-` marks, so the change is readable without color. */
export const DiffViewer: FC<DiffViewerProps> = ({ text, ariaLabel, maxHeight = 320 }): ReactElement => (
  <Box
    role="region"
    aria-label={ariaLabel}
    tabIndex={0}
    sx={(theme) => ({ ...theme.typography.monoBody, whiteSpace: "pre-wrap", wordBreak: "break-word", border: 1, borderColor: "divider", borderRadius: 1, p: 1, maxHeight, overflow: "auto" })}
  >
    {text.split("\n").map((line, index) => (
      <Box key={index} data-kind={kindOf(line)} sx={{ color: colorOf[kindOf(line)] }}>
        {line || " "}
      </Box>
    ))}
  </Box>
);
