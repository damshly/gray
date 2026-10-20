import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  Badge,
  Button,
  FloatingDecorations,
  GlassCard,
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
    <main className="relative min-h-screen w-full bg-brand-teal text-white">
      <FloatingDecorations />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-36 sm:px-12 lg:px-20">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-white/70"
        >
          <span className="inline-flex items-center gap-2">
            <Link href="/" className="transition-colors hover:text-white">
              Start
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 text-white/40"
              aria-hidden="true"
            />
          </span>
          <span className="text-white/95">Über uns</span>
        </nav>

        <section className="grid items-center gap-12 pb-16 pt-10 lg:grid-cols-12 lg:gap-16 lg:pb-24 lg:pt-14">
          <div className="lg:col-span-7">
            <Badge variant="glass" size="md">
              Über uns
            </Badge>

            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Reinigung ist mehr als nur Sauberkeit
            </h1>

            <p className="mt-5 text-lg font-bold leading-relaxed text-white/95 sm:text-xl">
              Ein sauberer Raum soll sich auch so anfühlen.
            </p>

            <p className="mt-6 max-w-2xl text-sm font-medium leading-relaxed text-white/85 sm:text-base">
              Deshalb schaut MK Reinigung nicht nur auf sichtbare
              Verschmutzungen. Wir achten darauf, wie Räume genutzt werden,
              welche Flächen besonders beansprucht sind und welche Reinigung
              langfristig zu Ihrem Objekt passt.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white/75">
                Gewerbe & Privatkunden
              </span>
              <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white/75">
                Rottweil & Umgebung
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/25 shadow-2xl lg:aspect-[4/5]">
              <Image
                src="/about-team.jpg"
                alt="Reinigungskraft bei der Bodenreinigung in einem modernen Bürogebäude"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/65 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-white/25 bg-white/10 p-4 shadow-2xl backdrop-blur-md">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="font-mono text-lg font-black leading-tight">
                  Rottweil
                </span>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/70">
                  und Umgebung
                </span>
              </span>
            </div>
          </div>
        </section>

        <section className="border-t border-white/15 py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-black text-white/45">
                  01
                </span>
                <span className="h-px w-10 bg-white/25" aria-hidden="true" />
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                  Unser Anspruch
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
                Eine Reinigung muss im Alltag funktionieren
              </h2>

              <div className="mt-5 flex flex-col gap-4 text-sm font-medium leading-relaxed text-white/85 sm:text-base">
                <p>
                  Wir arbeiten für Gewerbe- und Privatkunden in Rottweil und
                  Umgebung und übernehmen sowohl regelmäßige Reinigungen als
                  auch einzelne intensive Reinigungsarbeiten.
                </p>
                <p className="border-l-2 border-white/30 pl-4 font-bold text-white">
                  Zuverlässig, gründlich und passend zu Ihren Räumlichkeiten.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
              {principles.map((principle, index) => (
                <div
                  key={principle.title}
                  className="flex flex-col rounded-2xl border border-white/15 bg-brand-teal/85 p-5 shadow-lg backdrop-blur-md"
                >
                  <span className="font-mono text-xs font-black tracking-wider text-white/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-base font-extrabold leading-snug tracking-tight text-white">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-white/80">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/15 py-16 lg:py-20">
          <div className="flex flex-col gap-3 border-b border-white/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-black text-white/45">
                  02
                </span>
                <span className="h-px w-10 bg-white/25" aria-hidden="true" />
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                  Zusammenarbeit
                </span>
              </div>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
                Was Ihnen bei MK Reinigung wichtig sein darf
              </h2>
            </div>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-white/70">
              Sechs Punkte, die unsere Zusammenarbeit prägen.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="group flex h-full flex-col rounded-2xl border border-white/15 bg-brand-teal/85 p-6 shadow-lg backdrop-blur-md transition-colors duration-300 hover:border-white/30 hover:bg-brand-teal/95"
              >
                <span className="font-mono text-xs font-black tracking-wider text-white/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-extrabold leading-snug tracking-tight text-white">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-white/80">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-white/15 py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-black text-white/45">
                  03
                </span>
                <span className="h-px w-10 bg-white/25" aria-hidden="true" />
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                  Region
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
                Reinigung in Rottweil und Umgebung
              </h2>

              <div className="mt-5 flex max-w-2xl flex-col gap-4 text-sm font-medium leading-relaxed text-white/85 sm:text-base">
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
                  sind? Fragen Sie einfach an. Teilen Sie uns Ihren Standort und
                  die gewünschte Reinigungsleistung mit – wir klären gemeinsam,
                  ob Ihr Objekt in unserem Einsatzgebiet liegt.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/5 p-8 backdrop-blur-sm">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10"
                />

                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </span>

                <p className="mt-6 font-mono text-4xl font-black leading-none tracking-tight text-white sm:text-5xl">
                  Rottweil
                </p>
                <p className="mt-2 text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                  und Umgebung
                </p>

                <div className="mt-7 border-t border-white/15 pt-5">
                  <p className="text-sm font-semibold leading-relaxed text-white/85">
                    Ob Ihr Standort zu unserem Einsatzgebiet gehört, klären wir
                    gerne direkt mit Ihnen.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pt-4">
          <GlassCard withShine withSparkle className="p-8 sm:p-10 lg:p-12">
            <div className="grid gap-7 lg:grid-cols-[minmax(0,1.2fr)_auto] lg:items-end">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                  Nächster Schritt
                </p>
                <h2 className="mt-3 max-w-2xl text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                  Ihr Objekt soll wieder richtig gepflegt aussehen?
                </h2>

                <p className="mt-4 max-w-2xl text-sm font-medium leading-relaxed text-white/85 sm:text-base">
                  Ob regelmäßige Reinigung, saubere Fenster oder eine intensive
                  Grund- und Baureinigung: Sprechen Sie mit uns über Ihren
                  konkreten Bedarf.
                </p>

                <p className="mt-4 text-sm font-bold leading-relaxed text-white/95">
                  MK Reinigung in Rottweil – persönlich abgestimmt und passend
                  zu Ihrem Objekt.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button href="/#kontakt" variant="solid" size="lg" withArrow>
                  Unverbindliches Angebot anfragen
                </Button>
                <Button href="/leistungen" variant="outline" size="lg">
                  Leistungen ansehen
                </Button>
              </div>
            </div>
          </GlassCard>
        </section>
      </div>
    </main>
  );
}
