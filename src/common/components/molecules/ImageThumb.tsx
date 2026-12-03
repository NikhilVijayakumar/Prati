import type { FC, ReactElement } from "react";
import { Box, ButtonBase } from "@mui/material";
import { radius } from "../../../theme/tokens/spacing";

export interface ImageThumbProps {
  /** Picture URL or data URL. Empty or undefined shows a placeholder while it loads. */
  src?: string;
  alt: string;
  height?: number;
  selected?: boolean;
  /** Makes the thumbnail a button. */
  onClick?: () => void;
}

/** A small picture, optionally a button (to pick or open it). A missing picture shows a placeholder with the same name. */
export const ImageThumb: FC<ImageThumbProps> = ({ src, alt, height = 150, selected, onClick }): ReactElement => {
  const body = src ? (
    <Box component="img" src={src} alt={alt} sx={{ display: "block", height, maxWidth: 220, objectFit: "cover", borderRadius: radius.sm }} />
  ) : (
    <Box role="img" aria-label={alt} sx={{ width: Math.round(height * 0.75), height, borderRadius: radius.sm, bgcolor: "action.hover" }} />
  );
  return onClick ? (
    <ButtonBase
      onClick={onClick}
      aria-pressed={selected}
      aria-label={alt}
      sx={{ borderRadius: radius.md, p: 0.5, border: 2, borderColor: selected ? "primary.main" : "transparent" }}
    >
      {body}
    </ButtonBase>
  ) : (
    <Box sx={{ p: 0.5 }}>{body}</Box>
  );
};
