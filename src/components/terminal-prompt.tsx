import { cn } from "@/lib/utils";

export function TerminalPrompt({
  children,
  caret = false,
  className,
}: {
  children: React.ReactNode;
  caret?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("font-mono text-sm text-muted-foreground", className)}>
      <span className="text-signal">{">"}</span>{" "}
      <span>{children}</span>
      {caret && (
        <span
          aria-hidden
          className="ml-1 inline-block h-[0.95em] w-[0.55em] translate-y-[0.1em] bg-signal animate-caret"
        />
      )}
    </span>
  );
}
