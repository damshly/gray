import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  Button,
  ImagePlate,
  Label,
  Plate,
  Reveal,
  SectionHeader,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Über uns | MK Reinigung Rottweil",
  description:
    "MK Reinigung in Rottweil und Umgebung: Reinigung mit Blick auf Ihr Objekt, klare Absprachen und individuelle Lösungen für Gewerbe- und Privatkunden.",
  openGraph: {
    title: "Über uns | MK Reinigung Rottweil",
    description:
      "MK Reinigung in Rottweil und Umgebung: Reinigung mit Blick auf Ihr Objekt, klare Absprachen und individuelle Lösungen.",
    url: "/ueber-uns",
    siteName: siteConfig.name,
  },
};

const principles = [
  {
    title: "Räume verstehen",
    description:
      "Wir schauen nicht nur auf die Fläche, sondern darauf, wie Ihre Räume genutzt werden.",
  },
  {
    title: "Umfang abstimmen",
    description:
      "Daraus ergibt sich ein Reinigungsumfang, der zu Ihrem Objekt passt.",
  },
  {
    title: "Klare Absprachen",
    description:
      "Was gereinigt wird, wann die Reinigung stattfindet und welche Bereiche besonders berücksichtigt werden sollen, wird vorab gemeinsam besprochen.",
  },
];

const values = [
  {
    title: "Reinigung mit Blick auf Ihr Objekt",
    description:
      "Wir schauen nicht nur auf die Fläche, sondern darauf, wie Ihre Räume genutzt werden. Daraus ergibt sich ein Reinigungsumfang, der zu Ihrem Objekt passt.",
  },
  {
    title: "Klare Absprachen",
    description:
      "Was gereinigt wird, wann die Reinigung stattfindet und welche Bereiche besonders berücksichtigt werden sollen, wird vorab gemeinsam besprochen.",
  },
  {
    title: "Gründlich, ohne unnötigen Aufwand",
    description:
      "Eine gute Reinigung muss nicht kompliziert sein. Wir konzentrieren uns auf die Bereiche, die für Sauberkeit, Hygiene und den gepflegten Eindruck Ihrer Räume entscheidend sind.",
  },
  {
    title: "Regional für Sie da",
    description:
      "MK Reinigung ist in Rottweil und Umgebung tätig. Kurze Wege und eine direkte Abstimmung machen die Zusammenarbeit unkompliziert.",
  },
  {
    title: "Persönlicher Ansprechpartner",
    description:
      "Sie sollen nicht jedes Mal erklären müssen, worum es geht. Wir legen Wert auf eine direkte und verlässliche Kommunikation.",
  },
  {
    title: "Individuelle Reinigung statt Standardpaket",
    description:
      "Nicht jedes Büro, jede Praxis und jedes Gewerbeobjekt braucht denselben Reinigungsplan. Deshalb stimmen wir unsere Leistungen individuell auf Ihren Bedarf ab.",
  },
];

export default function UeberUnsPage() {
  return (
    <main className="w-full flex-1 bg-porcelain">
      {/* ── Dark band: headline, lead, photograph ─────────────────── */}
      <section className="on-dark bg-cobalt-900 text-white">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-28 sm:px-12 sm:pb-16 lg:px-20 lg:pb-20 lg:pt-32">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-cobalt-300"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Start
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-cobalt-300/50" aria-hidden="true" />
            <span className="text-white">Über uns</span>
          </nav>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <Reveal as="div">
                <Label tone="onDark" dash>
                  Über uns
                </Label>
              </Reveal>

              <Reveal
                as="h1"
                delay={80}
                className="type-display mt-6 max-w-3xl text-[clamp(2.4rem,5.4vw,4.5rem)] text-white"
              >
                Reinigung ist mehr als nur Sauberkeit
              </Reveal>

              <Reveal
                as="span"
                variant="rule"
                delay={140}
                className="mt-8 block h-px w-20 bg-brass-400"
              />

              <Reveal
                as="p"
                delay={180}
                className="mt-7 max-w-2xl text-lg font-medium leading-relaxed text-cobalt-100 sm:text-xl"
              >
                Ein sauberer Raum soll sich auch so anfühlen.
              </Reveal>

              <Reveal
                as="p"
                delay={220}
                className="mt-6 max-w-2xl text-sm leading-relaxed text-cobalt-100 sm:text-base"
              >
                Deshalb schaut MK Reinigung nicht nur auf sichtbare
                Verschmutzungen. Wir achten darauf, wie Räume genutzt werden,
                welche Flächen besonders beansprucht sind und welche Reinigung
                langfristig zu Ihrem Objekt passt.
              </Reveal>

              <div className="mt-9 flex flex-col gap-3 border-t border-white/15 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3">
                <span className="label-engraved flex items-center gap-3 text-cobalt-100">
                  <span aria-hidden="true" className="h-px w-5 bg-brass-400" />
                  Gewerbe &amp; Privatkunden
                </span>
                <span className="label-engraved flex items-center gap-3 text-cobalt-100">
                  <span aria-hidden="true" className="h-px w-5 bg-brass-400" />
                  Rottweil &amp; Umgebung
                </span>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <Reveal as="div" variant="plate" delay={160}>
                <ImagePlate
                  src="/about-team.jpg"
                  alt="Reinigungskraft bei der Bodenreinigung in einem modernen Bürogebäude"
                  ratio="4/5"
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </Reveal>
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-brass-400" aria-hidden="true" />
      </section>

      {/* ── Light body ────────────────────────────────────────────── */}
      <section className="bg-porcelain">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 sm:px-12 sm:pb-32 lg:px-20 lg:pb-36">
          {/* 01 — Anspruch */}
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeader
                label="Unser Anspruch"
                title="Eine Reinigung muss im Alltag funktionieren"
              />

              <div className="mt-8 flex flex-col gap-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                <p>
                  Wir arbeiten für Gewerbe- und Privatkunden in Rottweil und
                  Umgebung und übernehmen sowohl regelmäßige Reinigungen als
                  auch einzelne intensive Reinigungsarbeiten.
                </p>
                <p className="border-l-2 border-brass-400 pl-4 font-semibold text-ink">
                  Zuverlässig, gründlich und passend zu Ihren Räumlichkeiten.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
                {principles.map((principle, index) => (
                  <Reveal
                    as="div"
                    key={principle.title}
                    delay={index * 100}
                    className="border-t border-rule pt-5"
                  >
                    <span aria-hidden="true" className="block h-px w-8 bg-brass-400" />
                    <h3 className="type-title mt-3 text-base text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {principle.description}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* 02 — Zusammenarbeit */}
          <div className="mt-20 border-t border-rule pt-16 sm:mt-24 sm:pt-20">
            <SectionHeader
              label="Zusammenarbeit"
              title="Was Ihnen bei MK Reinigung wichtig sein darf"
              description="Sechs Punkte, die unsere Zusammenarbeit prägen."
            />

            <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((value, index) => (
                <Reveal
                  as="div"
                  key={value.title}
                  delay={index * 80}
                  className="border-t border-rule pt-5"
                >
                  <span aria-hidden="true" className="block h-px w-8 bg-brass-400" />
                  <h3 className="type-title mt-3 text-lg text-ink">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {value.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* 03 — Region */}
          <div className="mt-20 border-t border-rule pt-16 sm:mt-24 sm:pt-20">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <SectionHeader
                  label="Region"
                  title="Reinigung in Rottweil und Umgebung"
                />

                <div className="mt-8 flex max-w-2xl flex-col gap-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                  <p>
                    MK Reinigung ist Ihr Ansprechpartner für
                    Reinigungsleistungen in Rottweil und der näheren Umgebung.
                  </p>
                  <p>
                    Ob regelmäßige Büroreinigung, saubere Glasflächen, eine
                    gründliche Grundreinigung oder die Reinigung nach
                    Bauarbeiten: Wir unterstützen Privatkunden und Unternehmen
                    mit passenden Reinigungslösungen.
                  </p>
                  <p>
                    Unser regionaler Fokus ermöglicht eine direkte Abstimmung und
                    kurze Wege.
                  </p>
                  <p>
                    Sie sind nicht sicher, ob wir für Ihren Standort zuständig
                    sind? Fragen Sie einfach an. Teilen Sie uns Ihren Standort
                    und die gewünschte Reinigungsleistung mit – wir klären
                    gemeinsam, ob Ihr Objekt in unserem Einsatzgebiet liegt.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Plate tone="light" className="p-8">
                  <span className="flex h-11 w-11 items-center justify-center border border-rule text-brass-600">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <p className="tnum mt-6 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                    Rottweil
                  </p>
                  <p className="mt-2 label-engraved text-ink-muted">und Umgebung</p>

                  <p className="mt-7 border-t border-rule pt-5 text-sm leading-relaxed text-ink-soft">
                    Ob Ihr Standort zu unserem Einsatzgebiet gehört, klären wir
                    gerne direkt mit Ihnen.
                  </p>
                </Plate>
              </div>
            </div>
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
                    Nächster Schritt
                  </Label>
                </Reveal>

                <Reveal
                  as="h2"
                  delay={80}
                  className="type-headline mt-5 max-w-2xl text-[clamp(1.75rem,3.1vw,2.75rem)] text-white"
                >
                  Ihr Objekt soll wieder richtig gepflegt aussehen?
                </Reveal>

                <Reveal
                  as="p"
                  delay={140}
                  className="mt-5 max-w-2xl text-base leading-relaxed text-cobalt-100"
                >
                  Ob regelmäßige Reinigung, saubere Fenster oder eine intensive
                  Grund- und Baureinigung: Sprechen Sie mit uns über Ihren
                  konkreten Bedarf.
                </Reveal>

                <Reveal
                  as="p"
                  delay={200}
                  className="mt-4 max-w-2xl text-sm font-semibold leading-relaxed text-brass-300"
                >
                  MK Reinigung in Rottweil – persönlich abgestimmt und passend
                  zu Ihrem Objekt.
                </Reveal>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <Button href="/kontakt" variant="brass" size="lg" withArrow>
                  Unverbindliches Angebot anfragen
                </Button>
                <Button href="/leistungen" variant="outline-dark" size="lg">
                  Leistungen ansehen
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
