import type { FC, ReactElement } from "react";
import { Box, Button, MenuItem, Stack, TextField, Tooltip, Typography } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { StatusMessage } from "../atoms/StatusMessage";
import type { AgentOption } from "../molecules/AgentSelect";

export interface LauncherScope {
  id: string;
  label: string;
}

export interface AgentLauncherProps {
  agents: AgentOption[];
  /** Start the chosen agent. */
  onStart: (agentId: string) => void;
  busy?: boolean;
  /** A failure from the last start, announced as an alert. */
  error?: string;
  /** Heading above the buttons. */
  title?: string;
  /** When there is more than one scope (for example several project folders) one must be chosen before starting. */
  scopes?: LauncherScope[];
  scopeId?: string;
  onScopeChange?: (id: string) => void;
  scopeLabel?: string;
  /** Shown instead of starting when a scope is required but none is chosen. */
  scopeRequiredMessage?: string;
}

/** A row of buttons, one per coding agent, to open a terminal session. An agent that is not installed is disabled and says why. */
export const AgentLauncher: FC<AgentLauncherProps> = ({
  agents,
  onStart,
  busy = false,
  error,
  title,
  scopes,
  scopeId = "",
  onScopeChange,
  scopeLabel,
  scopeRequiredMessage,
}): ReactElement => {
  const { literal } = useLanguage();
  const needsScope = (scopes?.length ?? 0) > 1;
  const blocked = needsScope && scopeId === "";
  const message = blocked ? undefined : error;
  return (
    <Box>
      <Typography variant="subtitle2" color="text.secondary" sx={{ mb: spacing.xs }}>
        {title ?? literal["agent.open_in"] ?? "Open in a coding agent"}
      </Typography>
      <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
        {needsScope && (
          <TextField
            select
            size="small"
            label={scopeLabel ?? literal["agent.scope"] ?? "Folder"}
            value={scopeId}
            onChange={(event) => onScopeChange?.(event.target.value)}
            sx={{ minWidth: 220 }}
          >
            {scopes!.map((scope) => (
              <MenuItem key={scope.id} value={scope.id}>
                {scope.label}
              </MenuItem>
            ))}
          </TextField>
        )}
        {agents.map((agent) => {
          const hint = agent.installed
            ? (literal["agent.start"] ?? "Start {name}").replace("{name}", agent.label)
            : (literal["agent.not_found_named"] ?? "{name} was not found on PATH").replace("{name}", agent.label);
          return (
            <Tooltip key={agent.id} title={hint}>
              <span>
                <Button variant="outlined" size="small" disabled={!agent.installed || busy} onClick={() => onStart(agent.id)}>
                  {agent.label}
                </Button>
              </span>
            </Tooltip>
          );
        })}
      </Stack>
      <StatusMessage message={blocked ? (scopeRequiredMessage ?? literal["agent.scope_required"] ?? "Choose which folder to work in.") : message} severity={blocked ? "warning" : message ? "error" : "info"} />
    </Box>
  );
};
