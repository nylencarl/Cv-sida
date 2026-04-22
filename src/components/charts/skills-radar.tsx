"use client";

import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { skills } from "@/lib/data";

const chartConfig: ChartConfig = {
  value: {
    label: "Nivå",
    color: "var(--signal)",
  },
};

export function SkillsRadar() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          kompetens · radar
        </h3>
        <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
          skala 1–5
        </span>
      </div>

      <ChartContainer
        config={chartConfig}
        className="mx-auto aspect-square w-full min-h-[280px] max-w-[420px]"
      >
        <RadarChart data={skills} outerRadius="72%">
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="line" hideLabel />}
          />
          <PolarGrid
            gridType="polygon"
            stroke="var(--border)"
            strokeDasharray="2 2"
          />
          <PolarAngleAxis
            dataKey="name"
            tick={{
              fill: "var(--muted-foreground)",
              fontSize: 11,
              fontFamily:
                "var(--font-jetbrains), ui-monospace, monospace",
            }}
          />
          <Radar
            dataKey="value"
            stroke="var(--signal)"
            strokeWidth={2}
            fill="var(--signal)"
            fillOpacity={0.22}
            dot={{
              r: 3,
              fill: "var(--signal)",
              stroke: "var(--background)",
              strokeWidth: 2,
            }}
            isAnimationActive={false}
          />
        </RadarChart>
      </ChartContainer>

      {/* Visually-hidden fallback for screen readers */}
      <table className="sr-only">
        <caption>Kompetensnivåer, skala 1 till 5</caption>
        <thead>
          <tr>
            <th>Kompetens</th>
            <th>Nivå</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((s) => (
            <tr key={s.name}>
              <td>{s.name}</td>
              <td>{s.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
