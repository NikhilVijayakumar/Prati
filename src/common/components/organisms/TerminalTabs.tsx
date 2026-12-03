import { useId, type FC, type ReactElement, type ReactNode } from "react";
import { Box, Button, Chip, Stack, Tab, Tabs, Typography } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";

export interface TerminalTab {
  id: string;
  title: string;
  /** Second line under the title (for example the agent or app name). */
  subtitle?: string;
  /** Exit code once the session ended; null or undefined while it runs. A number marks it as ended. */
  exited?: number | null;
}

export interface TerminalTabsProps {
  tabs: TerminalTab[];
  activeId: string;
  onSelect: (id: string) => void;
  /** Close the active session's tab. */
  onClose: (id: string) => void;
  /** Add a session. Omit for no New button. */
  onNew?: () => void;
  /** Draws a session's screen. Every pane stays mounted while hidden, so output and scrollback are kept. */
  renderPane: (tab: TerminalTab, active: boolean) => ReactNode;
  ariaLabel: string;
  /** Height of the pane area (CSS length or number of px). */
  paneHeight?: number | string;
  emptyText?: string;
  newLabel?: string;
  /** Name of the close button; `{title}` is replaced. */
  closeLabel?: string;
  /** Text for an ended session; `{code}` is replaced. */
  exitedLabel?: string;
}

/** Tabs for terminal sessions with an ended-state mark, New and Close buttons, and keep-mounted panes. */
export const TerminalTabs: FC<TerminalTabsProps> = ({
  tabs,
  activeId,
  onSelect,
  onClose,
  onNew,
  renderPane,
  ariaLabel,
  paneHeight = 420,
  emptyText,
  newLabel,
  closeLabel,
  exitedLabel,
}): ReactElement => {
  const { literal } = useLanguage();
  const base = useId();
  const active = tabs.find((tab) => tab.id === activeId);
  const exitedText = (code: number): string => (exitedLabel ?? literal["terminal.exited"] ?? "Ended (code {code})").replace("{code}", String(code));
  return (
    <Stack spacing={1}>
      <Stack direction="row" alignItems="center" spacing={1}>
        <Tabs
          value={active ? active.id : false}
          onChange={(_event, id: string) => onSelect(id)}
          variant="scrollable"
          aria-label={ariaLabel}
          sx={{ flexGrow: 1, minHeight: 44 }}
        >
          {tabs.map((tab) => (
            <Tab
              key={tab.id}
              value={tab.id}
              id={`${base}-tab-${tab.id}`}
              aria-controls={`${base}-pane-${tab.id}`}
              sx={{ minHeight: 44, textTransform: "none" }}
              label={
                <Stack direction="row" spacing={1} alignItems="center">
                  <Box sx={{ textAlign: "left" }}>
                    <Typography variant="body2" component="span" sx={{ display: "block" }}>{tab.title}</Typography>
                    {tab.subtitle && <Typography variant="caption" color="text.secondary" component="span">{tab.subtitle}</Typography>}
                  </Box>
                  {typeof tab.exited === "number" && <Chip size="small" variant="outlined" label={exitedText(tab.exited)} />}
                </Stack>
              }
            />
          ))}
        </Tabs>
        {onNew && (
          <Button size="small" onClick={onNew}>
            {newLabel ?? literal["terminal.new"] ?? "New"}
          </Button>
        )}
        {active && (
          <Button size="small" onClick={() => onClose(active.id)}>
            {(closeLabel ?? literal["terminal.close"] ?? "Close {title}").replace("{title}", active.title)}
          </Button>
        )}
      </Stack>
      {tabs.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ p: spacing.md }}>
          {emptyText ?? literal["terminal.empty"] ?? "No terminal is open."}
        </Typography>
      )}
      <Box sx={{ position: "relative", height: tabs.length ? paneHeight : 0, border: tabs.length ? 1 : 0, borderColor: "divider", borderRadius: 2, overflow: "hidden", bgcolor: "background.paper" }}>
        {tabs.map((tab) => (
          <Box
            key={tab.id}
            role="tabpanel"
            id={`${base}-pane-${tab.id}`}
            aria-labelledby={`${base}-tab-${tab.id}`}
            hidden={tab.id !== activeId}
            sx={{ position: "absolute", inset: 0, display: tab.id === activeId ? "block" : "none" }}
          >
            {renderPane(tab, tab.id === activeId)}
          </Box>
        ))}
      </Box>
    </Stack>
  );
};
