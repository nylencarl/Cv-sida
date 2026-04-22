"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { focus } from "@/lib/data";

const chartConfig: ChartConfig = {
  value: { label: "Andel" },
  Datavetenskap:  { label: "Datavetenskap",  color: "var(--chart-1)" },
  Statistik:      { label: "Statistik",      color: "var(--chart-2)" },
  Visualisering:  { label: "Visualisering",  color: "var(--chart-3)" },
  Projektledning: { label: "Projektledning", color: "var(--chart-4)" },
};

const data = focus.map((d) => ({
  ...d,
  fill: `var(--color-${d.name})`,
}));

export function FocusBar() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          fokusfördelning
        </h3>
        <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
          summa 100 %
        </span>
      </div>

      <ChartContainer
        config={chartConfig}
        className="aspect-[4/3] w-full min-h-[240px]"
      >
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 4, right: 48, left: 4, bottom: 4 }}
          barCategoryGap={10}
        >
          <CartesianGrid
            horizontal={false}
            stroke="var(--border)"
            strokeDasharray="2 2"
          />
          <YAxis
            dataKey="name"
            type="category"
            tickLine={false}
            axisLine={false}
            width={110}
            tick={{
              fill: "var(--muted-foreground)",
              fontSize: 11,
              fontFamily:
                "var(--font-jetbrains), ui-monospace, monospace",
            }}
          />
          <XAxis
            type="number"
            domain={[0, 50]}
            hide
          />
          <ChartTooltip
            cursor={{ fill: "var(--muted)", opacity: 0.4 }}
            content={
              <ChartTooltipContent
                indicator="dot"
                formatter={(value, name) => (
                  <span className="flex w-full items-center justify-between gap-4">
                    <span className="text-muted-foreground">{name}</span>
                    <span className="font-mono tabular-nums text-foreground">
                      {value} %
                    </span>
                  </span>
                )}
              />
            }
          />
          <Bar
            dataKey="value"
            radius={[2, 2, 2, 2]}
            isAnimationActive={false}
          >
            <LabelList
              dataKey="value"
              position="right"
              formatter={(v) => (v == null ? "" : `${v} %`)}
              className="fill-foreground"
              fontFamily="var(--font-jetbrains), ui-monospace, monospace"
              fontSize={11}
            />
          </Bar>
        </BarChart>
      </ChartContainer>

      <table className="sr-only">
        <caption>Fokusfördelning i procent</caption>
        <thead>
          <tr><th>Område</th><th>Andel</th></tr>
        </thead>
        <tbody>
          {focus.map((f) => (
            <tr key={f.name}>
              <td>{f.name}</td>
              <td>{f.value} %</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
