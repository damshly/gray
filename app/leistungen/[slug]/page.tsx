import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { servicesData } from "@/config/services";
import {
  Button,
  ImagePlate,
  Label,
  Plate,
  Reveal,
  SectionHeader,
} from "@/components/ui";
import {
  ServiceCta,
  ServiceFaqs,
  ServiceSections,
} from "@/components/services/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `/leistungen/${slug}`,
      images: [{ url: service.imageSrc }],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <main className="w-full flex-1 bg-porcelain">
      {/* ── Dark band: badge, headline, lead, photograph ──────────── */}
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
            <Link href="/leistungen" className="transition-colors hover:text-white">
              Leistungen
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-cobalt-300/50" aria-hidden="true" />
            <span className="text-white">{service.title}</span>
          </nav>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <Reveal as="div" className="flex flex-wrap items-center gap-4">
                <Label tone="onDark" dash>
                  {service.category}
                </Label>
              </Reveal>

              <Reveal
                as="h1"
                delay={80}
                className="type-display mt-6 max-w-3xl hyphens-auto break-words text-[clamp(2rem,4.4vw,3.5rem)] text-white"
              >
                {service.heroTitle}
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
                {service.subtitle}
              </Reveal>

              <div className="mt-7 flex max-w-2xl flex-col gap-4">
                {service.intro.map((paragraph, index) => (
                  <Reveal
                    as="p"
                    key={paragraph}
                    delay={220 + index * 80}
                    className="text-sm leading-relaxed text-cobalt-100 sm:text-base"
                  >
                    {paragraph}
                  </Reveal>
                ))}
              </div>

              <Reveal as="div" delay={320} className="mt-9 flex flex-wrap gap-3">
                <Button href="/kontakt" variant="brass" size="lg" withArrow>
                  Unverbindlich anfragen
                </Button>
                <Button href="#leistungen" variant="outline-dark" size="lg">
                  3 Teilleistungen
                </Button>
              </Reveal>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <Reveal as="div" variant="plate" delay={160}>
                <ImagePlate
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  ratio="4/3"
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
          <section id="leistungen" className="scroll-mt-28">
            <SectionHeader
              label="Leistungen im Überblick"
              title="Drei Teilleistungen, individuell abstimmbar"
              description="Wählen Sie die passende Teilleistung oder besprechen Sie den Umfang direkt mit uns."
            />

            <div className="mt-14 border-t border-rule">
              {service.subServices.map((sub, index) => (
                <Reveal
                  as="article"
                  key={sub.id}
                  delay={index * 100}
                  className="grid gap-5 border-b border-rule py-9 lg:grid-cols-12 lg:gap-12"
                >
                  <div className="lg:col-span-4">
                    <span aria-hidden="true" className="block h-px w-8 bg-brass-400" />
                    <h3 className="type-title mt-3 text-xl text-ink">{sub.title}</h3>
                  </div>

                  <div className="lg:col-span-6">
                    <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
                      {sub.shortDesc}
                    </p>
                  </div>

                  <div className="lg:col-span-2 lg:flex lg:items-start lg:justify-end">
                    <Link
                      href={`/leistungen/${service.slug}/${sub.slug}`}
                      className="group inline-flex min-h-[44px] items-center gap-2"
                    >
                      <span className="label-engraved border-b border-ink/30 pb-1 text-ink transition-colors duration-300 group-hover:border-brass-600 group-hover:text-brass-600">
                        Teilleistung ansehen
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-brass-600 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <Plate tone="light" className="p-6">
                  <p className="label-engraved text-ink-muted">Auf dieser Seite</p>

                  <nav
                    aria-label="Auf dieser Seite"
                    className="mt-4 flex flex-col border-t border-rule"
                  >
                    {service.sections.map((section) => (
                      <a
                        key={section.id}
                        href={`#${section.id}`}
                        className="flex min-h-[44px] items-center gap-3 border-b border-rule py-3 text-sm leading-snug text-ink-soft transition-colors duration-300 hover:text-ink"
                      >
                        <span className="h-px w-3 shrink-0 bg-brass-400" aria-hidden="true" />
                        <span>{section.title}</span>
                      </a>
                    ))}
                  </nav>
                </Plate>
              </div>
            </aside>

            <div className="lg:col-span-9">
              <ServiceSections sections={service.sections} />
            </div>
          </div>

          <div className="mt-20">
            <ServiceFaqs
              faqs={service.faqs}
              title={`Häufige Fragen zur ${service.title}`}
            />
          </div>

          <div className="mt-16">
            <ServiceCta cta={service.cta} />
          </div>

          <div className="mt-12">
            <Link
              href="/leistungen"
              className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink-soft transition-colors duration-300 hover:text-ink"
            >
              <ChevronRight
                className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Zurück zu allen Leistungen</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
