import type { FC, ReactElement } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import SkipNextIcon from "@mui/icons-material/SkipNext";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";

export type BootStageStatus = "pending" | "loading" | "success" | "error" | "skipped";

export interface BootStageCardProps {
  title: string;
  status: BootStageStatus;
  /** Extra line: shown while loading, after success, and after a skip. */
  detailMessage?: string;
  /** Shown in a bordered box when the stage failed. */
  errorMessage?: string;
  isLast?: boolean;
  showConnector?: boolean;
  /** Text for the status, read by assistive technology (the icon alone is not enough). */
  statusLabels?: Partial<Record<BootStageStatus, string>>;
}

const fallback: Record<BootStageStatus, string> = {
  pending: "Waiting",
  loading: "In progress",
  success: "Done",
  error: "Failed",
  skipped: "Skipped",
};

const visuallyHidden = {
  position: "absolute",
  width: 1,
  height: 1,
  p: 0,
  m: -1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
} as const;

/** One step of a start-up sequence: a status icon, a connector to the next step, the title and its messages. */
export const BootStageCard: FC<BootStageCardProps> = ({
  title,
  status,
  detailMessage,
  errorMessage,
  isLast = false,
  showConnector = true,
  statusLabels,
}): ReactElement => {
  const { literal } = useLanguage();
  const reduceMotion = useReducedMotion();
  const statusText = statusLabels?.[status] ?? literal[`boot.status.${status}`] ?? fallback[status];
  const isActive = status === "loading";
  const isFuture = status === "pending";

  const icon = {
    loading: <CircularProgress size={24} thickness={4} aria-hidden="true" sx={{ color: "primary.main" }} />,
    success: <CheckCircleIcon aria-hidden="true" sx={{ color: "success.main" }} />,
    skipped: <SkipNextIcon aria-hidden="true" sx={{ color: "warning.main" }} />,
    error: <ErrorOutlineIcon aria-hidden="true" sx={{ color: "error.main" }} />,
    pending: <RadioButtonUncheckedIcon aria-hidden="true" sx={{ color: "text.disabled" }} />,
  }[status];

  return (
    <motion.div
      role="listitem"
      data-status={status}
      initial={reduceMotion ? false : { opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      style={{ display: "flex", position: "relative", width: "100%" }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mr: spacing.lg }}>
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            bgcolor: "background.paper",
            borderRadius: "50%",
            transform: isActive ? "scale(1.1)" : "none",
            transition: "transform 0.2s ease-in-out",
          }}
        >
          {icon}
        </Box>
        {!isLast && showConnector && (
          <Box
            aria-hidden="true"
            sx={{
              flexGrow: 1,
              width: "2px",
              minHeight: "40px",
              my: spacing.xs,
              bgcolor: status === "success" || status === "skipped" ? "success.main" : "divider",
              opacity: isFuture ? 0.3 : 1,
            }}
          />
        )}
      </Box>

      <Box sx={{ pb: isLast ? 0 : spacing.xl, pt: spacing.internal, flexGrow: 1, opacity: isFuture ? 0.6 : 1 }}>
        <Typography variant="body1" sx={{ fontWeight: isActive || status === "error" ? 600 : 400, color: "text.primary" }}>
          {title}
          <Box component="span" sx={visuallyHidden}>{`: ${statusText}`}</Box>
        </Typography>

        {detailMessage && status !== "error" && status !== "pending" && (
          <Typography
            variant="body2"
            sx={{
              mt: spacing.internal,
              color: status === "skipped" ? "warning.main" : "text.secondary",
              fontStyle: isActive ? "italic" : "normal",
            }}
          >
            {detailMessage}
          </Typography>
        )}

        {status === "error" && errorMessage && (
          <Box
            sx={{
              mt: spacing.md,
              p: spacing.md,
              borderRadius: "8px",
              bgcolor: "background.paper",
              border: "1px solid",
              borderColor: "error.main",
            }}
          >
            <Typography variant="body2" color="text.primary" sx={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
              {errorMessage}
            </Typography>
          </Box>
        )}
      </Box>
    </motion.div>
  );
};
