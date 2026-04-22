import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export function Projects() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="border-b border-border"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <SectionHeading
          code="04"
          label="work"
          title="Utvalda projekt."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {projects.map((p, i) => {
            const Wrapper: React.ElementType = p.href ? "a" : "div";
            const span =
              projects.length === 1 ? "md:col-span-2" : undefined;
            return (
              <Card
                key={p.code}
                className={`${span ?? ""} bg-card/60 py-0 ring-0 border border-border transition hover:border-signal/40`}
              >
                <CardContent className="flex flex-col gap-5 p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                      <span className="tabular-nums text-signal">
                        {p.code}
                      </span>
                      <span className="h-px w-6 bg-border" aria-hidden />
                      <span>case_study</span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {i === 0 ? "pågående" : "arkiv"}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                    {p.title}
                  </h3>

                  <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                    {p.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    {p.tags.map((t) => (
                      <Badge
                        key={t}
                        variant="outline"
                        className="border-border bg-transparent font-mono text-[11px] text-muted-foreground"
                      >
                        {t}
                      </Badge>
                    ))}
                  </div>

                  <Wrapper
                    {...(p.href
                      ? {
                          href: p.href,
                          target: "_blank",
                          rel: "noopener noreferrer",
                        }
                      : { "aria-disabled": true })}
                    className={`mt-1 inline-flex w-fit items-center gap-1.5 font-mono text-sm ${
                      p.href
                        ? "text-signal hover:underline underline-offset-4"
                        : "cursor-not-allowed text-muted-foreground/70"
                    }`}
                  >
                    {p.href ? "Se rapport" : "Rapport på begäran"}
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Wrapper>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
