import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge, FloatingDecorations, GlassCard, Reveal, Rule } from "@/components/ui";
import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";

export const metadata: Metadata = pageMetadata({
  title: "Datenschutzerklärung & Ihre Rechte – Rottweil",
  description:
    "Datenschutzerklärung der MK Reinigung Rottweil: welche Daten wir verarbeiten, wie lange wir sie speichern und welche Rechte Sie haben.",
  path: "/datenschutz",
});

export default function DatenschutzPage() {
  return (
    <main className="relative flex-1 w-full bg-brand-deep text-white">
      {/* Band 1 — the opener sits on the darkest level. */}
      <section className="relative border-b border-white/15 bg-brand-ink pt-32 pb-12 sm:pt-36 sm:pb-16 lg:pt-40 lg:pb-20">
        <FloatingDecorations showRadialGrid={false} />
        <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-12">
          <Reveal delay={0}>
            <Link
              href="/"
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white/90 transition-colors hover:text-white"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Zurück zur Startseite</span>
            </Link>
          </Reveal>

          <Reveal as="div" delay={80} className="mt-10">
            <Badge variant="glass" size="sm">
              Rechtliche Hinweise
            </Badge>
          </Reveal>

          <Rule tone="strong" width="w-16" delay={140} className="mt-6" />

          <Reveal
            as="h1"
            delay={180}
            className="mt-4 text-4xl font-black leading-[1.08] tracking-tight text-white hyphens-auto break-words sm:text-6xl lg:text-7xl"
          >
            Datenschutzerklärung
          </Reveal>
        </div>
      </section>

      {/* Band 2 — the section field carries the content. */}
      <section className="relative bg-brand-ink">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:28px_28px] opacity-10"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-16 sm:px-12 sm:py-20 lg:py-24">
          <Reveal variant="plate" delay={0}>
            <GlassCard
              withSparkle={false}
              hoverTranslate={false}
              className="flex min-h-[300px] flex-col items-center justify-center p-8 text-center text-white/90 sm:p-12"
            >
              <p className="text-base font-medium">Inhalt folgt in Kürze.</p>

              <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-white/90">
                Bis dahin erreichen Sie uns unverbindlich über das
                Kontaktformular.
              </p>

              <Reveal as="div" delay={120} className="mt-7">
                <Link
                  href="/kontakt"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/55 bg-brand-ink/35 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-brand-teal"
                >
                  Zum Kontaktformular
                </Link>
              </Reveal>
            </GlassCard>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
