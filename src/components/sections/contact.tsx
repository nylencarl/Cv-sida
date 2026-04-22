import { SectionHeading } from "@/components/section-heading";
import { contact, profile } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

function LinkedinGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="currentColor"
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.06c.53-.94 1.83-1.94 3.76-1.94 4.02 0 4.76 2.47 4.76 5.68V21h-4v-5.42c0-1.3-.02-2.97-1.95-2.97-1.95 0-2.25 1.4-2.25 2.87V21H10V9Z" />
    </svg>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <SectionHeading
          code="05"
          label="hi"
          title="Låt oss prata data."
        />

        <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          <p className="md:col-span-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Öppen för praktik, projektsamarbeten eller en kaffe om
            visualisering, Power BI eller vad statistiken säger just nu.
            Hör gärna av dig via LinkedIn.
          </p>

          <div className="md:col-span-5 flex flex-col gap-3">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-between gap-3 rounded-md border border-border bg-card/60 px-5 py-4 transition hover:border-signal/60"
            >
              <span className="flex items-center gap-3">
                <LinkedinGlyph className="h-4 w-4 text-signal" />
                <span className="font-mono text-sm text-foreground">
                  linkedin.com/in/carlnylén
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-muted-foreground transition group-hover:text-signal group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>

            {contact.email ? (
              <a
                href={`mailto:${contact.email}`}
                className="group inline-flex items-center justify-between gap-3 rounded-md border border-border bg-card/60 px-5 py-4 transition hover:border-signal/60"
              >
                <span className="font-mono text-sm text-foreground">
                  {contact.email}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-muted-foreground transition group-hover:text-signal"
                  aria-hidden
                />
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>
            © {profile.year} {profile.handle} · byggt med next.js + tailwind
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
            end_of_stream
          </span>
        </div>
      </footer>
    </section>
  );
}
