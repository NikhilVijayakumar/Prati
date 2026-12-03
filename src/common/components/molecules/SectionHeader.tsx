import type { FC, ReactElement } from "react";
import { Box, Chip, Typography, type ChipProps } from "@mui/material";
import { layout, spacing } from "../../../theme/tokens/spacing";

export interface SectionHeaderProps {
  /** Small uppercase label above the title. */
  overline?: string;
  title: string;
  /** Heading level of the title (the visual size follows `titleVariant`). Default `h2`. */
  titleComponent?: "h1" | "h2" | "h3" | "h4";
  titleVariant?: "h1" | "h2" | "h3" | "h4";
  /** A short status chip beside the title, for example "Coming soon". */
  chip?: string;
  chipColor?: ChipProps["color"];
  /** Supporting paragraph under the title (kept to a readable width). */
  lede?: string;
  align?: "center" | "start";
}

/** The overline, title, optional status chip and lede that open a page section. */
export const SectionHeader: FC<SectionHeaderProps> = ({
  overline,
  title,
  titleComponent = "h2",
  titleVariant = "h2",
  chip,
  chipColor = "default",
  lede,
  align = "center",
}): ReactElement => (
  <Box sx={{ textAlign: align, mb: spacing.xl }}>
    {overline && (
      <Typography variant="overline" color="text.secondary" component="p" sx={{ m: 0, mb: spacing.xs }}>
        {overline}
      </Typography>
    )}
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: align === "center" ? "center" : "flex-start",
        gap: spacing.md,
        flexWrap: "wrap",
      }}
    >
      <Typography variant={titleVariant} component={titleComponent} color="text.primary" sx={{ m: 0 }}>
        {title}
      </Typography>
      {chip && <Chip label={chip} color={chipColor} variant="outlined" size="small" />}
    </Box>
    {lede && (
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ mt: spacing.md, maxWidth: layout.measure, mx: align === "center" ? "auto" : 0 }}
      >
        {lede}
      </Typography>
    )}
  </Box>
);
