import { useId, useState, type FC, type ReactElement, type ReactNode } from "react";
import { Alert, Box, Chip, Stack, Tab, Tabs } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";

export interface TabPart {
  id: string;
  label: string;
  /** The content. A part without content is laid out but not built yet: it shows an "upcoming" chip and a notice. */
  content?: ReactNode;
  /** Notice shown for a part that is not built yet. */
  upcomingText?: string;
}

export interface PartTabsProps {
  parts: TabPart[];
  /** Accessible name of the tab list. */
  ariaLabel: string;
  /** Controlled selection; omit both `value` and `onChange` for an uncontrolled one. */
  value?: string;
  onChange?: (id: string) => void;
  /** Text of the "upcoming" chip; defaults to the `tabs.upcoming` language key, then "Soon". */
  upcomingLabel?: string;
}

/** Tabs for the parts of one view. A single built part needs no tab bar and renders alone. */
export const PartTabs: FC<PartTabsProps> = ({ parts, ariaLabel, value, onChange, upcomingLabel }): ReactElement => {
  const { literal } = useLanguage();
  const base = useId();
  const [own, setOwn] = useState(parts[0]?.id ?? "");
  const selectedId = value ?? own;
  const part = parts.find((p) => p.id === selectedId) ?? parts[0];
  if (!part) return <></>;
  if (parts.length === 1 && part.content !== undefined) return <>{part.content}</>;

  const choose = (id: string): void => {
    if (value === undefined) setOwn(id);
    onChange?.(id);
  };
  const upcoming = upcomingLabel ?? literal["tabs.upcoming"] ?? "Soon";

  return (
    <Stack spacing={2}>
      <Tabs value={part.id} onChange={(_event, next: string) => choose(next)} variant="scrollable" aria-label={ariaLabel}>
        {parts.map((p) => (
          <Tab
            key={p.id}
            value={p.id}
            id={`${base}-tab-${p.id}`}
            aria-controls={`${base}-panel`}
            sx={{ minHeight: 44 }}
            label={
              p.content === undefined ? (
                <Stack direction="row" spacing={1} alignItems="center">
                  <span>{p.label}</span>
                  <Chip size="small" variant="outlined" label={upcoming} />
                </Stack>
              ) : (
                p.label
              )
            }
          />
        ))}
      </Tabs>
      <Box role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${part.id}`}>
        {part.content ?? (part.upcomingText ? <Alert severity="info">{part.upcomingText}</Alert> : null)}
      </Box>
    </Stack>
  );
};
