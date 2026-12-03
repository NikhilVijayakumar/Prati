import type { FC, ReactElement } from "react";
import { Alert, Box, Button, CircularProgress, List, ListItem, ListItemIcon, ListItemText, Stack, TextField, Typography } from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { CopyBox } from "../molecules/CopyBox";

export interface PasteFinding {
  severity: "error" | "warning";
  message: string;
  /** Where in the pasted text (for example a line). */
  detail?: string;
}

export interface PromptPasteLoopLabels {
  promptLabel?: string;
  replyLabel?: string;
  replyHelp?: string;
  check?: string;
  submit?: string;
  errorTitle?: string;
  findingsTitle?: string;
  severity?: { error?: string; warning?: string };
}

export interface PromptPasteLoopProps {
  /** The prompt to copy out (to an agent or a chat). */
  prompt: string;
  /** The pasted reply. The text is yours to hold: it stays when a check refuses it, so it can be fixed in place. */
  reply: string;
  onReplyChange: (text: string) => void;
  /** Check the reply without saving it. Omit for no Check button. */
  onCheck?: () => void;
  /** Save or apply the reply. */
  onSubmit: () => void;
  busy?: boolean;
  /** The reply cannot change (for example an approved revision). */
  locked?: boolean;
  /** Line-by-line findings from a check. */
  findings?: PasteFinding[];
  /** The whole reply was refused: a message shown above the findings. */
  error?: string;
  /** What happened on success ("Saved as v3"). */
  done?: string;
  labels?: PromptPasteLoopLabels;
}

/**
 * The loop for working with an outside agent: copy a prompt out, paste the reply back, check it, save it. A refusal names
 * the problem and keeps the pasted text. Findings carry their severity as text and an icon, not color alone.
 */
export const PromptPasteLoop: FC<PromptPasteLoopProps> = ({
  prompt,
  reply,
  onReplyChange,
  onCheck,
  onSubmit,
  busy = false,
  locked = false,
  findings,
  error,
  done,
  labels,
}): ReactElement => {
  const { literal } = useLanguage();
  const replyLabel = labels?.replyLabel ?? literal["paste.reply_label"] ?? "Pasted reply";
  const severityText = {
    error: labels?.severity?.error ?? literal["paste.severity.error"] ?? "Error",
    warning: labels?.severity?.warning ?? literal["paste.severity.warning"] ?? "Warning",
  };
  const hasFindings = Boolean(findings && findings.length > 0);

  return (
    <Stack spacing={2}>
      <CopyBox text={prompt} label={labels?.promptLabel ?? literal["paste.prompt_label"] ?? "Prompt"} />
      <TextField
        multiline
        fullWidth
        minRows={6}
        maxRows={20}
        value={reply}
        disabled={locked}
        onChange={(event) => onReplyChange(event.target.value)}
        helperText={labels?.replyHelp ?? literal["paste.reply_help"]}
        slotProps={{ input: { sx: (theme) => ({ ...theme.typography.monoBody }) }, htmlInput: { "aria-label": replyLabel } }}
      />
      <Box sx={{ display: "flex", gap: spacing.md, flexWrap: "wrap" }}>
        {onCheck && (
          <Button variant="outlined" disabled={busy || locked || reply.trim() === ""} onClick={onCheck}>
            {labels?.check ?? literal["paste.check"] ?? "Check"}
          </Button>
        )}
        <Button
          variant="contained"
          disabled={busy || locked || reply.trim() === ""}
          onClick={onSubmit}
          startIcon={busy ? <CircularProgress size={16} color="inherit" aria-hidden="true" /> : undefined}
        >
          {labels?.submit ?? literal["action.save"] ?? "Save"}
        </Button>
      </Box>
      {error && (
        <Alert severity="error" role="alert">
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {labels?.errorTitle ?? literal["paste.refused"] ?? "The reply was not accepted. Your text is kept; fix it and try again."}
          </Typography>
          {error}
        </Alert>
      )}
      {hasFindings && (
        <Box role="region" aria-label={labels?.findingsTitle ?? literal["paste.findings"] ?? "Findings"}>
          <List dense disablePadding>
            {findings!.map((finding, index) => (
              <ListItem key={index} disableGutters alignItems="flex-start">
                <ListItemIcon sx={{ minWidth: 32, color: finding.severity === "error" ? "error.main" : "warning.main" }}>
                  {finding.severity === "error" ? <ErrorOutlineIcon fontSize="small" aria-hidden="true" /> : <WarningAmberIcon fontSize="small" aria-hidden="true" />}
                </ListItemIcon>
                <ListItemText primary={`${severityText[finding.severity]}: ${finding.message}`} secondary={finding.detail} />
              </ListItem>
            ))}
          </List>
        </Box>
      )}
      {done && (
        <Alert severity="success" role="status">
          {done}
        </Alert>
      )}
    </Stack>
  );
};
