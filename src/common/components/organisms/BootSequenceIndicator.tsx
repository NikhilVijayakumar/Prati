import type { FC, ReactElement } from "react";
import { Box, Button } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { BootStageCard, type BootStageCardProps, type BootStageStatus } from "../molecules/BootStageCard";

export interface BootSequenceStage {
  id: string;
  title: string;
  status: BootStageStatus;
  detailMessage?: string;
  errorMessage?: string;
}

export interface BootSequenceIndicatorProps {
  stages: BootSequenceStage[];
  /** Show the Retry button when `canRetry` is true. */
  onRetry?: () => void;
  canRetry?: boolean;
  retryLabel?: string;
  /** Accessible name of the list. */
  label?: string;
  statusLabels?: BootStageCardProps["statusLabels"];
}

/** The steps of a start-up sequence in a card, with an optional Retry. Stage changes are announced politely. */
export const BootSequenceIndicator: FC<BootSequenceIndicatorProps> = ({
  stages,
  onRetry,
  canRetry = false,
  retryLabel,
  label,
  statusLabels,
}): ReactElement => {
  const { literal } = useLanguage();
  const busy = stages.some((stage) => stage.status === "loading");
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 480,
        p: spacing.lg,
        borderRadius: "16px",
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Box
        role="list"
        aria-label={label ?? literal["boot.label"] ?? "Start-up progress"}
        aria-live="polite"
        aria-busy={busy}
        sx={{ display: "flex", flexDirection: "column", mb: stages.length > 0 ? spacing.lg : 0 }}
      >
        {stages.map((stage, index) => (
          <BootStageCard
            key={stage.id}
            title={stage.title}
            status={stage.status}
            detailMessage={stage.detailMessage}
            errorMessage={stage.errorMessage}
            isLast={index === stages.length - 1}
            showConnector={index < stages.length - 1}
            statusLabels={statusLabels}
          />
        ))}
      </Box>
      {canRetry && onRetry && (
        <Button variant="outlined" size="small" fullWidth startIcon={<RefreshIcon />} onClick={onRetry}>
          {retryLabel ?? literal["action.retry"] ?? "Retry"}
        </Button>
      )}
    </Box>
  );
};
