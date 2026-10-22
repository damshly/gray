import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button, Label, Plate, Reveal, SectionHeader } from "@/components/ui";
import ContactForm from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Kontakt | MK Reinigung Rottweil",
  description:
    "Kontakt zu MK Reinigung in Rottweil und Umgebung. Stellen Sie Ihre Anfrage unverbindlich über das Kontaktformular.",
  openGraph: {
    title: "Kontakt | MK Reinigung Rottweil",
    description:
      "Kontakt zu MK Reinigung in Rottweil und Umgebung. Stellen Sie Ihre Anfrage unverbindlich über das Kontaktformular.",
    url: "/kontakt",
    siteName: siteConfig.name,
  },
};

const mapSrc =
  "https://www.openstreetmap.org/export/embed.html?bbox=8.55%2C48.12%2C8.70%2C48.21&layer=mapnik&marker=48.167%2C8.627";

// Sobald Telefonnummer, E-Mail-Adresse und Geschäftsadresse vom Kunden
// bestätigt sind, werden hier die echten Werte eingetragen.
const contactRows = [
  {
    icon: MapPin,
    label: "Adresse",
    value: "Rottweil und Umgebung",
    hint: "Genaue Geschäftsadresse auf Anfrage",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "Auf Anfrage",
    hint: "Direkte Nummer wird ergänzt",
  },
  {
    icon: Mail,
    label: "E-Mail",
    value: "Kontaktformular",
    hint: "Direkte Adresse wird ergänzt",
  },
  {
    icon: Clock,
    label: "Erreichbarkeit",
    value: "Nach Vereinbarung",
    hint: "Anfragen jederzeit über das Formular",
  },
];

export default function KontaktPage() {
  return (
    <main className="w-full flex-1 bg-porcelain">
      {/* ── Dark band: headline, lead, contact plate ──────────────── */}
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
            <span className="text-white">Kontakt</span>
          </nav>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-8">
              <Reveal as="div">
                <Label tone="onDark" dash>
                  Kontakt
                </Label>
              </Reveal>

              <Reveal
                as="h1"
                delay={80}
                className="type-display mt-6 max-w-3xl text-[clamp(2.4rem,5.4vw,4.5rem)] text-white"
              >
                Kontakt aufnehmen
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
                Sprechen Sie mit uns über Ihr Objekt und den passenden
                Reinigungsumfang.
              </Reveal>

              <Reveal
                as="p"
                delay={220}
                className="mt-5 max-w-2xl text-sm leading-relaxed text-cobalt-100 sm:text-base"
              >
                Ob regelmäßige Reinigung, saubere Fenster oder eine intensive
                Grund- und Spezialreinigung: Teilen Sie uns Ihren Bedarf mit.
                Wir besprechen gemeinsam, welche Leistung zu Ihrem Objekt in
                Rottweil und Umgebung passt.
              </Reveal>

              <Reveal as="div" delay={300} className="mt-9 flex flex-wrap gap-3">
                <Button href="#kontaktformular" variant="brass" size="lg" withArrow>
                  Zum Kontaktformular
                </Button>
                <Button href="/leistungen" variant="outline-dark" size="lg">
                  Leistungen ansehen
                </Button>
              </Reveal>
            </div>

            <div className="min-w-0 lg:col-span-4">
              <Plate tone="dark" className="p-6">
                <span className="flex h-11 w-11 items-center justify-center border border-white/15 text-brass-300">
                  <MessageSquare className="h-5 w-5" aria-hidden="true" />
                </span>

                <p className="label-engraved mt-5 text-cobalt-300">
                  Kontakt auf einen Blick
                </p>
                <p className="type-title mt-2 text-xl text-white">
                  Rottweil und Umgebung
                </p>
                <p className="mt-3 text-sm leading-relaxed text-cobalt-100">
                  Unverbindlich anfragen – wir stimmen den Leistungsumfang
                  persönlich mit Ihnen ab.
                </p>
              </Plate>
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-brass-400" aria-hidden="true" />
      </section>

      {/* ── Light body: contact data, map, form ───────────────────── */}
      <section className="bg-porcelain">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 sm:px-12 sm:pb-32 lg:px-20 lg:pb-36">
          <SectionHeader
            label="Adresse & Kontakt"
            title="So erreichen Sie uns"
            description="Rottweil und Umgebung. Die Karte zeigt den regionalen Schwerpunkt."
          />

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Plate tone="light" className="p-6 sm:p-8">
                <p className="label-engraved text-ink-muted">Kontaktdaten</p>
                <h3 className="type-headline mt-3 text-2xl text-ink">
                  MK Reinigung
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  Reinigungsservice in Rottweil und Umgebung.
                </p>

                <dl className="mt-6 border-t border-rule">
                  {contactRows.map(({ icon: Icon, label, value, hint }) => (
                    <div
                      key={label}
                      className="flex items-start gap-4 border-b border-rule py-4"
                    >
                      <Icon
                        className="mt-1 h-4 w-4 shrink-0 text-brass-600"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="label-engraved text-ink-muted">{label}</dt>
                        <dd className="mt-1 text-sm font-semibold leading-snug text-ink">
                          {value}
                        </dd>
                        <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                          {hint}
                        </p>
                      </div>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 text-xs leading-relaxed text-ink-muted">
                  Die direkten Kontaktdaten werden nach Freigabe durch den
                  Kunden ergänzt.
                </p>

                <Button
                  href="#kontaktformular"
                  variant="solid"
                  size="md"
                  withArrow
                  className="mt-5 w-full"
                >
                  Anfrage stellen
                </Button>
              </Plate>
            </div>

            <div className="lg:col-span-7">
              <figure className="overflow-hidden rounded-[4px] border border-rule bg-porcelain-bright">
                <div className="relative min-h-[380px] bg-cobalt-800 sm:min-h-[460px]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-cobalt-800"
                  >
                    <MapPin className="h-6 w-6 text-brass-400" aria-hidden="true" />
                    <p className="label-engraved text-cobalt-300">
                      Karte wird geladen …
                    </p>
                  </div>

                  <iframe
                    title="Karte von Rottweil und Umgebung"
                    src={mapSrc}
                    className="absolute inset-0 z-10 h-full w-full border-0"
                    referrerPolicy="no-referrer-when-downgrade"
                    loading="lazy"
                  />
                </div>
              </figure>

              <p className="mt-3 text-xs text-ink-muted">
                Karte:{" "}
                <a
                  href="https://www.openstreetmap.org/?mlat=48.167&mlon=8.627#map=13/48.167/8.627"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                >
                  OpenStreetMap
                </a>
              </p>
            </div>
          </div>

          <section id="kontaktformular" className="mt-20 scroll-mt-28 sm:mt-24">
            <SectionHeader
              label="Kontaktformular"
              title="Unverbindlich anfragen"
              description="Teilen Sie uns Ihren Bedarf mit. Wir melden uns persönlich bei Ihnen."
            />

            <Plate tone="light" className="mt-12 p-6 sm:p-8 lg:p-10">
              <ContactForm />
            </Plate>
          </section>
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
                  Unverbindlich anfragen
                </Reveal>

                <Reveal
                  as="p"
                  delay={140}
                  className="mt-5 max-w-2xl text-base leading-relaxed text-cobalt-100"
                >
                  Teilen Sie uns Ihren Bedarf mit. Wir melden uns persönlich bei
                  Ihnen.
                </Reveal>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <Button href="#kontaktformular" variant="brass" size="lg" withArrow>
                  Zum Kontaktformular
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
