import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Label, Plate, Reveal } from "@/components/ui";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: `Datenschutzerklärung | ${siteConfig.name}`,
  description: `Datenschutzerklärung der ${siteConfig.name}.`,
};

export default function DatenschutzPage() {
  return (
    <main className="w-full flex-1 bg-porcelain">
      <section className="on-dark bg-cobalt-900 text-white">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-28 sm:px-12 sm:pb-16 lg:px-20 lg:pb-20 lg:pt-32">
          <Link
            href="/"
            className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-cobalt-300 transition-colors duration-300 hover:text-white"
          >
            <ChevronRight
              className="h-3.5 w-3.5 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Zurück zur Startseite</span>
          </Link>

          <div className="mt-10 max-w-3xl">
            <Reveal as="div">
              <Label tone="onDark" dash>
                Rechtliche Hinweise
              </Label>
            </Reveal>

            <Reveal
              as="h1"
              delay={80}
              className="type-display mt-6 text-[clamp(2.4rem,5.4vw,4.5rem)] text-white"
            >
              Datenschutzerklärung
            </Reveal>

            <Reveal
              as="span"
              variant="rule"
              delay={140}
              className="mt-8 block h-px w-20 bg-brass-400"
            />
          </div>
        </div>

        <div className="h-px w-full bg-brass-400" aria-hidden="true" />
      </section>

      <section className="bg-porcelain">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-12 sm:pb-24 lg:px-20 lg:pb-32">
          <Plate tone="light" className="max-w-3xl p-8 sm:p-12">
            <p className="label-engraved text-ink-muted">Rechtliche Hinweise</p>
            <p className="type-headline mt-4 text-2xl text-ink">
              Inhalt folgt in Kürze.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
              Die rechtlichen Inhalte werden nach Freigabe durch den Kunden
              ergänzt.
            </p>
          </Plate>
        </div>
      </section>
    </main>
  );
}
