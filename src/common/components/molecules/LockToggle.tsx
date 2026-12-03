import type { FC, ReactElement } from "react";
import { IconButton, Tooltip } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import { useLanguage } from "../../localization/LanguageContext";

export interface LockToggleProps {
  locked: boolean;
  onToggle: () => void;
  disabled?: boolean;
  size?: "small" | "medium";
  /** Accessible names: what pressing does ("Lock" when unlocked, "Unlock" when locked). Default: language keys `lock.lock` and `lock.unlock`, then English. */
  lockLabel?: string;
  unlockLabel?: string;
}

/** An icon button that locks or unlocks. Its name states the action, and `aria-pressed` states the current state. */
export const LockToggle: FC<LockToggleProps> = ({ locked, onToggle, disabled = false, size = "small", lockLabel, unlockLabel }): ReactElement => {
  const { literal } = useLanguage();
  const label = locked ? (unlockLabel ?? literal["lock.unlock"] ?? "Unlock") : (lockLabel ?? literal["lock.lock"] ?? "Lock");
  return (
    <Tooltip title={label}>
      <span>
        <IconButton size={size} aria-label={label} aria-pressed={locked} disabled={disabled} onClick={onToggle}>
          {locked ? <LockIcon fontSize="inherit" color="success" /> : <LockOpenIcon fontSize="inherit" />}
        </IconButton>
      </span>
    </Tooltip>
  );
};
