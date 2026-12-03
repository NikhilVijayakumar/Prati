import { render, screen, waitFor } from "@testing-library/react";
import { ThemeProvider } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";
import { lightTheme } from "../../../theme/appTheme";
import { RankChart, ShareChart, TrendChart } from "./Charts";

vi.mock("../../localization/LanguageContext", () => ({ useLanguage: () => ({ literal: {} }) }));

const themed = (ui: React.ReactElement) => render(<ThemeProvider theme={lightTheme}>{ui}</ThemeProvider>);
/** A stand-in chart that records the props it was drawn with. */
const stub = () => {
  const calls: Array<Record<string, unknown>> = [];
  const Chart = (props: Record<string, unknown>) => { calls.push(props); return <div data-testid="chart" />; };
  return { calls, load: () => Promise.resolve(Chart) };
};
const items = [{ label: "A very long project name indeed", value: 10 }, { label: "Beta", value: 4 }];

describe("charts", () => {
  it("is a figure with a caption; the chart is hidden from assistive technology and the table is the accessible form", async () => {
    const { load } = stub();
    themed(<RankChart title="Tokens by project" items={items} loadChart={load} summary="Alpha leads." table={<table aria-label="Data"><tbody><tr><td>x</td></tr></tbody></table>} />);
    expect(screen.getByRole("figure")).toBeTruthy();
    expect(screen.getByText("Tokens by project").tagName).toBe("FIGCAPTION");
    const chart = await screen.findByTestId("chart");
    expect(chart.closest("[aria-hidden='true']")).toBeTruthy();
    expect(screen.getByText("Alpha leads.")).toBeTruthy(); // available to assistive technology
    expect(screen.getByRole("table", { name: "Data" })).toBeTruthy();
  });

  it("RankChart shortens axis labels, uses the theme color and the series formatter", async () => {
    const { calls, load } = stub();
    themed(<RankChart title="T" items={items} maxLabel={10} formatValue={(v) => `${v} tok`} loadChart={load} />);
    await screen.findByTestId("chart");
    const props = calls.at(-1)!;
    expect((props.xAxis as Array<{ data: string[] }>)[0].data).toEqual(["A very lo…", "Beta"]);
    expect(props.colors).toEqual([lightTheme.palette.primary.main]);
    const series = (props.series as Array<{ data: number[]; valueFormatter: (v: number | null) => string }>)[0];
    expect(series.data).toEqual([10, 4]);
    expect(series.valueFormatter(10)).toBe("10 tok");
  });

  it("RankChart can run horizontally with the labels on the y axis", async () => {
    const { calls, load } = stub();
    themed(<RankChart title="T" items={items} layout="horizontal" loadChart={load} />);
    await screen.findByTestId("chart");
    const props = calls.at(-1)!;
    expect(props.layout).toBe("horizontal");
    expect((props.yAxis as Array<{ scaleType: string }>)[0].scaleType).toBe("band");
    expect(props.xAxis).toBeUndefined();
  });

  it("TrendChart passes ordered points", async () => {
    const { calls, load } = stub();
    themed(<TrendChart title="Per day" points={[{ label: "Mon", value: 1 }, { label: "Tue", value: 3 }]} loadChart={load} />);
    await screen.findByTestId("chart");
    const props = calls.at(-1)!;
    expect((props.xAxis as Array<{ data: string[] }>)[0].data).toEqual(["Mon", "Tue"]);
    expect((props.series as Array<{ data: number[] }>)[0].data).toEqual([1, 3]);
  });

  it("ShareChart cycles through theme role colors", async () => {
    const { calls, load } = stub();
    themed(<ShareChart title="Share" items={items} formatValue={(v) => `${v}%`} loadChart={load} />);
    await screen.findByTestId("chart");
    const props = calls.at(-1)!;
    expect((props.colors as string[])[0]).toBe(lightTheme.palette.primary.main);
    expect((props.colors as string[])[1]).toBe(lightTheme.palette.secondary.main);
    const series = (props.series as Array<{ data: Array<{ label: string }>; valueFormatter: (v: { value: number }) => string }>)[0];
    expect(series.data.map((d) => d.label)).toEqual(items.map((i) => i.label));
    expect(series.valueFormatter({ value: 5 })).toBe("5%");
  });

  it("shows loading, then says so when the chart component cannot be loaded, keeping the table", async () => {
    themed(<RankChart title="T" items={items} loadChart={() => Promise.reject(new Error("missing"))} table={<p>The table</p>} />);
    expect(screen.getByText("The table")).toBeTruthy();
    await waitFor(() => expect(screen.getByText("The chart could not be loaded.")).toBeTruthy());
    expect(screen.queryByTestId("chart")).toBeNull();
  });

  it("reads the loader once", async () => {
    const load = vi.fn(stub().load);
    const { rerender } = themed(<RankChart title="T" items={items} loadChart={load} />);
    await screen.findByTestId("chart");
    rerender(<ThemeProvider theme={lightTheme}><RankChart title="T" items={items} loadChart={load} /></ThemeProvider>);
    expect(load).toHaveBeenCalledTimes(1);
  });
});
