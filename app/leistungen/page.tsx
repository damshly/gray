import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { servicesData } from "@/config/services";
import { siteConfig } from "@/config/site";
import { Badge, Button, FloatingDecorations } from "@/components/ui";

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
    <main className="relative min-h-screen w-full bg-brand-teal text-white">
      <FloatingDecorations />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-36 sm:px-12 lg:px-20">
        <nav
          aria-label="Breadcrumb"
          className="mb-10 flex items-center gap-2 text-xs font-medium text-white/70"
        >
          <Link href="/" className="transition-colors hover:text-white">
            Start
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
          <span className="text-white/95">Leistungen</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Badge variant="glass" size="md">
              Unsere Leistungen
            </Badge>

            <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Unsere Leistungen im Überblick
            </h1>

            <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-white/90 sm:text-lg">
              Unterhalts- & Gebäudereinigung, Glas- & Fassadenreinigung sowie
              Grund- & Spezialreinigung – mit individuell abgestimmten
              Leistungen für Rottweil und Umgebung.
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="grid grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/20 bg-white/5">
              <div className="p-4 sm:p-5">
                <p className="font-mono text-2xl font-black text-white sm:text-3xl">
                  3
                </p>
                <p className="mt-1 text-[10px] font-extrabold uppercase tracking-widest text-white/60">
                  Bereiche
                </p>
              </div>
              <div className="p-4 sm:p-5">
                <p className="font-mono text-2xl font-black text-white sm:text-3xl">
                  9
                </p>
                <p className="mt-1 text-[10px] font-extrabold uppercase tracking-widest text-white/60">
                  Teilleistungen
                </p>
              </div>
              <div className="p-4 sm:p-5">
                <p className="font-mono text-2xl font-black text-white sm:text-3xl">
                  01
                </p>
                <p className="mt-1 text-[10px] font-extrabold uppercase tracking-widest text-white/60">
                  <span className="sm:hidden">Kontakt</span>
                  <span className="hidden sm:inline">Ansprechpartner</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <nav
          aria-label="Leistungsbereiche"
          className="mt-14 grid border-y border-white/20 sm:grid-cols-3"
        >
          {servicesData.map((service, index) => (
            <Link
              key={service.id}
              href={`#${service.slug}`}
              className={`group flex flex-col gap-3 py-6 transition-colors hover:bg-white/5 sm:px-6 ${
                index > 0 ? "border-t border-white/15 sm:border-l sm:border-t-0" : ""
              }`}
            >
              <span className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs font-black tracking-wider text-white/45 transition-colors group-hover:text-white/80">
                  {service.number}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-white/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </span>
              <span className="text-lg font-extrabold leading-snug tracking-tight text-white">
                {service.title}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-white/55">
                {service.category}
              </span>
            </Link>
          ))}
        </nav>

        <div className="mt-4">
          {servicesData.map((service) => (
            <section
              key={service.id}
              id={service.slug}
              className="relative scroll-mt-28 border-b border-white/20 py-16 sm:py-20 lg:py-24"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <span className="absolute -right-4 -top-10 select-none font-mono text-[9rem] font-black leading-none text-white/[0.035] sm:text-[13rem]">
                  {service.number}
                </span>
              </div>

              <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-28">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-black text-white/45">
                        {service.number}
                      </span>
                      <span className="h-px w-10 bg-white/25" aria-hidden="true" />
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                        {service.category}
                      </span>
                    </div>

                    <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
                      {service.title}
                    </h2>

                    <p className="mt-4 text-sm font-medium leading-relaxed text-white/85 sm:text-base">
                      {service.subtitle}
                    </p>

                    <Link
                      href={`/leistungen/${service.slug}`}
                      className="group mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:text-white/80 sm:text-sm"
                    >
                      <span className="border-b border-white pb-0.5 group-hover:border-white/60">
                        Bereich im Detail
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="mb-2 flex items-center justify-between gap-6 border-b border-white/20 pb-4">
                    <h3 className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                      Leistungen im Überblick
                    </h3>
                    <span className="font-mono text-xs font-black text-white/35">
                      3 Teilleistungen
                    </span>
                  </div>

                  <div>
                    {service.subServices.map((sub, index) => (
                      <Link
                        key={sub.id}
                        href={`/leistungen/${service.slug}/${sub.slug}`}
                        className="group grid grid-cols-[auto_1fr_auto] gap-4 border-b border-white/15 py-6 transition-colors last:border-b-0 hover:bg-white/[0.04] sm:gap-6 sm:py-7"
                      >
                        <span className="mt-1 font-mono text-xs font-black tracking-wider text-white/35 transition-colors group-hover:text-white/70">
                          {service.number}.{index + 1}
                        </span>

                        <div className="min-w-0">
                          <h4 className="text-lg font-extrabold leading-snug tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1 sm:text-xl">
                            {sub.title}
                          </h4>
                          <p className="mt-2 max-w-2xl text-sm font-medium leading-relaxed text-white/80">
                            {sub.shortDesc}
                          </p>
                        </div>

                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/70 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-brand-teal">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        <section className="relative mt-16 overflow-hidden rounded-3xl border border-white/25 bg-white/10 p-8 shadow-2xl backdrop-blur-md sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                Individuelle Abstimmung
              </p>
              <h2 className="mt-3 max-w-2xl text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                Welcher Leistungsumfang passt zu Ihrem Objekt?
              </h2>
              <p className="mt-4 max-w-2xl text-sm font-medium leading-relaxed text-white/85 sm:text-base">
                Wir besprechen mit Ihnen, welche Bereiche gereinigt werden
                sollen, welche Aufgaben wichtig sind und in welchen Abständen
                die Reinigung erfolgen soll.
              </p>
            </div>

            <Button href="/#kontakt" variant="solid" size="lg" withArrow>
              Unverbindlich anfragen
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
