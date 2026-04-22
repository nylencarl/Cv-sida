import Image from "next/image";
import { profile } from "@/lib/data";
import { TerminalPrompt } from "@/components/terminal-prompt";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative border-b border-border"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-12 md:py-24 lg:py-28">
        {/* Text column */}
        <div className="md:col-span-7 flex flex-col gap-6">
          <TerminalPrompt>
            {profile.kicker}
          </TerminalPrompt>

          <h1
            id="hero-title"
            className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Dataanalytiker som{" "}
            <span className="text-signal">läser mönster</span>
            <br className="hidden sm:block" />
            {" i siffror."}
          </h1>

          <TerminalPrompt caret className="text-sm">
            initierar_dashboard
          </TerminalPrompt>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            {profile.bio}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-md bg-signal px-4 py-2.5 font-mono text-sm font-medium text-primary-foreground transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Se projekt
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 font-mono text-sm text-foreground/90 transition hover:border-signal/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Kontakt
            </a>
          </div>
        </div>

        {/* Photo column */}
        <div className="md:col-span-5">
          <figure className="relative flex flex-col gap-3">
            <div className="relative overflow-hidden rounded-md ring-1 ring-signal/30">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-transparent via-transparent to-signal/10"
              />
              <Image
                src={profile.photo}
                alt={`Porträtt av ${profile.name}`}
                width={640}
                height={640}
                priority
                className="aspect-square w-full object-cover contrast-110"
                sizes="(min-width: 768px) 40vw, 90vw"
              />
            </div>
            <figcaption className="flex items-center justify-between font-mono text-xs text-muted-foreground">
              <span>
                {profile.handle} · {profile.location.toLowerCase()} · {profile.year}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
                online
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
