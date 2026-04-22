import { cn } from "@/lib/utils";

export function SectionHeading({
  code,
  label,
  title,
  className,
}: {
  code: string;
  label: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
        <span className="text-signal">{">"}</span>
        <span className="tabular-nums">{code}</span>
        <span className="h-px w-6 bg-border" aria-hidden />
        <span>{label}</span>
      </div>
      <h2 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
