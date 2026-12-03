import type { FC, ReactElement } from "react";
import { Box, Typography } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import { spacing } from "../../../theme/tokens/spacing";

export interface BootAnimatedHeaderProps {
  title: string;
  subtitle?: string;
  /** Reveal the title letter by letter. Ignored (static) when the user asks for reduced motion. */
  animated?: boolean;
  /** Heading level of the title. Default `h1`. */
  titleComponent?: "h1" | "h2" | "h3";
}

/** The title block of a start-up screen. The animation runs once on mount; nothing loops. */
export const BootAnimatedHeader: FC<BootAnimatedHeaderProps> = ({
  title,
  subtitle,
  animated = true,
  titleComponent = "h1",
}): ReactElement => {
  const reduceMotion = useReducedMotion();
  const letters = animated && !reduceMotion && title ? title.split("") : [];

  return (
    <Box sx={{ mb: subtitle ? spacing.md : spacing.xl, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {letters.length === 0 ? (
        <Typography variant="h3" component={titleComponent} sx={{ textAlign: "center", color: "text.primary" }}>
          {title}
        </Typography>
      ) : (
        <Typography variant="h3" component={titleComponent} aria-label={title} sx={{ m: 0 }}>
          <motion.span
            aria-hidden="true"
            initial="hidden"
            animate="visible"
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } } }}
            style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}
          >
            {letters.map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                variants={{ hidden: { opacity: 0, y: -6 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 12 } } }}
                style={{ display: "inline-block" }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.span>
        </Typography>
      )}
      {subtitle && (
        <Typography variant="subtitle1" color="text.secondary" sx={{ mt: spacing.md, textAlign: "center" }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};
