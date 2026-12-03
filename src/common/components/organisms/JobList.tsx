import { useState, type FC, type ReactElement } from "react";
import { Box, Button, Chip, LinearProgress, List, ListItem, Stack, Typography } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";

export type JobState = "running" | "done" | "failed" | "stopped";

export interface JobItem {
  id: string;
  label: string;
  state: JobState;
  /** ISO start time. */
  started: string;
  ended?: string;
  /** Exit code of a finished run. */
  exit?: number | null;
  /** The latest output lines. */
  lines?: string[];
}

export interface JobListProps {
  jobs: JobItem[];
  /** Stop a running job. Omit for no Stop button. */
  onStop?: (id: string) => void;
  emptyText?: string;
  /** Locale for the start time (default: the browser's). */
  locale?: string;
  ariaLabel?: string;
  labels?: { stop?: string; output?: string; showOutput?: string; hideOutput?: string; state?: Partial<Record<JobState, string>> };
}

const chipColor: Record<JobState, "info" | "success" | "error" | "default"> = { running: "info", done: "success", failed: "error", stopped: "default" };
const fallback: Record<JobState, string> = { running: "Running", done: "Done", failed: "Failed", stopped: "Stopped" };

/** Long runs the app started: state in words, start time, a Stop button while running and the latest output on demand. */
export const JobList: FC<JobListProps> = ({ jobs, onStop, emptyText, locale, ariaLabel, labels }): ReactElement => {
  const { literal } = useLanguage();
  const [open, setOpen] = useState<Record<string, boolean>>({});
  if (jobs.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary">
        {emptyText ?? literal["jobs.empty"] ?? "No runs yet."}
      </Typography>
    );
  }
  const stateText = (state: JobState): string => labels?.state?.[state] ?? literal[`jobs.state.${state}`] ?? fallback[state];
  return (
    <List aria-label={ariaLabel ?? literal["jobs.label"] ?? "Runs"} disablePadding>
      {jobs.map((job) => {
        const shown = Boolean(open[job.id]);
        return (
          <ListItem key={job.id} divider sx={{ display: "block", px: 0 }}>
            <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap>
              <Typography variant="body2Bold" component="span" sx={{ flexGrow: 1 }}>{job.label}</Typography>
              <Chip size="small" color={chipColor[job.state]} variant="outlined" label={stateText(job.state)} />
              <Typography variant="caption" color="text.secondary">
                {new Date(job.started).toLocaleString(locale)}
                {typeof job.exit === "number" ? ` · ${job.exit}` : ""}
              </Typography>
              {job.lines && job.lines.length > 0 && (
                <Button size="small" aria-expanded={shown} onClick={() => setOpen({ ...open, [job.id]: !shown })}>
                  {shown ? (labels?.hideOutput ?? literal["jobs.hide_output"] ?? "Hide output") : (labels?.showOutput ?? literal["jobs.show_output"] ?? "Show output")}
                </Button>
              )}
              {onStop && job.state === "running" && (
                <Button size="small" color="error" onClick={() => onStop(job.id)}>
                  {labels?.stop ?? literal["action.stop"] ?? "Stop"}
                </Button>
              )}
            </Stack>
            {job.state === "running" && <LinearProgress aria-label={job.label} sx={{ mt: spacing.xs }} />}
            {shown && job.lines && (
              <Box
                component="pre"
                tabIndex={0}
                aria-label={`${labels?.output ?? literal["jobs.output"] ?? "Output"}: ${job.label}`}
                sx={(theme) => ({ ...theme.typography.monoBody, m: 0, mt: spacing.xs, p: 1, border: 1, borderColor: "divider", borderRadius: 1, maxHeight: 240, overflow: "auto", whiteSpace: "pre-wrap" })}
              >
                {job.lines.join("\n")}
              </Box>
            )}
          </ListItem>
        );
      })}
    </List>
  );
};
