import React from "react";
import {
  Box,
  Button,
  Chip,
  FormControl,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import { spacing } from "../../../theme/tokens/spacing";

export interface HistoryEntry {
  version: number;
  createdAt: string;
  /** Where the version came from (for example "agent", "owner"). */
  origin?: string;
  /** A short note about the version. */
  note?: string;
  /** This version is locked (confirmed). */
  locked?: boolean;
}

export interface VersionHistorySelectorProps {
  entries: HistoryEntry[];
  selectedVersion: number;
  latestVersion: number;
  onVersionChange: (version: number) => void;
  versionPrefix?: string;
  versionLabel?: string;
  versionsLabel?: string;
  latestLabel?: string;
  availableLabel?: string;
  locale?: string;
  /** Text marking a locked version (needed to show lock marks). */
  lockedLabel?: string;
  /** Restore an older version as the newest. The Restore button shows only for an older selection and when this is given. */
  onRestore?: (version: number) => void;
  restoreLabel?: string;
  /** Disables Restore (for example while saving) and blocks it when the latest version is locked. */
  busy?: boolean;
  /** Show the selector even with a single version (default: hidden unless there are at least two). */
  alwaysShow?: boolean;
  /** Accessible name of the version list (defaults to `versionLabel`). */
  ariaLabel?: string;
}

export const VersionHistorySelector: React.FC<VersionHistorySelectorProps> = ({
  entries,
  selectedVersion,
  latestVersion,
  onVersionChange,
  versionPrefix = "v",
  versionLabel,
  versionsLabel,
  latestLabel,
  availableLabel,
  locale,
  lockedLabel,
  onRestore,
  restoreLabel,
  busy = false,
  alwaysShow = false,
  ariaLabel,
}): React.ReactElement | null => {
  if (!entries || entries.length === 0 || (entries.length <= 1 && !alwaysShow)) {
    return null;
  }

  const sortedEntries = [...entries].sort((a, b) => b.version - a.version);

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString(locale, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: spacing.md,
        p: spacing.sm,
        borderBottom: 1,
        borderColor: "divider",
        backgroundColor: "background.paper",
      }}
    >
      {versionLabel && (
        <Typography variant="body2" fontWeight="medium">
          {versionLabel}
        </Typography>
      )}
      <FormControl size="small" sx={{ minWidth: 200 }}>
        <Select
          value={selectedVersion}
          onChange={(e) => onVersionChange(Number(e.target.value))}
          sx={{ fontSize: "0.875rem" }}
          SelectDisplayProps={{ "aria-label": ariaLabel ?? versionLabel }}
        >
          {sortedEntries.map((entry) => (
            <MenuItem key={entry.version} value={entry.version}>
              <Box>
                <Typography variant="body2">
                  {versionPrefix}
                  {entry.version}
                  {entry.version === latestVersion && (
                    <Typography
                      component="span"
                      variant="caption"
                      sx={{ ml: 1, color: "success.main", fontWeight: "bold" }}
                    >
                      ({latestLabel})
                    </Typography>
                  )}
                  {entry.locked && lockedLabel && (
                    <Typography component="span" variant="caption" sx={{ ml: 1, fontWeight: "bold" }}>
                      ({lockedLabel})
                    </Typography>
                  )}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {[entry.origin, entry.note].filter(Boolean).join(": ")}
                  {entry.origin || entry.note ? " · " : ""}
                  {formatDate(entry.createdAt)}
                </Typography>
              </Box>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <Typography variant="caption" color="text.secondary">
        {sortedEntries.length}{versionsLabel ? ` ${versionsLabel}` : ''}{availableLabel ? ` ${availableLabel}` : ''}
      </Typography>
      {entries.find((e) => e.version === selectedVersion)?.locked && lockedLabel && (
        <Chip size="small" color="success" label={lockedLabel} />
      )}
      {onRestore && selectedVersion !== latestVersion && (
        <Button
          size="small"
          disabled={busy || Boolean(entries.find((e) => e.version === latestVersion)?.locked)}
          onClick={() => onRestore(selectedVersion)}
        >
          {restoreLabel ?? "Restore"}
        </Button>
      )}
    </Box>
  );
};
