/* eslint-disable @typescript-eslint/no-explicit-any -- the chart components are supplied by the application; their exact types stay out of Prati's public API */
import { useEffect, useRef, useState, type ComponentType, type FC, type ReactElement, type ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";

export interface ChartDatum {
  label: string;
  value: number;
}

/**
 * Loads the chart component for this chart. Prati does not depend on `@mui/x-charts`: the application installs it and passes a
 * loader, for example `() => import("@mui/x-charts/BarChart").then((m) => m.BarChart)` (`LineChart` for `TrendChart`,
 * `PieChart` for `ShareChart`). It is read once, when the chart mounts.
 */
export type ChartLoader = () => Promise<ComponentType<any>>;

interface ChartCommon {
  title: string;
  loadChart: ChartLoader;
  height?: number;
  /** Formats a value in the chart's tooltip. */
  formatValue?: (value: number) => string;
  /**
   * The accessible form of the chart (usually a `MetricsTable` of the same data). The chart itself is hidden from assistive
   * technology, so always give an equivalent: this table or at least `summary`.
   */
  table?: ReactNode;
  /** One or two sentences describing what the chart shows, for assistive technology. */
  summary?: string;
  /** Shown when the chart component could not be loaded. */
  unavailableText?: string;
}

const short = (text: string, max: number): string => (text.length > max ? `${text.slice(0, max - 1)}…` : text);

const hidden = { position: "absolute", width: 1, height: 1, m: -1, p: 0, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", border: 0 } as const;

type Loaded = { status: "loading" } | { status: "ready"; Chart: ComponentType<any> } | { status: "unavailable" };

function useChart(load: ChartLoader): Loaded {
  const loader = useRef(load);
  const [state, setState] = useState<Loaded>({ status: "loading" });
  useEffect(() => {
    let cancelled = false;
    loader
      .current()
      .then((Chart) => {
        if (!cancelled) setState({ status: "ready", Chart });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "unavailable" });
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return state;
}

const Frame: FC<ChartCommon & { loaded: Loaded; render: (Chart: ComponentType<any>) => ReactNode }> = ({ title, summary, table, unavailableText, loaded, render }): ReactElement => {
  const { literal } = useLanguage();
  return (
    <Box component="figure" sx={{ m: 0, width: "100%" }}>
      <Typography component="figcaption" variant="subtitle2" sx={{ mb: spacing.xs }}>
        {title}
      </Typography>
      {summary && <Typography component="p" sx={hidden}>{summary}</Typography>}
      <Box aria-hidden="true" sx={{ width: "100%" }}>
        {loaded.status === "ready" && render(loaded.Chart)}
        {loaded.status === "loading" && <Box sx={{ p: spacing.md, color: "text.secondary" }}>{literal["msg.loading"]}</Box>}
        {loaded.status === "unavailable" && <Box sx={{ p: spacing.md, color: "text.secondary" }}>{unavailableText ?? literal["chart.unavailable"] ?? "The chart could not be loaded."}</Box>}
      </Box>
      {table && <Box sx={{ mt: spacing.md }}>{table}</Box>}
    </Box>
  );
};

export interface RankChartProps extends ChartCommon {
  items: ChartDatum[];
  /** Bars up (default) or running horizontally with the labels on the left. Pass the `BarChart` component in `loadChart`. */
  layout?: "vertical" | "horizontal";
  /** Labels longer than this are shortened on the axis (the full text stays in the table). Default 18. */
  maxLabel?: number;
}

/** A bar chart of values by label, hidden from assistive technology and paired with an accessible table. */
export const RankChart: FC<RankChartProps> = (props): ReactElement => {
  const { items, title, height = 300, formatValue, layout = "vertical", maxLabel = 18 } = props;
  const theme = useTheme();
  const loaded = useChart(props.loadChart);
  const labels = items.map((item) => short(item.label, maxLabel));
  const horizontal = layout === "horizontal";
  const series = [{ data: items.map((item) => item.value), label: title, valueFormatter: (v: number | null) => (formatValue ? formatValue(v ?? 0) : String(v ?? 0)) }];
  return (
    <Frame {...props} loaded={loaded} render={(Chart) => (
      <Chart
        layout={horizontal ? "horizontal" : "vertical"}
        height={horizontal ? Math.max(120, items.length * 30 + 60) : height}
        margin={horizontal ? { left: 230 } : undefined}
        hideLegend
        colors={[theme.palette.primary.main]}
        {...(horizontal ? { yAxis: [{ scaleType: "band", data: labels }] } : { xAxis: [{ scaleType: "band", data: labels }] })}
        series={series}
      />
    )} />
  );
};

export interface TrendChartProps extends ChartCommon {
  points: ChartDatum[];
}

/** A line chart of values over ordered labels (for example days). Pass the `LineChart` component in `loadChart`. */
export const TrendChart: FC<TrendChartProps> = (props): ReactElement => {
  const { points, title, height = 300, formatValue } = props;
  const theme = useTheme();
  const loaded = useChart(props.loadChart);
  return (
    <Frame {...props} loaded={loaded} render={(Chart) => (
      <Chart
        height={height}
        hideLegend
        colors={[theme.palette.primary.main]}
        xAxis={[{ scaleType: "point", data: points.map((p) => p.label) }]}
        series={[{ data: points.map((p) => p.value), label: title, showMark: points.length < 40, valueFormatter: (v: number | null) => (formatValue ? formatValue(v ?? 0) : String(v ?? 0)) }]}
      />
    )} />
  );
};

export interface ShareChartProps extends ChartCommon {
  items: ChartDatum[];
}

/** A pie chart of each label's share of a total. Colors cycle through the theme's roles. Pass the `PieChart` component in `loadChart`. */
export const ShareChart: FC<ShareChartProps> = (props): ReactElement => {
  const { items, height = 300, formatValue } = props;
  const theme = useTheme();
  const loaded = useChart(props.loadChart);
  const { primary, secondary, tertiary, info, success, warning } = theme.palette;
  return (
    <Frame {...props} loaded={loaded} render={(Chart) => (
      <Chart
        height={height}
        colors={[primary.main, secondary.main, tertiary.main, info.main, success.main, warning.main]}
        series={[{ data: items.map((item, id) => ({ id, value: item.value, label: item.label })), valueFormatter: (v: { value: number }) => (formatValue ? formatValue(v.value) : String(v.value)) }]}
      />
    )} />
  );
};
