import { SectionHeading } from "@/components/section-heading";
import { profile, facts } from "@/lib/data";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-b border-border"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <SectionHeading
          code="02"
          label="about"
          title="Nyfiken på data, driven av frågor."
        />

        <div className="mt-10 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-lg leading-relaxed text-foreground/90">
              {profile.bio}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Det är den{" "}
              <span className="text-signal">nyfikenheten och drivkraften</span>{" "}
              jag vill ta med mig in i en arbetsplats — där jag både kan bidra
              och utvecklas vidare.
            </p>
          </div>

          <dl className="md:col-span-5 md:pl-6 md:border-l md:border-border space-y-5">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1">
                <dt className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
                  {f.label}
                </dt>
                <dd className="font-display text-base text-foreground">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
