import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home, Phone } from "lucide-react";
import { Badge, Button, FloatingDecorations, GlassCard, Reveal, Rule } from "@/components/ui";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  description:
    "Diese Seite existiert nicht. Zurück zur Startseite oder direkt zu den Reinigungsleistungen der MK Reinigung in Rottweil.",
  // Next sets `noindex` for the not-found route itself; declaring it again
  // would emit two robots meta tags.
};

export default function NotFound() {
  return (
    <main className="relative flex-1 w-full bg-brand-deep text-white">
      <section className="relative border-b border-white/15 bg-brand-ink pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <FloatingDecorations />
        <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-12">
          <Reveal delay={0}>
            <Badge variant="glass" size="sm">
              Fehler 404
            </Badge>
          </Reveal>

          <Rule tone="strong" width="w-16" delay={80} className="mt-6" />

          <Reveal
            as="h1"
            delay={140}
            className="mt-4 text-5xl font-black leading-[1.08] tracking-tight text-white hyphens-auto break-words sm:text-6xl"
          >
            Diese Seite gibt es nicht
          </Reveal>

          <Reveal
            as="p"
            delay={200}
            className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-white/90 sm:text-lg"
          >
            Der aufgerufene Link führt ins Leere. Vielleicht hat sich die Adresse
            geändert – hier geht es weiter.
          </Reveal>

          <Reveal delay={260} className="mt-8 flex flex-wrap gap-3">
            <Button href="/" variant="solid" size="lg" withArrow>
              Zur Startseite
            </Button>
            <Button href="/leistungen" variant="glass" size="lg">
              Leistungen ansehen
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="relative bg-brand-deep">
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-14 sm:px-12 sm:py-16">
          <Reveal variant="plate" delay={0}>
            <GlassCard withSparkle={false} hoverTranslate={false} className="p-8 sm:p-10">
              <p className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                Direkt weiter
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Link
                  href="/"
                  className="group flex min-h-11 items-center gap-3 rounded-xl border border-white/25 bg-brand-ink/25 px-4 py-3 transition-colors hover:border-white/45 hover:bg-brand-ink/40"
                >
                  <Home className="h-4 w-4 shrink-0 text-white/90" aria-hidden="true" />
                  <span className="text-sm font-bold text-white">Startseite</span>
                  <ArrowRight
                    className="ml-auto h-3.5 w-3.5 text-white/70 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/kontakt"
                  className="group flex min-h-11 items-center gap-3 rounded-xl border border-white/25 bg-brand-ink/25 px-4 py-3 transition-colors hover:border-white/45 hover:bg-brand-ink/40"
                >
                  <Phone className="h-4 w-4 shrink-0 text-white/90" aria-hidden="true" />
                  <span className="text-sm font-bold text-white">Kontakt aufnehmen</span>
                  <ArrowRight
                    className="ml-auto h-3.5 w-3.5 text-white/70 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <p className="mt-6 text-sm font-medium leading-relaxed text-white/90">
                Sie erreichen {siteConfig.name} auch direkt unter{" "}
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="font-bold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
                .
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
