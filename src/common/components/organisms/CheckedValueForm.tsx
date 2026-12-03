import type { FC, ReactElement } from "react";
import { Alert, Box, Button, Stack, TextField, Typography } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { ConnectionBadge } from "../molecules/ConnectionBadge";

export interface ValueCheck {
  id: string;
  ok: boolean;
  message: string;
}

export interface CheckedValueFormProps {
  /** What the value is ("CLI location"). */
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  /** Check the current value without saving it. */
  onVerify: () => void;
  /** Save is allowed only when `canSave` says the CURRENT value was checked. */
  onSave: () => void;
  canSave: boolean;
  busy?: boolean;
  saved?: boolean;
  /** A failure of the check or the save. */
  error?: string | null;
  /** The results of a successful check: one line each. */
  checks?: ValueCheck[];
  /** A line summarising a successful check (for example the version). */
  summary?: string;
  labels?: { verify?: string; save?: string; saved?: string };
}

/** A text value that must be checked before it can be saved (a program path, a service address). Editing it invalidates the last check. */
export const CheckedValueForm: FC<CheckedValueFormProps> = ({
  label,
  value,
  onValueChange,
  onVerify,
  onSave,
  canSave,
  busy = false,
  saved = false,
  error,
  checks,
  summary,
  labels,
}): ReactElement => {
  const { literal } = useLanguage();
  return (
    <Stack spacing={2} component="form" noValidate onSubmit={(event) => { event.preventDefault(); onVerify(); }}>
      <TextField label={label} value={value} onChange={(event) => onValueChange(event.target.value)} fullWidth size="small" />
      <Box sx={{ display: "flex", gap: spacing.md, flexWrap: "wrap" }}>
        <Button type="submit" variant="outlined" disabled={busy || value.trim() === ""}>
          {labels?.verify ?? literal["check.verify"] ?? "Verify"}
        </Button>
        <Button variant="contained" disabled={busy || !canSave} onClick={onSave}>
          {labels?.save ?? literal["action.save"] ?? "Save"}
        </Button>
      </Box>
      {error && <Alert severity="error">{error}</Alert>}
      {summary && (
        <Box sx={{ display: "flex", alignItems: "center", gap: spacing.xs }}>
          <ConnectionBadge state="connected" showLabel label={summary} />
        </Box>
      )}
      {checks && checks.length > 0 && (
        <Box component="ul" aria-label={literal["check.results"] ?? "Check results"} sx={{ listStyle: "none", m: 0, p: 0 }}>
          {checks.map((check) => (
            <Box component="li" key={check.id} sx={{ display: "flex", alignItems: "center", gap: spacing.xs, py: 0.25 }}>
              <ConnectionBadge state={check.ok ? "connected" : "disconnected"} showLabel label={`${check.id}: ${check.message}`} />
            </Box>
          ))}
        </Box>
      )}
      {saved && (
        <Typography role="status" variant="body2" color="success.main">
          {labels?.saved ?? literal["state.saved"] ?? "Saved"}
        </Typography>
      )}
    </Stack>
  );
};
