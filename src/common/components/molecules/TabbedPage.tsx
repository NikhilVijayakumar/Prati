import { useId, type FC, type ReactElement, type ReactNode } from "react";
import { Box, Stack, Tab, Tabs } from "@mui/material";

export interface TabbedPageTab {
  id: string;
  label: string;
}

export interface TabbedPageProps {
  tabs: TabbedPageTab[];
  value: string;
  onChange: (id: string) => void;
  /** Accessible name of the tab list. */
  ariaLabel: string;
  /** The page of the chosen tab. */
  children: ReactNode;
}

/** A row of tabs above the page of the chosen tab. The page keeps its own title. Controlled: you decide what each tab shows. */
export const TabbedPage: FC<TabbedPageProps> = ({ tabs, value, onChange, ariaLabel, children }): ReactElement => {
  const base = useId();
  return (
    <Stack spacing={2}>
      <Tabs
        value={tabs.some((tab) => tab.id === value) ? value : false}
        onChange={(_event, next: string) => onChange(next)}
        variant="scrollable"
        aria-label={ariaLabel}
        sx={{ borderBottom: 1, borderColor: "divider" }}
      >
        {tabs.map((tab) => (
          <Tab key={tab.id} value={tab.id} label={tab.label} id={`${base}-tab-${tab.id}`} aria-controls={`${base}-panel`} sx={{ minHeight: 44 }} />
        ))}
      </Tabs>
      <Box role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${value}`}>
        {children}
      </Box>
    </Stack>
  );
};
