import { lazy, Suspense, type FC, type ReactElement } from "react";
import { Alert, Box, Typography } from "@mui/material";
import type { Components } from "react-markdown";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { fonts } from "../../../theme/tokens/typography";
import { ErrorBoundary } from "../organisms/ErrorBoundary";

const Markdown = lazy(() => import("react-markdown").then((module) => ({ default: module.default })));

export interface MarkdownBodyProps {
  /** Markdown source. Empty or blank content shows the "no content" message. */
  content?: string;
  /** Replace how elements render (for example `img` to resolve pictures from a private store). */
  components?: Components;
  /**
   * `text` shows links as plain text, so a click can never navigate the host window (for example an Electron window).
   * `default` renders normal links.
   */
  linkMode?: "default" | "text";
}

const textLink: Components["a"] = ({ children }) => (
  <Typography component="span" variant="caption" color="text.secondary">
    {children}
  </Typography>
);

/** Styled, safely rendered markdown: loading and failure fallbacks, theme colors, optional link neutralizing. */
export const MarkdownBody: FC<MarkdownBodyProps> = ({ content, components, linkMode = "default" }): ReactElement => {
  const { literal } = useLanguage();
  const empty = !content || content.trim().length === 0;
  const text = empty ? `_${literal["viewer.empty_markdown"] ?? ""}_` : content;
  const merged: Components = { ...(linkMode === "text" ? { a: textLink } : {}), ...components };

  const fallback = (
    <Box>
      <Alert severity="warning" sx={{ mb: spacing.sm }}>
        {literal["viewer.markdown_render_error"]}
      </Alert>
      <Box
        component="pre"
        sx={{
          p: spacing.md,
          color: "text.primary",
          backgroundColor: "action.hover",
          borderRadius: 1,
          overflowX: "auto",
          fontFamily: fonts.mono,
          fontSize: "0.875rem",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        {content}
      </Box>
    </Box>
  );

  return (
    <Box
      sx={{
        "& h1, & h2, & h3": { color: "primary.main", mt: spacing.md, mb: spacing.xs },
        "& p": { mb: spacing.sm, lineHeight: 1.6 },
        "& ul, & ol": { pl: spacing.lg, mb: spacing.sm },
        "& table": { borderCollapse: "collapse" },
        "& td, & th": { border: 1, borderColor: "divider", px: 1, py: 0.5, textAlign: "left" },
        "& img": { maxWidth: "100%" },
        "& blockquote": {
          borderLeft: `4px solid`,
          borderColor: "primary.main",
          pl: spacing.md,
          py: spacing.internal,
          my: spacing.md,
          backgroundColor: "action.hover",
          fontStyle: "italic",
        },
        "& hr": { my: spacing.lg, opacity: 0.1 },
      }}
    >
      <ErrorBoundary fallback={fallback}>
        <Suspense fallback={<Box sx={{ p: spacing.md, color: "text.secondary" }}>{literal["msg.loading"]}</Box>}>
          <Markdown components={merged}>{text}</Markdown>
        </Suspense>
      </ErrorBoundary>
    </Box>
  );
};
