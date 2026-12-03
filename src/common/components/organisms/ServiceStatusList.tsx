import type { FC, ReactElement } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { ConnectionBadge, type ConnectionState } from "../molecules/ConnectionBadge";

export interface ServiceStatus {
  id: string;
  label: string;
  state: ConnectionState;
  /** Extra text such as a version or the reason it failed. */
  detail?: string;
  /** A check is running for this service (its Check button is disabled). */
  checking?: boolean;
}

export interface ServiceStatusListProps {
  services: ServiceStatus[];
  /** Run a check for one service. Omit for no Check buttons. */
  onCheck?: (id: string) => void;
  ariaLabel?: string;
  /** Name of a Check button; `{name}` is replaced. */
  checkLabel?: string;
}

/** One row per service the app depends on: its name, a connection state in words, detail text and a Check button. */
export const ServiceStatusList: FC<ServiceStatusListProps> = ({ services, onCheck, ariaLabel, checkLabel }): ReactElement => {
  const { literal } = useLanguage();
  return (
    <Box component="ul" aria-label={ariaLabel} sx={{ listStyle: "none", m: 0, p: 0 }}>
      {services.map((service) => (
        <Box component="li" key={service.id} sx={{ display: "flex", alignItems: "center", gap: spacing.md, py: spacing.xs, flexWrap: "wrap" }}>
          <Typography variant="body2Bold" component="span" sx={{ minWidth: 140 }}>{service.label}</Typography>
          <ConnectionBadge state={service.state} showLabel />
          {service.detail && (
            <Typography variant="caption" color="text.secondary" sx={{ flexGrow: 1 }}>
              {service.detail}
            </Typography>
          )}
          {onCheck && (
            <Stack direction="row" sx={{ ml: "auto" }}>
              <Button size="small" disabled={service.checking} onClick={() => onCheck(service.id)}>
                {(checkLabel ?? literal["service.check"] ?? "Check {name}").replace("{name}", service.label)}
              </Button>
            </Stack>
          )}
        </Box>
      ))}
    </Box>
  );
};
