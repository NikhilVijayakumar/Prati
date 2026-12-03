import type { FC, ReactElement } from "react";
import { Box, Button, Stack, TextField } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { StatusMessage } from "../atoms/StatusMessage";
import { useCopyToClipboard } from "./useCopyToClipboard";

export interface CopyBoxProps {
  text: string;
  /** Accessible name of the read-only text area. */
  label: string;
  copyLabel?: string;
  copiedLabel?: string;
  failedLabel?: string;
  minRows?: number;
  maxRows?: number;
}

/** Read-only monospace text with a Copy button and an announced result ("Copied" or "Copy failed"). */
export const CopyBox: FC<CopyBoxProps> = ({
  text,
  label,
  copyLabel,
  copiedLabel,
  failedLabel,
  minRows = 10,
  maxRows = 26,
}): ReactElement => {
  const { literal } = useLanguage();
  const { status, copy } = useCopyToClipboard(text);
  const message =
    status === "copied" ? (copiedLabel ?? literal["state.copied"] ?? "Copied")
    : status === "failed" ? (failedLabel ?? literal["state.copy_failed"] ?? "Copy failed")
    : "";
  return (
    <Stack spacing={1}>
      <Box sx={{ display: "flex", alignItems: "center", gap: spacing.md }}>
        <Button variant="contained" size="small" onClick={() => void copy()}>
          {copyLabel ?? literal["action.copy"] ?? "Copy"}
        </Button>
        <StatusMessage message={message} severity={status === "failed" ? "error" : "success"} />
      </Box>
      <TextField
        multiline
        fullWidth
        minRows={minRows}
        maxRows={maxRows}
        value={text}
        slotProps={{
          input: { readOnly: true, sx: (theme) => ({ ...theme.typography.monoBody }) },
          htmlInput: { "aria-label": label },
        }}
      />
    </Stack>
  );
};
