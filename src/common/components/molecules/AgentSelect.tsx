import type { FC, ReactElement } from "react";
import { MenuItem, TextField } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";

export interface AgentOption {
  id: string;
  label: string;
  /** False when the program was not found; the option is shown but cannot be chosen. */
  installed: boolean;
}

export interface AgentSelectProps {
  agents: AgentOption[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  /** Appended to the label of an option that is not installed; default from the `agent.not_found` key, then " (not found on PATH)". */
  notFoundSuffix?: string;
  fullWidth?: boolean;
}

/** A menu of coding agents. Agents that are not installed are listed but disabled, with the reason in text. */
export const AgentSelect: FC<AgentSelectProps> = ({ agents, value, onChange, label, notFoundSuffix, fullWidth = true }): ReactElement => {
  const { literal } = useLanguage();
  const suffix = notFoundSuffix ?? literal["agent.not_found"] ?? " (not found on PATH)";
  return (
    <TextField select size="small" fullWidth={fullWidth} label={label} value={value} onChange={(event) => onChange(event.target.value)}>
      {agents.map((agent) => (
        <MenuItem key={agent.id} value={agent.id} disabled={!agent.installed}>
          {agent.label}
          {agent.installed ? "" : suffix}
        </MenuItem>
      ))}
    </TextField>
  );
};
