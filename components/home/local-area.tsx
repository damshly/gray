import Image from "next/image";
import { siteConfig } from "@/config/site";
import {
  Badge,
  Button,
  FloatingDecorations,
} from "@/components/ui";

/**
 * Local SEO section (STARTSEITE section 9). The town list is only rendered
 * when the client confirms the actual service area — see the open question in
 * HANDOFF.md. Until then the section stays regional without naming towns.
 */
export default function LocalArea() {
  return (
    <section
      id="einsatzgebiet"
      className="relative z-20 w-full overflow-hidden bg-brand-teal pt-24 pb-24 text-white backdrop-blur-xl sm:pb-32 lg:pb-36"
    >
      <FloatingDecorations density="sparse" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-12 lg:grid-cols-12 lg:gap-16 lg:px-20">
        {/* Media */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/30 shadow-2xl lg:col-span-6">
          <Image
            src="/services-1.jpg"
            alt={`Reinigungsteam von ${siteConfig.name} im Einsatz in Rottweil und Umgebung`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/50 via-transparent to-transparent" />
        </div>

        {/* Copy */}
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <Badge variant="glass" size="md">
            Einsatzgebiet
          </Badge>

          <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Reinigung in Rottweil und Umgebung
          </h2>

          <p className="text-sm font-medium leading-relaxed text-white/85 sm:text-base">
            MK Reinigung ist Ihr Ansprechpartner für Reinigungsleistungen in{" "}
            <strong className="font-extrabold text-white">
              Rottweil und der näheren Umgebung
            </strong>
            .
          </p>

          <p className="text-sm font-medium leading-relaxed text-white/85 sm:text-base">
            Ob regelmäßige Büroreinigung, saubere Glasflächen, eine gründliche
            Grundreinigung oder die Reinigung nach Bauarbeiten: Wir unterstützen
            Privatkunden und Unternehmen mit passenden Reinigungslösungen.
          </p>

          <p className="text-sm font-medium leading-relaxed text-white/85 sm:text-base">
            Unser regionaler Fokus ermöglicht eine direkte Abstimmung und kurze
            Wege.
          </p>

          <div className="rounded-2xl border border-white/20 bg-white/5 p-5 sm:p-6">
            <p className="text-sm font-extrabold leading-relaxed text-white sm:text-base">
              Sie sind nicht sicher, ob wir für Ihren Standort zuständig sind?
            </p>
            <p className="mt-2 text-sm font-medium leading-relaxed text-white/85">
              Fragen Sie einfach an. Teilen Sie uns Ihren Standort und die
              gewünschte Reinigungsleistung mit – wir klären gemeinsam, ob Ihr
              Objekt in unserem Einsatzgebiet liegt.
            </p>
          </div>

          <div className="pt-2">
            <Button href="/kontakt" variant="glass" size="lg" withArrow>
              Reinigung in Rottweil anfragen
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
