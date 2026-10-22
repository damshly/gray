import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { servicesData } from "@/config/services";
import { siteConfig } from "@/config/site";
import {
  Badge,
  Button,
  FloatingDecorations,
  GlassCard,
  Reveal,
  Rule,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Reinigungsleistungen Rottweil | MK Reinigung",
  description:
    "Unterhalts- & Gebäudereinigung, Glas- & Fassadenreinigung sowie Grund- & Spezialreinigung für Rottweil und Umgebung. Umfang und Intervalle stimmen wir mit Ihnen ab.",
  openGraph: {
    title: "Reinigungsleistungen Rottweil | MK Reinigung",
    description:
      "Drei Leistungsbereiche und neun Teilleistungen für Gewerbe, Immobilien und Privatkunden in Rottweil und Umgebung.",
    url: "/leistungen",
    siteName: siteConfig.name,
  },
};

export default function LeistungenPage() {
  return (
    <main className="relative min-h-screen w-full bg-brand-deep text-white">
      {/* Band 1 — the darkest level, the opener. */}
      <section className="relative border-b border-white/15 bg-brand-ink pt-32 pb-14 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <FloatingDecorations />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
          <Reveal delay={0}>
            <nav
              aria-label="Breadcrumb"
              className="mb-10 flex items-center gap-2 text-xs font-medium text-white/90"
            >
              <Link href="/" className="inline-block py-1 transition-colors hover:text-white">
                Start
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/90" aria-hidden="true" />
              <span className="text-white/95">Leistungen</span>
            </nav>
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal delay={80}>
                <Badge variant="glass" size="md">
                  Unsere Leistungen
                </Badge>
              </Reveal>

              <Reveal
                as="h1"
                delay={140}
                className="mt-5 max-w-4xl text-5xl font-black leading-[1.08] tracking-tight text-white hyphens-auto break-words sm:text-6xl lg:text-7xl"
              >
                Unsere Leistungen im Überblick
              </Reveal>

              <Reveal
                as="p"
                delay={200}
                className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-white/90 sm:text-lg"
              >
                Unterhalts- &amp; Gebäudereinigung, Glas- &amp; Fassadenreinigung
                sowie Grund- &amp; Spezialreinigung für Rottweil und Umgebung.
                Umfang und Intervalle stimmen wir mit Ihnen ab.
              </Reveal>
            </div>

            <div className="lg:col-span-4">
              <Reveal variant="plate" delay={260}>
                <div className="grid grid-cols-3 divide-x divide-white/20 rounded-2xl border border-white/20 bg-brand-ink/25">
                  <div className="p-4 sm:p-5">
                    <p className="font-mono text-2xl font-black text-white sm:text-3xl">
                      3
                    </p>
                    <p className="mt-1 text-[10px] font-extrabold uppercase tracking-widest text-white/90">
                      Bereiche
                    </p>
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="font-mono text-2xl font-black text-white sm:text-3xl">
                      9
                    </p>
                    <p className="mt-1 text-[10px] font-extrabold uppercase tracking-widest text-white/90">
                      Teilleistungen
                    </p>
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="text-xl font-black leading-tight tracking-tight text-white sm:text-2xl">
                      Rottweil
                    </p>
                    <p className="mt-1 text-[10px] font-extrabold uppercase tracking-widest text-white/90">
                      Einsatzgebiet
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2 — the section field, one step lighter than the ground. */}
      <section className="relative bg-brand-teal">
        <FloatingDecorations gridOpacity="opacity-10" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-14 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <nav
            aria-label="Leistungsbereiche"
            className="grid border-y border-white/20 sm:grid-cols-3"
          >
            {servicesData.map((service, index) => (
              <Reveal
                key={service.id}
                delay={index * 100}
                className={
                  index > 0
                    ? "border-t border-white/15 sm:border-l sm:border-t-0"
                    : ""
                }
              >
                <Link
                  href={`#${service.slug}`}
                  className="group flex h-full flex-col gap-3 py-6 transition-colors hover:bg-brand-ink/25 sm:px-6"
                >
                  <span className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-black tracking-wider text-white/90 transition-colors group-hover:text-white">
                      {service.number}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-white/90 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-lg font-extrabold leading-snug tracking-tight text-white">
                    {service.title}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
                    {service.category}
                  </span>
                </Link>
              </Reveal>
            ))}
          </nav>

          <div className="mt-4">
            {servicesData.map((service) => (
              <section
                key={service.id}
                id={service.slug}
                className="relative scroll-mt-28 border-b border-white/15 py-16 sm:py-20 lg:py-24"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                  <span className="absolute -right-4 -top-10 select-none font-mono text-[9rem] font-black leading-none text-white/[0.05] sm:text-[13rem]">
                    {service.number}
                  </span>
                </div>

                <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                      <Reveal as="div" delay={0} className="flex items-center gap-3">
                        <span className="font-mono text-sm font-black text-white/90">
                          {service.number}
                        </span>
                        <Rule tone="strong" width="w-10" delay={80} />
                        <span className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                          {service.category}
                        </span>
                      </Reveal>

                      <Reveal
                        as="h2"
                        delay={120}
                        className="mt-5 text-3xl font-black leading-tight tracking-tight text-white hyphens-auto break-words sm:text-4xl lg:text-5xl"
                      >
                        {service.title}
                      </Reveal>

                      <Reveal
                        as="p"
                        delay={180}
                        className="mt-4 text-sm font-medium leading-relaxed text-white/90 sm:text-base"
                      >
                        {service.subtitle}
                      </Reveal>

                      <Reveal delay={240}>
                        <Link
                          href={`/leistungen/${service.slug}`}
                          className="group mt-7 inline-flex min-h-11 items-center gap-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:text-white/80 sm:text-sm"
                        >
                          <span className="border-b border-white pb-0.5 group-hover:border-white/60">
                            Bereich im Detail
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </Reveal>
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <Reveal
                      as="div"
                      delay={0}
                      className="mb-4 flex items-center justify-between gap-6 border-b border-white/20 pb-4"
                    >
                      <h3 className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                        Leistungen im Überblick
                      </h3>
                      <span className="font-mono text-xs font-black text-white/90">
                        {service.subServices.length} Teilleistungen
                      </span>
                    </Reveal>

                    <div className="grid gap-3">
                      {service.subServices.map((sub, index) => (
                        <Reveal key={sub.id} delay={100 + index * 100}>
                          <Link
                            href={`/leistungen/${service.slug}/${sub.slug}`}
                            className="group grid h-full grid-cols-[auto_1fr_auto] items-start gap-4 rounded-2xl border border-white/20 bg-brand-ink/25 p-5 transition-colors hover:border-white/40 hover:bg-brand-ink/35 sm:gap-6 sm:p-6"
                          >
                            <span className="mt-1 font-mono text-xs font-black tracking-wider text-white/90 transition-colors group-hover:text-white">
                              {service.number}.{index + 1}
                            </span>

                            <div className="min-w-0">
                              <h4 className="text-lg font-extrabold leading-snug tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1 sm:text-xl">
                                {sub.title}
                              </h4>
                              <p className="mt-2 max-w-2xl text-sm font-medium leading-relaxed text-white/90">
                                {sub.shortDesc}
                              </p>
                            </div>

                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-brand-ink/40 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-brand-teal">
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </span>
                          </Link>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2b — a flat index of every sub-service, for later structuring. */}
      <section className="relative border-y border-white/15 bg-brand-deep">
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <Reveal as="div" className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                Alle Teilleistungen
              </p>
              <Rule tone="strong" width="w-16" delay={80} className="mt-3" />
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Alle Teilleistungen im Überblick
              </h2>
            </div>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-white/90">
              Neun Teilleistungen, einzeln anfragbar. Umfang und Intervalle stimmen wir
              mit Ihnen ab.
            </p>
          </Reveal>

          <Reveal variant="plate" delay={120}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {servicesData.flatMap((service) =>
                service.subServices.map((sub) => (
                  <Link
                    key={sub.id}
                    href={`/leistungen/${service.slug}/${sub.slug}`}
                    className="group flex h-full min-h-[11rem] flex-col justify-between gap-4 rounded-2xl border border-white/20 bg-brand-ink/35 p-5 backdrop-blur-md transition-colors duration-300 hover:border-white/45 hover:bg-brand-ink/45"
                  >
                    <div className="flex flex-col gap-3">
                      <span className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                        {service.title}
                      </span>
                      <span className="text-lg font-extrabold leading-snug tracking-tight text-white">
                        {sub.title}
                      </span>
                      <span className="text-sm font-medium leading-relaxed text-white/90">
                        {sub.shortDesc}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/90 transition-colors group-hover:text-white">
                      <span className="border-b border-white/40 pb-0.5 group-hover:border-white/80">
                        Teilleistung ansehen
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Band 3 — the deeper band that closes the page. */}
      <section className="relative border-t border-white/15 bg-brand-deep">
        <FloatingDecorations gridOpacity="opacity-10" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <Reveal variant="plate" delay={0}>
            <GlassCard withShine withSparkle className="p-8 sm:p-10 lg:p-12">
              <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                <div>
                  <p className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                    Individuelle Abstimmung
                  </p>
                  <Rule tone="strong" width="w-16" delay={80} className="mt-4" />

                  <h2 className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                    Welcher Leistungsumfang passt zu Ihrem Objekt?
                  </h2>

                  <Reveal
                    as="p"
                    delay={160}
                    className="mt-5 max-w-2xl text-sm font-medium leading-relaxed text-white/90 sm:text-base"
                  >
                    Sagen Sie uns, welche Bereiche gepflegt werden sollen und in
                    welchen Abständen. Den Rest stimmen wir gemeinsam ab.
                  </Reveal>
                </div>

                <Reveal delay={200}>
                  <Button href="/kontakt" variant="solid" size="lg" withArrow>
                    Unverbindlich anfragen
                  </Button>
                </Reveal>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
