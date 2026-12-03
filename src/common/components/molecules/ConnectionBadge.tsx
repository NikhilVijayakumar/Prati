import type { FC, ReactElement } from "react";
import { Box, Typography } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { StatusDot, type StatusDotTone } from "../atoms/StatusDot";

export type ConnectionState = "checking" | "connected" | "unhealthy" | "disconnected";

export interface ConnectionBadgeProps {
  state: ConnectionState;
  /** Overrides the text for the current state (for example "CLI: connected v1.2"). */
  label?: string;
  /** Show the text beside the dot. When false the dot carries the text as its accessible name. */
  showLabel?: boolean;
}

const toneOf: Record<ConnectionState, StatusDotTone> = {
  checking: "waiting",
  connected: "ok",
  unhealthy: "warning",
  disconnected: "error",
};

const fallback: Record<ConnectionState, string> = {
  checking: "Checking",
  connected: "Connected",
  unhealthy: "Needs attention",
  disconnected: "Not connected",
};

/** A status dot with a text for a connection state. Status never relies on color alone: the text is visible or the accessible name. */
export const ConnectionBadge: FC<ConnectionBadgeProps> = ({ state, label, showLabel = false }): ReactElement => {
  const { literal } = useLanguage();
  const text = label ?? literal[`connection.${state}`] ?? fallback[state];
  return (
    <Box component="span" data-state={state} sx={{ display: "inline-flex", alignItems: "center", gap: spacing.xs }}>
      <StatusDot tone={toneOf[state]} ariaLabel={showLabel ? undefined : text} />
      {showLabel && (
        <Typography component="span" variant="caption" color="text.secondary">
          {text}
        </Typography>
      )}
    </Box>
  );
};
