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
import { pageMetadata } from "@/config/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, graph } from "@/lib/schema";
import {
  Badge,
  Button,
  FloatingDecorations,
  Reveal,
  Rule,
} from "@/components/ui";
import ContactForm from "@/components/contact/contact-form";

export const metadata: Metadata = pageMetadata({
  title: "Kontakt & unverbindliche Anfrage Rottweil",
  description:
    "Kontakt zu MK Reinigung in Rottweil und Umgebung. Stellen Sie Ihre Anfrage unverbindlich über das Kontaktformular.",
  path: "/kontakt",
  imageAlt: "Kontakt zur MK Reinigung in Rottweil",
});

const breadcrumbs = [
  { name: "Start", path: "/" },
  { name: "Kontakt", path: "/kontakt" },
];

const mapSrc =
  "https://www.openstreetmap.org/export/embed.html?bbox=8.55%2C48.12%2C8.70%2C48.21&layer=mapnik&marker=48.167%2C8.627";

const contactRows = [
  {
    icon: MapPin,
    label: "Adresse",
    value: siteConfig.contact.address,
    hint: "78628 Rottweil",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: siteConfig.contact.phoneDisplay,
    hint: "Direkt erreichbar",
    href: `tel:${siteConfig.contact.phone}`,
  },
  {
    icon: Mail,
    label: "E-Mail",
    value: siteConfig.contact.email,
    hint: "Schreiben Sie uns direkt",
    href: `mailto:${siteConfig.contact.email}`,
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
    <main className="relative min-h-screen w-full bg-brand-deep text-white">
      <JsonLd id="breadcrumb" data={graph([breadcrumbSchema(breadcrumbs)])} />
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
              <span className="text-white/95">Kontakt</span>
            </nav>
          </Reveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              <Reveal delay={80}>
                <Badge variant="glass" size="md">
                  Kontakt
                </Badge>
              </Reveal>

              <Reveal
                as="h1"
                delay={140}
                className="mt-5 max-w-3xl text-5xl font-black leading-[1.08] tracking-tight text-white hyphens-auto break-words sm:text-6xl lg:text-7xl"
              >
                Kontakt aufnehmen
              </Reveal>

              <Reveal
                as="p"
                delay={200}
                className="mt-5 max-w-2xl text-lg font-bold leading-relaxed text-white/95 sm:text-xl"
              >
                Sprechen Sie mit uns über Ihr Objekt und den passenden
                Reinigungsumfang.
              </Reveal>

              <Reveal
                as="p"
                delay={260}
                className="mt-5 max-w-2xl text-sm font-medium leading-relaxed text-white/90 sm:text-base"
              >
                Teilen Sie uns Ihren Bedarf mit, ob regelmäßig oder einmalig. Wir
                besprechen gemeinsam, welche Leistung zu Ihrem Objekt passt.
              </Reveal>

              <Reveal delay={320} className="mt-8 flex flex-wrap gap-3">
                <Button
                  href="#kontaktformular"
                  variant="solid"
                  size="lg"
                  withArrow
                >
                  Zum Kontaktformular
                </Button>
                <Button href="/leistungen" variant="glass" size="lg">
                  Leistungen ansehen
                </Button>
              </Reveal>
            </div>

            <div className="lg:col-span-4">
              <Reveal variant="plate" delay={260}>
                <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-brand-ink/25 p-6 shadow-2xl backdrop-blur-md">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/10"
                  />

                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/25 bg-brand-ink/40">
                    <MessageSquare className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <p className="mt-5 text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                    Kontakt auf einen Blick
                  </p>
                  <p className="mt-2 text-xl font-extrabold leading-snug tracking-tight text-white">
                    Rottweil und Umgebung
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-white/90">
                    Unverbindlich anfragen. Wir stimmen den Leistungsumfang
                    persönlich mit Ihnen ab.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2 — the section field carries address and map. */}
      <section className="relative bg-brand-ink">
        <FloatingDecorations gridOpacity="opacity-10" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <Reveal
            as="div"
            delay={0}
            className="mb-8 grid gap-3 border-b border-white/20 pb-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                Adresse &amp; Kontakt
              </p>
              <Rule tone="strong" width="w-16" delay={80} className="mt-4" />
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                So erreichen Sie uns
              </h2>
            </div>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-white/90">
              Rottweil und Umgebung. Die Karte zeigt den regionalen Schwerpunkt.
            </p>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal variant="plate" delay={100} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-white/20 bg-brand-ink/25 p-6 shadow-2xl backdrop-blur-md sm:p-8">
                  <p className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                    Kontaktdaten
                  </p>
                  <h3 className="mt-3 text-2xl font-black tracking-tight text-white">
                    MK Reinigung
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-white/90">
                    Reinigungsservice in Rottweil und Umgebung.
                  </p>

                  <div className="mt-6 divide-y divide-white/15 border-y border-white/15">
                    {contactRows.map(({ icon: Icon, label, value, hint, href }, index) => (
                      <Reveal
                        key={label}
                        as="div"
                        delay={120 + index * 90}
                        className="flex items-start gap-4 py-4"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-brand-ink/40">
                          <Icon
                            className="h-4 w-4 text-white/80"
                            aria-hidden="true"
                          />
                        </span>
                        <div>
                          <p className="text-[10px] font-extrabold uppercase tracking-widest text-white/90">
                            {label}
                          </p>
                          <p className="mt-1 text-sm font-bold leading-snug text-white">
                            {href ? (
                              <a href={href} className="break-words underline-offset-4 hover:underline focus-visible:underline">
                                {value}
                              </a>
                            ) : value}
                          </p>
                          <p className="mt-0.5 text-xs font-medium leading-relaxed text-white/90">
                            {hint}
                          </p>
                        </div>
                      </Reveal>
                    ))}
                  </div>

                  <Reveal delay={480}>
                    <Button
                      href="#kontaktformular"
                      variant="solid"
                      size="md"
                      withArrow
                      className="mt-4 w-full"
                    >
                      Anfrage stellen
                    </Button>
                  </Reveal>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal variant="plate" delay={180} className="h-full">
                <div className="relative min-h-[380px] overflow-hidden rounded-3xl border border-white/20 bg-brand-ink/25 shadow-2xl sm:min-h-[460px] lg:h-full">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-brand-teal/95"
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
                    <MapPin className="relative h-8 w-8 text-white/90" aria-hidden="true" />
                    <p className="relative text-[12px] font-extrabold uppercase tracking-widest text-white/90">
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
                    <p className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Rottweil &amp; Umgebung
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={220}>
                <p className="mt-3 text-xs font-medium text-white/90">
                  Karte:{" "}
                  <a
                    href="https://www.openstreetmap.org/?mlat=48.167&mlon=8.627#map=13/48.167/8.627"
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                  >
                    OpenStreetMap
                  </a>
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Band 3 — the deeper band carries the form. */}
      <section
        id="kontaktformular"
        className="relative scroll-mt-28 border-t border-white/15 bg-brand-deep"
      >
        <FloatingDecorations gridOpacity="opacity-10" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <Reveal
            as="div"
            delay={0}
            className="mb-8 grid gap-3 border-b border-white/20 pb-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                Kontaktformular
              </p>
              <Rule tone="strong" width="w-16" delay={80} className="mt-4" />
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Unverbindlich anfragen
              </h2>
            </div>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-white/90">
              Teilen Sie uns Ihren Bedarf mit. Wir melden uns persönlich bei
              Ihnen.
            </p>
          </Reveal>

          <Reveal variant="plate" delay={120}>
            <div className="rounded-3xl border border-white/20 bg-brand-ink/25 p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
