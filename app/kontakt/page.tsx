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
import { Badge, Button, FloatingDecorations } from "@/components/ui";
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
    <main className="relative min-h-screen w-full bg-brand-teal text-white">
      <FloatingDecorations className="opacity-30" />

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
          <span className="text-white/95">Kontakt</span>
        </nav>

        <section className="grid gap-10 pb-16 pt-10 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-24 lg:pt-14">
          <div className="lg:col-span-8">
            <Badge variant="glass" size="md">
              Kontakt
            </Badge>

            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Kontakt aufnehmen
            </h1>

            <p className="mt-5 max-w-2xl text-lg font-bold leading-relaxed text-white/95 sm:text-xl">
              Sprechen Sie mit uns über Ihr Objekt und den passenden
              Reinigungsumfang.
            </p>

            <p className="mt-5 max-w-2xl text-sm font-medium leading-relaxed text-white/85 sm:text-base">
              Ob regelmäßige Reinigung, saubere Fenster oder eine intensive
              Grund- und Spezialreinigung: Teilen Sie uns Ihren Bedarf mit. Wir
              besprechen gemeinsam, welche Leistung zu Ihrem Objekt in Rottweil
              und Umgebung passt.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href="#kontaktformular"
                variant="glass"
                size="lg"
                withArrow
              >
                Zum Kontaktformular
              </Button>
              <Button href="/leistungen" variant="outline" size="lg">
                Leistungen ansehen
              </Button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-brand-teal/85 p-6 shadow-2xl backdrop-blur-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/10"
              />

              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </span>

              <p className="mt-5 text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                Kontakt auf einen Blick
              </p>
              <p className="mt-2 text-xl font-extrabold leading-snug tracking-tight text-white">
                Rottweil und Umgebung
              </p>
              <p className="mt-3 text-sm font-medium leading-relaxed text-white/80">
                Unverbindlich anfragen – wir stimmen den Leistungsumfang
                persönlich mit Ihnen ab.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-white/15 py-16 lg:py-20">
          <div className="mb-8 grid gap-3 border-b border-white/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                Adresse & Kontakt
              </p>
              <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
                So erreichen Sie uns
              </h2>
            </div>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-white/70">
              Rottweil und Umgebung. Die Karte zeigt den regionalen Schwerpunkt.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full rounded-3xl border border-white/20 bg-brand-teal/85 p-6 shadow-2xl backdrop-blur-md sm:p-8">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                  Kontaktdaten
                </p>
                <h3 className="mt-3 text-2xl font-black tracking-tight text-white">
                  MK Reinigung
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-white/80">
                  Reinigungsservice in Rottweil und Umgebung.
                </p>

                <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
                  {contactRows.map(({ icon: Icon, label, value, hint }) => (
                    <div key={label} className="flex items-start gap-4 py-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                        <Icon
                          className="h-4 w-4 text-white/75"
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <p className="text-[10px] font-extrabold uppercase tracking-widest text-white/55">
                          {label}
                        </p>
                        <p className="mt-1 text-sm font-bold leading-snug text-white">
                          {value}
                        </p>
                        <p className="mt-0.5 text-xs font-medium leading-relaxed text-white/60">
                          {hint}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-xs font-medium leading-relaxed text-white/55">
                  Die direkten Kontaktdaten werden nach Freigabe durch den
                  Kunden ergänzt.
                </p>

                <Button
                  href="#kontaktformular"
                  variant="glass"
                  size="md"
                  withArrow
                  className="mt-4 w-full"
                >
                  Anfrage stellen
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative min-h-[380px] overflow-hidden rounded-3xl border border-white/20 bg-white/5 shadow-2xl sm:min-h-[460px] lg:h-full">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-brand-teal/95"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
                  <MapPin className="relative h-8 w-8 text-white/30" />
                  <p className="relative text-[11px] font-extrabold uppercase tracking-widest text-white/35">
                    Karte wird geladen …
                  </p>
                </div>

                <iframe
                  title="Karte von Rottweil und Umgebung"
                  src={mapSrc}
                  className="absolute inset-0 z-10 h-full w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <div className="pointer-events-none absolute left-4 top-4 z-20 rounded-xl border border-white/25 bg-brand-teal/90 px-3 py-2 shadow-lg backdrop-blur-md">
                  <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-white/85">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Rottweil & Umgebung
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs font-medium text-white/55">
                Karte:{" "}
                <a
                  href="https://www.openstreetmap.org/?mlat=48.167&mlon=8.627#map=13/48.167/8.627"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  OpenStreetMap
                </a>
              </p>
            </div>
          </div>
        </section>

        <section
          id="kontaktformular"
          className="scroll-mt-28 border-t border-white/15 py-16 lg:py-20"
        >
          <div className="mb-8 grid gap-3 border-b border-white/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                Kontaktformular
              </p>
              <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
                Unverbindlich anfragen
              </h2>
            </div>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-white/70">
              Teilen Sie uns Ihren Bedarf mit. Wir melden uns persönlich bei
              Ihnen.
            </p>
          </div>

          <div className="rounded-3xl border border-white/20 bg-brand-teal/85 p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:p-10">
            <ContactForm />
          </div>
        </section>
      </div>
    </main>
  );
}
