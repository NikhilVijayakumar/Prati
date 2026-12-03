import { useEffect, useRef, type FC, type ReactElement, type ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import { spacing } from "../../../theme/tokens/spacing";

export interface SplashLetter {
  letter: string;
  /** Word shown under the letter (for an acronym). */
  caption?: string;
}

export interface SplashScreenProps {
  /** The brand name; used as text when no `logo` is given and as the accessible name. */
  brand: string;
  tagline?: string;
  /** A logo element (for example an SVG) shown instead of the brand text. */
  logo?: ReactNode;
  /** Reveal an acronym letter by letter with captions. */
  letters?: SplashLetter[];
  /** Called once after the reveal. */
  onDone: () => void;
  /** Length of the reveal in ms (default 1200). Under reduced motion the screen shows at once and waits 200 ms. */
  durationMs?: number;
}

/** A full-screen brand reveal that calls `onDone` once. The reveal runs once; nothing loops, and reduced motion removes it. */
export const SplashScreen: FC<SplashScreenProps> = ({ brand, tagline, logo, letters, onDone, durationMs = 1200 }): ReactElement => {
  const reduceMotion = useReducedMotion();
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const timer = setTimeout(() => done.current(), reduceMotion ? 200 : durationMs);
    return () => clearTimeout(timer);
  }, [reduceMotion, durationMs]);

  const step = letters && letters.length > 0 ? Math.min(0.15, (durationMs / 1000 - 0.4) / letters.length) : 0;

  return (
    <Box
      role="status"
      aria-label={tagline ? `${brand}. ${tagline}` : brand}
      sx={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", p: spacing.lg }}
    >
      <Box>
        {letters && letters.length > 0 ? (
          <Box sx={{ display: "flex", gap: spacing.lg, justifyContent: "center", flexWrap: "wrap" }} aria-hidden="true">
            {letters.map((item, index) => (
              <motion.div
                key={`${item.letter}-${index}`}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * step }}
              >
                <Typography variant="h1" component="span" color="primary.main" sx={{ display: "block" }}>
                  {item.letter}
                </Typography>
                {item.caption && (
                  <Typography variant="caption" color="text.secondary">
                    {item.caption}
                  </Typography>
                )}
              </motion.div>
            ))}
          </Box>
        ) : logo ? (
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Box sx={{ width: "min(360px, 72vw)", mx: "auto", color: "primary.main" }} aria-hidden="true">
              {logo}
            </Box>
          </motion.div>
        ) : (
          <Typography variant="h1" color="text.primary" aria-hidden="true">
            {brand}
          </Typography>
        )}
        {tagline && (
          <Typography color="text.secondary" sx={{ mt: spacing.lg }} aria-hidden="true">
            {tagline}
          </Typography>
        )}
      </Box>
    </Box>
  );
};
