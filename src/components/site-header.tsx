import Link from "next/link";
import { profile } from "@/lib/data";

const NAV = [
  { href: "#about", label: "about" },
  { href: "#skills", label: "skills" },
  { href: "#work", label: "work" },
  { href: "#contact", label: "hi" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link
          href="#top"
          className="group flex items-center gap-2 font-mono text-sm tracking-tight"
        >
          <span
            aria-hidden
            className="relative inline-block h-2 w-2 rounded-full bg-signal animate-signal"
          />
          <span className="text-foreground/90 group-hover:text-foreground transition">
            {profile.handle}
          </span>
        </Link>

        <nav aria-label="Primär" className="flex items-center gap-1 font-mono text-xs">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded px-2 py-1 text-muted-foreground transition hover:text-foreground hover:bg-muted/60"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
