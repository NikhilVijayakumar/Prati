import { Fragment, type FC, type ReactElement } from "react";
import { Box, ButtonBase, Stack, Tooltip, Typography } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";

export type StepperState = "todo" | "partial" | "done";

export interface StatusStepperItem {
  id: string;
  label: string;
  state: StepperState;
  /** Progress inside the step, shown as "(done/total)" when total is above zero. */
  done?: number;
  total?: number;
  /** Text shown in the circle; defaults to the item's position (1, 2, 3...). */
  mark?: string;
  /** Short text under the label (for example a status). */
  caption?: string;
  /** Heading shown before this item in the vertical layout (starts a group). */
  section?: string;
}

export interface StatusStepperProps {
  items: StatusStepperItem[];
  /** The step being looked at. */
  selectedId: string;
  /** The step the work is on (can differ from the selected one). Marked as the current step; defaults to the selected one. */
  currentId?: string;
  onSelect: (id: string) => void;
  /** Accessible name of the navigation. */
  ariaLabel: string;
  orientation?: "horizontal" | "vertical";
  /** Words for the three states, read by assistive technology. Defaults: language keys `step.state.todo|partial|done`, then English. */
  stateLabels?: Partial<Record<StepperState, string>>;
}

const colorOf: Record<StepperState, string> = { done: "success", partial: "warning", todo: "text" };
const fallback: Record<StepperState, string> = { todo: "Not started", partial: "In progress", done: "Finished" };

/**
 * Numbered steps joined by a line, each marked finished, in progress or not started. Every step is a button; the state is also
 * in its accessible name, so color is never the only signal. Horizontal for a workflow trail, vertical for a side list with groups.
 */
export const StatusStepper: FC<StatusStepperProps> = ({ items, selectedId, currentId, onSelect, ariaLabel, orientation = "horizontal", stateLabels }): ReactElement => {
  const { literal } = useLanguage();
  const vertical = orientation === "vertical";
  const current = currentId ?? selectedId;
  const text = (state: StepperState): string => stateLabels?.[state] ?? literal[`step.state.${state}`] ?? fallback[state];
  const fill = (state: StepperState): string => (state === "todo" ? "text.disabled" : `${colorOf[state]}.main`);
  const line = (state: StepperState): string => (state === "todo" ? "divider" : `${colorOf[state]}.main`);

  return (
    <Stack
      component="nav"
      aria-label={ariaLabel}
      direction={vertical ? "column" : "row"}
      alignItems={vertical ? "stretch" : "flex-start"}
      sx={{ overflowX: vertical ? "visible" : "auto", pb: vertical ? 0 : 0.5, ...(vertical ? { border: 1, borderColor: "divider", borderRadius: 3, bgcolor: "background.paper", p: 1.5 } : {}) }}
    >
      {items.map((item, index) => {
        const selected = item.id === selectedId;
        const isCurrent = item.id === current;
        const count = item.total && item.total > 0 ? ` (${item.done ?? 0}/${item.total})` : "";
        const previous = items[index - 1];
        const showHeading = vertical && item.section && item.section !== previous?.section;
        return (
          <Fragment key={item.id}>
            {showHeading && (
              <Typography variant="overline" color="text.secondary" sx={{ mt: index > 0 ? 1.5 : 0, mb: 0.5, px: 1, lineHeight: 1.4 }}>
                {item.section}
              </Typography>
            )}
            {index > 0 &&
              !showHeading &&
              (vertical ? (
                <Box aria-hidden="true" sx={{ width: 3, height: 14, ml: "17px", borderRadius: 2, bgcolor: line(previous.state), opacity: previous.state === "todo" ? 0.35 : 1 }} />
              ) : (
                <Box aria-hidden="true" sx={{ flex: 1, minWidth: 24, height: 3, mt: "19px", borderRadius: 2, bgcolor: line(previous.state), opacity: previous.state === "todo" ? 0.35 : 1 }} />
              ))}
            <Tooltip title={`${item.label}: ${text(item.state)}${count}`}>
              <ButtonBase
                onClick={() => onSelect(item.id)}
                aria-current={isCurrent ? "step" : undefined}
                aria-pressed={selected}
                aria-label={`${item.mark ?? index + 1}. ${item.label}, ${text(item.state)}${count}`}
                sx={{
                  flexDirection: vertical ? "row" : "column",
                  justifyContent: vertical ? "flex-start" : "center",
                  gap: vertical ? 1.5 : 0.5,
                  px: 1,
                  py: 0.5,
                  borderRadius: 2,
                  minWidth: vertical ? 0 : 96,
                  textAlign: vertical ? "left" : "center",
                  bgcolor: vertical && selected ? "action.selected" : "transparent",
                  "&:hover": { bgcolor: "action.hover" },
                }}
              >
                <Box
                  aria-hidden="true"
                  sx={(theme) => ({
                    width: vertical ? 26 : 38,
                    height: vertical ? 26 : 38,
                    flex: "none",
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 700,
                    fontSize: vertical ? 13 : undefined,
                    border: 2,
                    borderColor: fill(item.state),
                    bgcolor: item.state === "todo" ? "transparent" : fill(item.state),
                    color: item.state === "todo" ? "text.secondary" : theme.palette[colorOf[item.state] as "success" | "warning"].contrastText,
                    boxShadow: selected ? `0 0 0 3px ${theme.palette.background.default}, 0 0 0 5px ${theme.palette.primary.main}` : "none",
                  })}
                >
                  {item.mark ?? index + 1}
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: selected ? 700 : 400 }}>
                    {item.label}
                    {vertical ? count : ""}
                  </Typography>
                  {(item.caption || (!vertical && count)) && (
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                      {item.caption ?? count.trim()}
                    </Typography>
                  )}
                </Box>
              </ButtonBase>
            </Tooltip>
          </Fragment>
        );
      })}
    </Stack>
  );
};
