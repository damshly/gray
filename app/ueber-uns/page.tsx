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
  Reveal,
  Rule,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Über uns | MK Reinigung Rottweil",
  description:
    "MK Reinigung in Rottweil und Umgebung: Umfang, Intervalle und Terminplanung stimmen wir mit Ihnen ab, für Gewerbe und Privatkunden.",
  openGraph: {
    title: "Über uns | MK Reinigung Rottweil",
    description:
      "MK Reinigung in Rottweil und Umgebung. Wir putzen so, wie Ihre Räume genutzt werden, und stimmen den Umfang mit Ihnen ab.",
    url: "/ueber-uns",
    siteName: siteConfig.name,
  },
};

const principles = [
  {
    title: "Räume verstehen",
    description:
      "Wir schauen darauf, wie Ihre Räume genutzt werden und welche Flächen dabei besonders beansprucht sind.",
  },
  {
    title: "Umfang abstimmen",
    description:
      "Aus dieser Nutzung ergibt sich, welche Bereiche wie oft gepflegt werden.",
  },
  {
    title: "Klare Absprachen",
    description:
      "Was gereinigt wird und in welchem Rhythmus, steht vor Beginn fest.",
  },
];

const values = [
  {
    title: "Reinigung nach Nutzung",
    description:
      "Wie Ihre Räume genutzt werden, entscheidet mit darüber, was wie oft gereinigt wird.",
  },
  {
    title: "Klare Absprachen",
    description:
      "Was wir übernehmen, wie wir vorgehen und wann wir kommen, klären wir vor Beginn.",
  },
  {
    title: "Gründlich, ohne unnötigen Aufwand",
    description:
      "Eine gute Reinigung muss nicht kompliziert sein. Wir putzen dort gründlich, wo es auf Sauberkeit und Hygiene ankommt.",
  },
  {
    title: "Regional für Sie da",
    description:
      "MK Reinigung ist in Rottweil und Umgebung tätig. Die Wege zu Ihrem Objekt bleiben kurz, die Abstimmung direkt.",
  },
  {
    title: "Persönlicher Ansprechpartner",
    description:
      "Sie müssen nicht jedes Mal neu erklären, worum es geht. Wir sprechen direkt und zuverlässig mit Ihnen.",
  },
  {
    title: "Reinigung passend zum Objekt",
    description:
      "Büro, Praxis und Gewerbeobjekt brauchen jeweils einen anderen Plan. Wir stimmen unsere Leistungen auf Ihren Bedarf ab.",
  },
];

export default function UeberUnsPage() {
  return (
    <main className="relative min-h-screen w-full bg-brand-deep text-white">
      {/* Band 1 — the opener sits on the darkest level. */}
      <section className="relative border-b border-white/15 bg-brand-ink pt-32 pb-14 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <FloatingDecorations />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
          <Reveal delay={0}>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-white/90"
            >
              <span className="inline-flex items-center gap-2">
                <Link href="/" className="inline-block py-1 transition-colors hover:text-white">
                  Start
                </Link>
                <ChevronRight
                  className="h-3.5 w-3.5 text-white/90"
                  aria-hidden="true"
                />
              </span>
              <span className="text-white/95">Über uns</span>
            </nav>
          </Reveal>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <Badge variant="glass" size="md">
                  Über uns
                </Badge>
              </Reveal>

              <Reveal
                as="h1"
                delay={140}
                className="mt-5 max-w-3xl text-5xl font-black leading-[1.08] tracking-tight text-white hyphens-auto break-words sm:text-6xl lg:text-7xl"
              >
                Wir putzen so, wie Sie Ihre Räume nutzen.
              </Reveal>

              <Reveal
                as="p"
                delay={200}
                className="mt-5 text-lg font-bold leading-relaxed text-white/95 sm:text-xl"
              >
                MK Reinigung arbeitet in Rottweil und Umgebung.
              </Reveal>

              <Reveal
                as="p"
                delay={260}
                className="mt-6 max-w-2xl text-sm font-medium leading-relaxed text-white/90 sm:text-base"
              >
                Wir achten darauf, wie Ihre Räume genutzt werden und welche
                Flächen besonders beansprucht sind. Daraus leiten wir ab, was wie
                oft gereinigt wird und mit welchem Verfahren.
              </Reveal>

              <Reveal delay={320} className="mt-8 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/25 bg-brand-ink/25 px-3 py-1.5 text-[12px] font-bold uppercase tracking-wider text-white/90">
                  Gewerbe &amp; Privatkunden
                </span>
                <span className="rounded-full border border-white/25 bg-brand-ink/25 px-3 py-1.5 text-[12px] font-bold uppercase tracking-wider text-white/90">
                  Rottweil &amp; Umgebung
                </span>
              </Reveal>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
              <Reveal variant="plate" delay={220}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/25 shadow-2xl lg:aspect-[4/5]">
                  <Image
                    src="/about-team.jpg"
                    alt="Reinigungskraft bei der Bodenreinigung in einem modernen Bürogebäude"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/70 via-transparent to-transparent" />
                </div>
              </Reveal>

              <Reveal delay={300}>
                <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-white/25 bg-brand-ink/40 p-4 shadow-2xl backdrop-blur-md">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-brand-ink/40">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-mono text-lg font-black leading-tight">
                      Rottweil
                    </span>
                    <span className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                      und Umgebung
                    </span>
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2 — the section field. */}
      <section className="relative bg-brand-teal">
        <FloatingDecorations gridOpacity="opacity-10" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div>
                <Reveal as="div" delay={0} className="flex items-center gap-3">
                  <span className="font-mono text-sm font-black text-white/90">
                    01
                  </span>
                  <Rule tone="strong" width="w-10" delay={80} />
                  <span className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                    Unser Anspruch
                  </span>
                </Reveal>

                <Reveal
                  as="h2"
                  delay={120}
                  className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
                >
                  Eine Reinigung muss im Alltag funktionieren
                </Reveal>

                <div className="mt-5 flex flex-col gap-4 text-sm font-medium leading-relaxed text-white/90 sm:text-base">
                  <Reveal as="p" delay={120}>
                    Wir arbeiten für Gewerbe- und Privatkunden in Rottweil und
                    Umgebung und übernehmen sowohl regelmäßige Reinigungen als
                    auch einzelne intensive Reinigungsarbeiten.
                  </Reveal>
                  <Reveal
                    as="p"
                    delay={200}
                    className="border-l-2 border-white/50 pl-4 font-bold text-white"
                  >
                    Gründlich und passend zu Ihren Räumlichkeiten.
                  </Reveal>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
              {principles.map((principle, index) => (
                <Reveal key={principle.title} delay={100 + index * 110} className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-white/20 bg-brand-ink/25 p-5 shadow-lg backdrop-blur-md">
                    <span className="font-mono text-xs font-black tracking-wider text-white/90">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 text-base font-extrabold leading-snug tracking-tight text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-white/90">
                      {principle.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 3 — one step deeper. */}
      <section className="relative border-t border-white/15 bg-brand-deep">
        <FloatingDecorations gridOpacity="opacity-10" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <Reveal
            as="div"
            delay={0}
            className="flex flex-col gap-3 border-b border-white/20 pb-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-black text-white/90">
                  02
                </span>
                <Rule tone="strong" width="w-10" delay={80} />
                <span className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                  Zusammenarbeit
                </span>
              </div>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Was Ihnen bei MK Reinigung wichtig sein darf
              </h2>
            </div>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-white/90">
              Sechs Punkte, die unsere Zusammenarbeit prägen.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={100 + index * 90} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-white/20 bg-brand-ink/25 p-6 shadow-lg backdrop-blur-md transition-colors duration-300 hover:border-white/40 hover:bg-brand-ink/35">
                  <span className="font-mono text-xs font-black tracking-wider text-white/90">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold leading-snug tracking-tight text-white">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-white/90">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 4 — back to the section field. */}
      <section className="relative border-t border-white/15 bg-brand-teal">
        <FloatingDecorations gridOpacity="opacity-10" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Reveal as="div" delay={0}>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-black text-white/90">
                    03
                  </span>
                  <Rule tone="strong" width="w-10" delay={80} />
                  <span className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                    Region
                  </span>
                </div>

                <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Reinigung in Rottweil und Umgebung
                </h2>
              </Reveal>

              <div className="mt-5 flex max-w-2xl flex-col gap-4 text-sm font-medium leading-relaxed text-white/90 sm:text-base">
                <Reveal as="p" delay={120}>
                  MK Reinigung ist Ihr Ansprechpartner für Reinigungsleistungen
                  in Rottweil und der näheren Umgebung.
                </Reveal>
                <Reveal as="p" delay={200}>
                  Ob Büro, Glasflächen, Grundreinigung oder die Reinigung nach
                  Bauarbeiten: Wir übernehmen regelmäßige Aufträge und einzelne
                  intensive Arbeiten.
                </Reveal>
                <Reveal as="p" delay={280}>
                  Weil wir regional arbeiten, bleibt die Abstimmung direkt.
                </Reveal>
                <Reveal as="p" delay={360}>
                  Ob Ihr Objekt in unserem Einsatzgebiet liegt, klären wir
                  gemeinsam. Nennen Sie uns einfach den Standort und die
                  gewünschte Reinigungsleistung.
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Reveal variant="plate" delay={200}>
                <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-brand-ink/25 p-8 backdrop-blur-sm">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10"
                  />

                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-brand-ink/40">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <p className="mt-6 font-mono text-4xl font-black leading-none tracking-tight text-white sm:text-5xl">
                    Rottweil
                  </p>
                  <p className="mt-2 text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                    und Umgebung
                  </p>

                  <div className="mt-7 border-t border-white/20 pt-5">
                    <p className="text-sm font-semibold leading-relaxed text-white/90">
                      Ob Ihr Standort zu unserem Einsatzgebiet gehört, klären wir
                      mit Ihnen.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Band 5 — the deeper band that closes the route. */}
      <section className="relative border-t border-white/15 bg-brand-deep">
        <FloatingDecorations gridOpacity="opacity-10" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <Reveal variant="plate" delay={0}>
            <GlassCard withShine withSparkle className="p-8 sm:p-10 lg:p-12">
              <div className="grid gap-7 lg:grid-cols-[minmax(0,1.2fr)_auto] lg:items-end">
                <div>
                  <p className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                    Nächster Schritt
                  </p>
                  <Rule tone="strong" width="w-16" delay={80} className="mt-4" />

                  <h2 className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                    Ihr Objekt soll wieder richtig gepflegt aussehen?
                  </h2>

                  <Reveal
                    as="p"
                    delay={160}
                    className="mt-5 max-w-2xl text-sm font-medium leading-relaxed text-white/90 sm:text-base"
                  >
                    Sprechen Sie mit uns über Ihren Bedarf, ob regelmäßig,
                    einmalig oder nach Bauarbeiten.
                  </Reveal>

                  <Reveal
                    as="p"
                    delay={220}
                    className="mt-4 text-sm font-bold leading-relaxed text-white"
                  >
                    MK Reinigung in Rottweil und Umgebung.
                  </Reveal>
                </div>

                <Reveal delay={200} className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Button href="/kontakt" variant="solid" size="lg" withArrow>
                    Unverbindliches Angebot anfragen
                  </Button>
                  <Button href="/leistungen" variant="glass" size="lg">
                    Leistungen ansehen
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
