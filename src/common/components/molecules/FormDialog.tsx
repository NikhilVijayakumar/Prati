import {
  useId,
  type FC,
  type FormEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";

export interface FormDialogProps {
  open: boolean;
  title: string;
  /** The form fields. They are laid out in a column and submitted with Enter or the submit button. */
  children: ReactNode;
  submitLabel?: string;
  cancelLabel?: string;
  /** Shown on the submit button while `busy` (defaults to the submit label). */
  busyLabel?: string;
  busy?: boolean;
  submitDisabled?: boolean;
  /** A failure to show above the fields (announced as an alert). */
  error?: string;
  onSubmit: () => void;
  onCancel: () => void;
}

export const FormDialog: FC<FormDialogProps> = ({
  open,
  title,
  children,
  submitLabel,
  cancelLabel,
  busyLabel,
  busy = false,
  submitDisabled = false,
  error,
  onSubmit,
  onCancel,
}): ReactElement => {
  const { literal } = useLanguage();
  const titleId = useId();
  const submit = submitLabel ?? literal["action.save"] ?? "Save";
  const handleSubmit = (event: FormEvent): void => {
    event.preventDefault();
    if (!busy && !submitDisabled) onSubmit();
  };
  return (
    <Dialog
      open={open}
      onClose={busy ? undefined : onCancel}
      maxWidth="sm"
      fullWidth
      aria-labelledby={titleId}
    >
      <Box component="form" noValidate onSubmit={handleSubmit}>
        <DialogTitle id={titleId}>{title}</DialogTitle>
        <DialogContent>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: spacing.md,
              pt: spacing.xs,
            }}
          >
            {error && <Alert severity="error">{error}</Alert>}
            {children}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button type="button" onClick={onCancel} disabled={busy}>
            {cancelLabel ?? literal["action.cancel"] ?? "Cancel"}
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={busy || submitDisabled}
            startIcon={
              busy ? (
                <CircularProgress
                  size={16}
                  color="inherit"
                  aria-hidden="true"
                />
              ) : undefined
            }
          >
            {busy ? (busyLabel ?? literal["state.saving"] ?? submit) : submit}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
