import { useId, useState, type FC, type FormEvent, type ReactElement, type ReactNode } from "react";
import { Box, Button, Chip, Collapse, Paper, Stack, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FilterListIcon from "@mui/icons-material/FilterList";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { StatusMessage } from "../atoms/StatusMessage";

export interface ActiveFilter {
  key: string;
  /** Text of the chip, for example "Workspace: Studio". */
  label: string;
}

export interface FilterBarLabels {
  filters?: string;
  apply?: string;
  save?: string;
  clear?: string;
  /** Name of a chip's remove action; `{filter}` is replaced. */
  remove?: string;
}

export interface FilterBarProps {
  /** The filters in force, one chip each. Removing a chip is reported; applying the change is yours. */
  active: ActiveFilter[];
  onRemove: (key: string) => void;
  /** The filter fields. They are yours to keep in state; the panel only lays them out and submits. */
  children: ReactNode;
  onApply: () => void;
  onClear: () => void;
  /** Save the filters for next time. Omit for no Save button. */
  onSave?: () => void;
  /** Controlled open state; omit `open` and `onOpenChange` for an uncontrolled panel (closed at first). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Text at the right of the bar (for example the time window in force). */
  caption?: ReactNode;
  /** A short note after saving, or a failure message. */
  note?: string;
  noteSeverity?: "info" | "success" | "error";
  labels?: FilterBarLabels;
}

/** A collapsible filter panel: a toggle, a chip per active filter, and Apply, Save and Clear for the fields inside. Closed by default. */
export const FilterBar: FC<FilterBarProps> = ({
  active,
  onRemove,
  children,
  onApply,
  onClear,
  onSave,
  open: openProp,
  onOpenChange,
  caption,
  note,
  noteSeverity = "info",
  labels,
}): ReactElement => {
  const { literal } = useLanguage();
  const panelId = useId();
  const [own, setOwn] = useState(false);
  const open = openProp ?? own;
  const toggle = (): void => {
    if (openProp === undefined) setOwn(!open);
    onOpenChange?.(!open);
  };
  const submit = (event: FormEvent): void => {
    event.preventDefault();
    onApply();
  };
  const removeText = labels?.remove ?? literal["filters.remove"] ?? "Remove filter: {filter}";
  return (
    <Paper variant="outlined" sx={{ p: spacing.sm }}>
      <Stack direction="row" spacing={1} alignItems="center" useFlexGap flexWrap="wrap">
        <Button
          aria-expanded={open}
          aria-controls={panelId}
          startIcon={<FilterListIcon />}
          endIcon={<ExpandMoreIcon sx={{ transform: open ? "rotate(180deg)" : "none" }} />}
          onClick={toggle}
        >
          {labels?.filters ?? literal["filters.title"] ?? "Filters"}
        </Button>
        {active.map((filter) => (
          <Chip
            key={filter.key}
            size="small"
            label={filter.label}
            aria-label={removeText.replace("{filter}", filter.label)}
            onClick={() => onRemove(filter.key)}
            onDelete={() => onRemove(filter.key)}
          />
        ))}
        <Box sx={{ flex: 1 }} />
        {caption && (
          <Typography variant="caption" color="text.secondary">
            {caption}
          </Typography>
        )}
      </Stack>
      <Collapse in={open} unmountOnExit>
        <Box id={panelId} component="form" noValidate onSubmit={submit} sx={{ mt: spacing.md, maxWidth: 420 }}>
          {children}
          <Stack direction="row" spacing={1} sx={{ mt: spacing.md }}>
            <Button type="submit" variant="outlined">
              {labels?.apply ?? literal["filters.apply"] ?? "Apply"}
            </Button>
            {onSave && (
              <Button type="button" onClick={onSave}>
                {labels?.save ?? literal["action.save"] ?? "Save"}
              </Button>
            )}
            <Button type="button" onClick={onClear}>
              {labels?.clear ?? literal["filters.clear"] ?? "Clear"}
            </Button>
          </Stack>
        </Box>
      </Collapse>
      {note !== undefined && <StatusMessage message={note} severity={noteSeverity} />}
    </Paper>
  );
};
