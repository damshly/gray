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
} from "@/components/ui";
import {
  ServiceCta,
  ServiceFaqs,
  ServiceSections,
} from "@/components/services/content";

type Props = {
  params: Promise<{ slug: string; subSlug: string }>;
};

export async function generateStaticParams() {
  return servicesData.flatMap((service) =>
    service.subServices.map((sub) => ({
      slug: service.slug,
      subSlug: sub.slug,
    }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, subSlug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  const sub = service?.subServices.find((ss) => ss.slug === subSlug);
  if (!service || !sub) return {};

  return {
    title: sub.metaTitle,
    description: sub.metaDescription,
    openGraph: {
      title: sub.metaTitle,
      description: sub.metaDescription,
      url: `/leistungen/${slug}/${subSlug}`,
      images: [{ url: service.imageSrc }],
    },
  };
}

export default async function SubServicePage({ params }: Props) {
  const { slug, subSlug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  const sub = service?.subServices.find((ss) => ss.slug === subSlug);
  if (!service || !sub) notFound();

  const otherSubs = service.subServices.filter((ss) => ss.slug !== subSlug);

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
            <Link
              href={`/leistungen/${service.slug}`}
              className="transition-colors hover:text-white"
            >
              {service.title}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-cobalt-300/50" aria-hidden="true" />
            <span className="text-white">{sub.title}</span>
          </nav>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <Reveal as="div" className="flex flex-wrap items-center gap-4">
                <Label tone="onDark" dash>
                  {service.title}
                </Label>
              </Reveal>

              <Reveal
                as="h1"
                delay={80}
                className="type-display mt-6 max-w-3xl hyphens-auto break-words text-[clamp(1.9rem,4vw,3.25rem)] text-white"
              >
                {sub.heroTitle}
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
                {sub.subtitle}
              </Reveal>

              <div className="mt-7 flex max-w-2xl flex-col gap-4">
                {sub.intro.map((paragraph, index) => (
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
                <Button
                  href={`/leistungen/${service.slug}`}
                  variant="outline-dark"
                  size="lg"
                >
                  Alle Teilleistungen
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

      {/* ── Light body: parent plate, index, long read ─────────────── */}
      <section className="bg-porcelain">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 sm:px-12 sm:pb-32 lg:px-20 lg:pb-36">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-3">
              <div className="flex flex-col gap-8 lg:sticky lg:top-28">
                <Plate tone="light" className="p-6">
                  <p className="label-engraved text-ink-muted">Hauptleistung</p>
                  <span aria-hidden="true" className="mt-3 block h-px w-8 bg-brass-400" />
                  <h2 className="type-title mt-3 text-lg text-ink">{service.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {service.subtitle}
                  </p>

                  <Link
                    href={`/leistungen/${service.slug}`}
                    className="group mt-5 inline-flex min-h-[44px] items-center gap-2"
                  >
                    <span className="label-engraved border-b border-ink/30 pb-1 text-ink transition-colors duration-300 group-hover:border-brass-600 group-hover:text-brass-600">
                      Bereich ansehen
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-brass-600 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <div className="mt-6 border-t border-rule pt-5">
                    <p className="label-engraved text-ink-muted">
                      Weitere Teilleistungen
                    </p>
                    <nav
                      aria-label="Weitere Teilleistungen"
                      className="mt-3 flex flex-col border-t border-rule"
                    >
                      {otherSubs.map((other) => (
                        <Link
                          key={other.id}
                          href={`/leistungen/${service.slug}/${other.slug}`}
                          className="group flex min-h-[44px] items-center justify-between gap-3 border-b border-rule py-3 text-sm leading-snug text-ink-soft transition-colors duration-300 hover:text-ink"
                        >
                          <span>{other.title}</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-brass-600"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </nav>
                  </div>
                </Plate>

                <Plate tone="light" className="p-6">
                  <p className="label-engraved text-ink-muted">Auf dieser Seite</p>

                  <nav
                    aria-label="Auf dieser Seite"
                    className="mt-4 flex flex-col border-t border-rule"
                  >
                    {sub.sections.map((section) => (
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
              <ServiceSections sections={sub.sections} />
            </div>
          </div>

          <div className="mt-20">
            <ServiceFaqs faqs={sub.faqs} />
          </div>

          <div className="mt-16">
            <ServiceCta cta={sub.cta} />
          </div>

          <div className="mt-12">
            <Link
              href={`/leistungen/${service.slug}`}
              className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink-soft transition-colors duration-300 hover:text-ink"
            >
              <ChevronRight
                className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Zurück zu {service.title}</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
