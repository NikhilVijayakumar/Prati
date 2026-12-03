import { useState, type FC, type ReactElement } from "react";
import { Box, Button, Dialog, Stack } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { ImageThumb } from "../molecules/ImageThumb";
import { Slideshow, type SlideshowItem, type SlideshowLabels } from "./Slideshow";

export interface ImageGalleryProps {
  items: SlideshowItem[];
  /** Accessible name of the slideshow dialog. */
  dialogLabel?: string;
  closeLabel?: string;
  labels?: SlideshowLabels;
  /** Thumbnail height in px. */
  thumbHeight?: number;
}

/** A grid of thumbnails; choosing one opens a dialog with the slideshow at that picture. Resolving picture sources is the caller's job. */
export const ImageGallery: FC<ImageGalleryProps> = ({ items, dialogLabel, closeLabel, labels, thumbHeight = 160 }): ReactElement => {
  const { literal } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: spacing.md }}>
        {items.map((item, index) => (
          <ImageThumb key={item.id} src={item.src} alt={item.caption} height={thumbHeight} onClick={() => setOpen(index)} />
        ))}
      </Box>
      <Dialog open={open !== null} onClose={() => setOpen(null)} maxWidth="lg" fullWidth slotProps={{ paper: { "aria-label": dialogLabel ?? literal["gallery.label"] ?? "Pictures" } }}>
        <Stack spacing={1} sx={{ p: spacing.md }} alignItems="center">
          {open !== null && <Slideshow items={items} index={open} onIndexChange={setOpen} autoFocus labels={labels} />}
          <Button onClick={() => setOpen(null)}>{closeLabel ?? literal["action.close"] ?? "Close"}</Button>
        </Stack>
      </Dialog>
    </>
  );
};
