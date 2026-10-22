import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { servicesData } from "@/config/services";
import { siteConfig } from "@/config/site";
import {
  Button,
  ImagePlate,
  Label,
  Reveal,
  SectionHeader,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Reinigungsleistungen Rottweil | MK Reinigung",
  description:
    "Unterhalts- & Gebäudereinigung, Glas- & Fassadenreinigung und Grund- & Spezialreinigung in Rottweil und Umgebung. Individuell abgestimmte Reinigungsleistungen für Gewerbe und Privatkunden.",
  openGraph: {
    title: "Reinigungsleistungen Rottweil | MK Reinigung",
    description:
      "Drei Leistungsbereiche mit neun Teilleistungen für Gewerbe, Immobilien und Privatkunden in Rottweil und Umgebung.",
    url: "/leistungen",
    siteName: siteConfig.name,
  },
};

export default function LeistungenPage() {
  return (
    <main className="w-full flex-1 bg-porcelain">
      {/* ── Dark band: breadcrumb, headline, lead, index anchors ───── */}
      <section className="on-dark bg-cobalt-900 text-white">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-28 sm:px-12 sm:pb-16 lg:px-20 lg:pb-20 lg:pt-32">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-cobalt-300"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Start
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-cobalt-300/50" aria-hidden="true" />
            <span className="text-white">Leistungen</span>
          </nav>

          <div className="mt-12 max-w-4xl">
            <Reveal as="div">
              <Label tone="onDark" dash>
                Unsere Leistungen
              </Label>
            </Reveal>

            <Reveal
              as="h1"
              delay={80}
              className="type-display mt-6 text-[clamp(2.6rem,6.2vw,5.25rem)] text-white"
            >
              Unsere Leistungen im Überblick
            </Reveal>

            <Reveal
              as="span"
              variant="rule"
              delay={160}
              className="mt-8 block h-px w-20 bg-brass-400"
            />

            <Reveal
              as="p"
              delay={200}
              className="mt-8 max-w-2xl text-base leading-relaxed text-cobalt-100 sm:text-lg"
            >
              Unterhalts- &amp; Gebäudereinigung, Glas- &amp; Fassadenreinigung
              sowie Grund- &amp; Spezialreinigung – mit individuell abgestimmten
              Leistungen für Rottweil und Umgebung.
            </Reveal>
          </div>

          <nav
            aria-label="Leistungsbereiche"
            className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-2"
          >
            {servicesData.map((service) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="group flex min-h-[44px] items-center gap-3"
              >
                <span aria-hidden="true" className="h-px w-5 bg-brass-400" />
                <span className="tnum font-display text-xs font-semibold tracking-[0.2em] text-brass-300">
                  {service.number}
                </span>
                <span className="label-engraved text-cobalt-100 transition-colors duration-300 group-hover:text-white">
                  {service.title}
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className="h-px w-full bg-brass-400" aria-hidden="true" />
      </section>

      {/* ── Light body: index of the three service areas ──────────── */}
      <section className="bg-porcelain">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 sm:px-12 sm:pb-32 lg:px-20 lg:pb-36">
          <SectionHeader
            label="Leistungsbereiche"
            title="Leistungen im Überblick"
            description="Wählen Sie die passende Teilleistung oder besprechen Sie den Umfang direkt mit uns."
          />

          <Reveal as="div" variant="plate" delay={120} className="mt-14">
            <ImagePlate
              src="/service-unterhalt.jpg"
              alt="Reinigung eines Büroarbeitsplatzes"
              ratio="16/9"
              sizes="(max-width: 1024px) 100vw, 1200px"
              caption={
                <>
                  <Label tone="muted">MK Reinigung</Label>
                  <span aria-hidden="true" className="h-px w-6 bg-rule" />
                  <span className="text-sm text-ink-soft">Rottweil und Umgebung</span>
                </>
              }
            />
          </Reveal>

          <div className="mt-16 border-t border-rule">
            {servicesData.map((service, index) => (
              <Reveal
                as="article"
                key={service.id}
                id={service.slug}
                delay={index * 100}
                className="grid scroll-mt-28 gap-8 border-b border-rule py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-4">
                    <span className="tnum font-display text-2xl font-semibold text-brass-600">
                      {service.number}
                    </span>
                    <span aria-hidden="true" className="h-px w-8 bg-brass-400" />
                    <Label tone="muted">{service.category}</Label>
                  </div>

                  <h2 className="type-headline mt-5 text-2xl text-ink sm:text-3xl">
                    {service.title}
                  </h2>

                  <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
                    {service.subtitle}
                  </p>

                  <Link
                    href={`/leistungen/${service.slug}`}
                    className="group mt-6 inline-flex min-h-[44px] items-center gap-2"
                  >
                    <span className="label-engraved border-b border-ink/30 pb-1 text-ink transition-colors duration-300 group-hover:border-brass-600 group-hover:text-brass-600">
                      Bereich im Detail
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-brass-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <div className="lg:col-span-8">
                  <p className="label-engraved text-ink-muted">Teilleistungen</p>

                  <ul className="mt-4 border-t border-rule">
                    {service.subServices.map((sub, subIndex) => (
                      <li key={sub.id} className="border-b border-rule">
                        <Link
                          href={`/leistungen/${service.slug}/${sub.slug}`}
                          className="group flex min-h-[56px] items-center justify-between gap-4 py-4"
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="tnum font-display text-xs font-semibold tracking-[0.2em] text-brass-600">
                              {service.number}.{subIndex + 1}
                            </span>
                            <span className="type-title text-base text-ink transition-colors duration-300 group-hover:text-cobalt-700">
                              {sub.title}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-ink-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass-600"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dark CTA band ─────────────────────────────────────────── */}
      <section className="on-dark bg-cobalt-700 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-12 sm:py-24 lg:px-20 lg:py-28">
          <div className="border-t border-brass-400 pt-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-8">
                <Reveal as="div">
                  <Label tone="onDark" dash>
                    Individuelle Abstimmung
                  </Label>
                </Reveal>

                <Reveal
                  as="h2"
                  delay={80}
                  className="type-headline mt-5 max-w-2xl text-[clamp(1.75rem,3.1vw,2.75rem)] text-white"
                >
                  Welcher Leistungsumfang passt zu Ihrem Objekt?
                </Reveal>

                <Reveal
                  as="p"
                  delay={140}
                  className="mt-5 max-w-2xl text-base leading-relaxed text-cobalt-100"
                >
                  Wir besprechen mit Ihnen, welche Bereiche gereinigt werden
                  sollen, welche Aufgaben wichtig sind und in welchen Abständen
                  die Reinigung erfolgen soll.
                </Reveal>
              </div>

              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Button href="/kontakt" variant="brass" size="lg" withArrow>
                  Unverbindlich anfragen
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
