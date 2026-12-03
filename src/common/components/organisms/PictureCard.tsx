import { useState, type FC, type ReactElement, type ReactNode } from "react";
import { Box, Dialog, DialogContent, IconButton, Stack, Tooltip } from "@mui/material";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DownloadIcon from "@mui/icons-material/Download";
import { useLanguage } from "../../localization/LanguageContext";
import { LockedChip } from "../atoms/LockedChip";
import { StatusMessage } from "../atoms/StatusMessage";
import { ImageThumb } from "../molecules/ImageThumb";
import { LockToggle } from "../molecules/LockToggle";

export interface PictureCardLabels {
  zoom?: string;
  copy?: string;
  download?: string;
  copied?: string;
  copyFailed?: string;
  downloadFailed?: string;
}

export interface PictureCardProps {
  /** Picture URL or data URL; undefined shows a placeholder and disables the actions. */
  src?: string;
  alt: string;
  height?: number;
  /** File name for Download (without extension is fine); defaults to the alt text. */
  fileName?: string;
  locked?: boolean;
  /** Show the lock toggle only when a handler is given. */
  onToggleLock?: () => void;
  busy?: boolean;
  /** Extra badges beside the actions (a score, a state). */
  badges?: ReactNode;
  /** Extra action buttons after the built-in ones. */
  actions?: ReactNode;
  labels?: PictureCardLabels;
}

/** A picture as PNG data (the clipboard accepts PNG), converting through a canvas when the source is another format. */
async function pngBlob(src: string): Promise<Blob> {
  const blob = await (await fetch(src)).blob();
  if (blob.type === "image/png") return blob;
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("image"));
    img.src = src;
  });
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  canvas.getContext("2d")?.drawImage(img, 0, 0);
  return new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("png"))), "image/png"));
}

/**
 * One picture control for lists of pictures: the picture, a locked marker, view large, copy image, download and (when a handler
 * is given) a lock toggle. The meaning of locking, scoring or rejecting belongs to the caller, who can add badges and actions.
 */
export const PictureCard: FC<PictureCardProps> = ({ src, alt, height = 170, fileName, locked = false, onToggleLock, busy = false, badges, actions, labels }): ReactElement => {
  const { literal } = useLanguage();
  const [large, setLarge] = useState(false);
  const [note, setNote] = useState<{ text: string; failed: boolean } | null>(null);
  const name = `${(fileName ?? alt).replace(/[^A-Za-z0-9._-]+/g, "_")}.png`;
  const zoomLabel = labels?.zoom ?? literal["picture.zoom"] ?? "View large";
  const copyLabel = labels?.copy ?? literal["picture.copy"] ?? "Copy image";
  const downloadLabel = labels?.download ?? literal["picture.download"] ?? "Download image";

  const announce = (text: string, failed: boolean): void => {
    setNote({ text, failed });
    setTimeout(() => setNote(null), 2000);
  };
  const copy = async (): Promise<void> => {
    try {
      if (!src || typeof ClipboardItem === "undefined") throw new Error("unsupported");
      await navigator.clipboard.write([new ClipboardItem({ "image/png": await pngBlob(src) })]);
      announce(labels?.copied ?? literal["state.copied"] ?? "Copied", false);
    } catch {
      announce(labels?.copyFailed ?? literal["state.copy_failed"] ?? "Copy failed", true);
    }
  };
  const download = async (): Promise<void> => {
    if (!src) return;
    try {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(await pngBlob(src));
      link.download = name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    } catch {
      announce(labels?.downloadFailed ?? literal["picture.download_failed"] ?? "Download failed", true);
    }
  };
  const action = (label: string, onClick: () => void, icon: ReactNode): ReactElement => (
    <Tooltip title={label}>
      <span>
        <IconButton size="small" aria-label={label} disabled={!src} onClick={onClick}>
          {icon}
        </IconButton>
      </span>
    </Tooltip>
  );

  return (
    <Stack spacing={0.25} alignItems="flex-start">
      <ImageThumb src={src} alt={alt} height={height} selected={locked} />
      <Stack direction="row" alignItems="center" spacing={0.25} flexWrap="wrap" useFlexGap>
        {locked && <LockedChip />}
        {badges}
        {action(zoomLabel, () => setLarge(true), <ZoomInIcon fontSize="small" />)}
        {action(copyLabel, () => void copy(), <ContentCopyIcon fontSize="small" />)}
        {action(downloadLabel, () => void download(), <DownloadIcon fontSize="small" />)}
        {onToggleLock && <LockToggle locked={locked} onToggle={onToggleLock} disabled={busy} />}
        {actions}
      </Stack>
      <StatusMessage message={note?.text} severity={note?.failed ? "error" : "success"} />
      <Dialog open={large} onClose={() => setLarge(false)} maxWidth="lg" slotProps={{ paper: { "aria-label": alt } }}>
        <DialogContent sx={{ p: 1 }}>
          {src && <Box component="img" src={src} alt={alt} sx={{ display: "block", maxWidth: "100%", maxHeight: "85vh", mx: "auto" }} />}
        </DialogContent>
      </Dialog>
    </Stack>
  );
};
