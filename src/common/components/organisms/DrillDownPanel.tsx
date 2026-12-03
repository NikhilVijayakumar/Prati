import type { FC, ReactElement, ReactNode } from "react";
import { Button, Chip, Paper, Stack, Typography } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";

export interface DrillDownPanelProps {
  /** What was opened ("Repositories failing the docs rule"); also the region's accessible name. */
  title: string;
  /** How many items the panel lists. */
  count?: number;
  onClose: () => void;
  closeLabel?: string;
  /** The details, usually a table. */
  children: ReactNode;
}

/** A titled region that opens under a number or a bar to show what is behind it, with an item count and a Close button. */
export const DrillDownPanel: FC<DrillDownPanelProps> = ({ title, count, onClose, closeLabel, children }): ReactElement => {
  const { literal } = useLanguage();
  return (
    <Paper variant="outlined" role="region" aria-label={title} sx={{ p: spacing.md }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: spacing.xs }}>
        <Typography variant="h6" component="h3" sx={{ textTransform: "none", letterSpacing: 0 }}>
          {title}{" "}
          {count !== undefined && <Chip size="small" label={count} />}
        </Typography>
        <Button onClick={onClose}>{closeLabel ?? literal["action.close"] ?? "Close"}</Button>
      </Stack>
      {children}
    </Paper>
  );
};
