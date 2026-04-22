import { kpis } from "@/lib/data";
import { ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatRow() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {kpis.map((kpi) => (
        <li
          key={kpi.label}
          className="group relative flex flex-col gap-2 rounded-md border border-border bg-card/60 p-4 transition hover:border-signal/40"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {kpi.label}
            </span>
            {kpi.trend === "up" ? (
              <ArrowUpRight
                className="h-3.5 w-3.5 text-signal"
                aria-hidden
              />
            ) : (
              <Minus
                className="h-3.5 w-3.5 text-muted-foreground"
                aria-hidden
              />
            )}
          </div>
          <div
            className={cn(
              "font-display text-2xl font-medium tabular-nums text-foreground sm:text-3xl"
            )}
          >
            {kpi.value}
          </div>
          <div className="font-mono text-[11px] text-muted-foreground">
            {kpi.note}
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-transparent via-signal/40 to-transparent opacity-0 transition group-hover:opacity-100"
          />
        </li>
      ))}
    </ul>
  );
}
