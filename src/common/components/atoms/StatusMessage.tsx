import type { FC, ReactElement } from "react";
import { Typography } from "@mui/material";

export type StatusMessageSeverity = "info" | "success" | "warning" | "error";

export interface StatusMessageProps {
  message?: string;
  severity?: StatusMessageSeverity;
}

const colorOf: Record<StatusMessageSeverity, string> = {
  info: "text.secondary",
  success: "success.main",
  warning: "warning.main",
  error: "error.main",
};

/**
 * A live region for short feedback ("Saved", "Copied", an error). The region is always rendered, even when empty,
 * because screen readers announce changes only in regions that already exist. Errors use `role="alert"`.
 */
export const StatusMessage: FC<StatusMessageProps> = ({ message, severity = "info" }): ReactElement => (
  <Typography
    component="p"
    variant="body2"
    role={severity === "error" ? "alert" : "status"}
    aria-live={severity === "error" ? "assertive" : "polite"}
    color={colorOf[severity]}
    sx={{ m: 0, minHeight: "1.5em" }}
  >
    {message}
  </Typography>
);
