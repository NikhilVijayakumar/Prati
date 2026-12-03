import { useId, type FC, type ReactElement, type ReactNode } from "react";
import { Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";

export interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Shown on the confirm button while `busy` (defaults to the confirm label). */
  busyLabel?: string;
  /** Red confirm button for destructive actions such as delete. */
  destructive?: boolean;
  /** An action is running: both buttons are disabled and the dialog cannot be dismissed. */
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: FC<ConfirmDialogProps> = ({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  busyLabel,
  destructive = false,
  busy = false,
  onConfirm,
  onCancel,
}): ReactElement => {
  const { literal } = useLanguage();
  const titleId = useId();
  const messageId = useId();
  const confirm = confirmLabel ?? literal["action.confirm"] ?? "Confirm";
  return (
    <Dialog
      open={open}
      onClose={busy ? undefined : onCancel}
      maxWidth="xs"
      fullWidth
      aria-labelledby={titleId}
      aria-describedby={messageId}
    >
      <DialogTitle id={titleId}>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText id={messageId}>{message}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} disabled={busy}>
          {cancelLabel ?? literal["action.cancel"] ?? "Cancel"}
        </Button>
        <Button
          variant="contained"
          color={destructive ? "error" : "primary"}
          onClick={onConfirm}
          disabled={busy}
          startIcon={busy ? <CircularProgress size={16} color="inherit" aria-hidden="true" /> : undefined}
        >
          {busy ? (busyLabel ?? literal["state.working"] ?? confirm) : confirm}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
