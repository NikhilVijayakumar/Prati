import type { FC, ReactElement } from "react";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { StatusMessage } from "../atoms/StatusMessage";
import { useCopyToClipboard } from "./useCopyToClipboard";

export interface EditablePromptLabels {
  copy?: string;
  copied?: string;
  failed?: string;
  reset?: string;
  hint?: string;
}

export interface EditablePromptProps {
  /** The current (possibly edited) text. */
  value: string;
  /** The text as generated; Reset puts it back and is disabled while `value` equals it. */
  built: string;
  onChange: (text: string) => void;
  /** Accessible name of the text area. */
  label: string;
  labels?: EditablePromptLabels;
  disabled?: boolean;
}

/** Text a person can edit before copying it, with Reset to the generated text and Copy. */
export const EditablePrompt: FC<EditablePromptProps> = ({ value, built, onChange, label, labels, disabled = false }): ReactElement => {
  const { literal } = useLanguage();
  const { status, copy } = useCopyToClipboard(value);
  const message =
    status === "copied" ? (labels?.copied ?? literal["state.copied"] ?? "Copied")
    : status === "failed" ? (labels?.failed ?? literal["state.copy_failed"] ?? "Copy failed")
    : "";
  return (
    <Stack spacing={1}>
      <TextField
        multiline
        fullWidth
        minRows={8}
        maxRows={18}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        slotProps={{
          input: { sx: (theme) => ({ ...theme.typography.monoBody }) },
          htmlInput: { "aria-label": label },
        }}
      />
      <Box sx={{ display: "flex", alignItems: "center", gap: spacing.md, flexWrap: "wrap" }}>
        <Button size="small" variant="outlined" onClick={() => void copy()}>
          {labels?.copy ?? literal["action.copy"] ?? "Copy"}
        </Button>
        <Button size="small" disabled={disabled || value === built} onClick={() => onChange(built)}>
          {labels?.reset ?? literal["action.reset"] ?? "Reset"}
        </Button>
        {(labels?.hint ?? literal["prompt.edit_hint"]) && (
          <Typography variant="caption" color="text.secondary">
            {labels?.hint ?? literal["prompt.edit_hint"]}
          </Typography>
        )}
        <StatusMessage message={message} severity={status === "failed" ? "error" : "success"} />
      </Box>
    </Stack>
  );
};
