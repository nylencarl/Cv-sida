import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { StatRow } from "@/components/charts/stat-row";
import { SkillsRadar } from "@/components/charts/skills-radar";
import { FocusBar } from "@/components/charts/focus-bar";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-b border-border"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            code="03"
            label="skills_dashboard"
            title="Kompetens, visualiserad."
          />
          <p className="max-w-md font-mono text-xs text-muted-foreground md:text-right">
            Egenbedömda nivåer, tematisk fokusfördelning och de tyngsta
            signalerna — presenterade som en analytikers instrumentbräda.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          <StatRow />

          <div className="grid gap-4 lg:grid-cols-12">
            <Card className="lg:col-span-7 bg-card/60 py-0 ring-0 border border-border">
              <CardContent className="p-5 sm:p-6">
                <SkillsRadar />
              </CardContent>
            </Card>

            <Card className="lg:col-span-5 bg-card/60 py-0 ring-0 border border-border">
              <CardContent className="p-5 sm:p-6">
                <FocusBar />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
