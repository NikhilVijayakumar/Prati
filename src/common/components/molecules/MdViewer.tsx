import type { FC, ReactElement } from "react";
import { Box, Divider, Typography } from "@mui/material";
import type { Components } from "react-markdown";
import { spacing } from "../../../theme/tokens/spacing";
import { MarkdownBody } from "./MarkdownBody";

interface MdViewerProps {
  fileName: string;
  fileContent?: string;
  /** Replace how markdown elements render (for example `img`). */
  components?: Components;
  /** `text` shows links as plain text so a click never navigates the host window. Default: normal links. */
  linkMode?: "default" | "text";
}

export const MdViewer: FC<MdViewerProps> = ({ fileName, fileContent, components, linkMode }): ReactElement => (
  <Box
    sx={{
      height: "100%",
      display: "flex",
      flexDirection: "column",
      p: spacing.xl,
      backgroundColor: "background.paper",
      color: "text.primary",
      overflowY: "auto",
    }}
  >
    <Typography variant="h3" sx={{ mb: spacing.sm, fontWeight: 600 }}>
      {fileName}
    </Typography>
    <Divider sx={{ mb: spacing.md }} />
    <MarkdownBody content={fileContent} components={components} linkMode={linkMode} />
  </Box>
);
