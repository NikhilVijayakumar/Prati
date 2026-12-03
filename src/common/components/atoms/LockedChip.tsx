import type { FC, ReactElement } from "react";
import { Chip } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import { useLanguage } from "../../localization/LanguageContext";

export interface LockedChipProps {
  /** Text of the chip; defaults to the `lock.locked` language key, then "Locked". */
  label?: string;
}

/** A small "Locked" marker. The text carries the meaning; the icon is decorative. */
export const LockedChip: FC<LockedChipProps> = ({ label }): ReactElement => {
  const { literal } = useLanguage();
  return <Chip size="small" color="success" icon={<LockIcon aria-hidden="true" />} label={label ?? literal["lock.locked"] ?? "Locked"} />;
};
