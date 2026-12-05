import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { servicesData } from "@/config/services";
import { pageMetadata } from "@/config/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, graph, serviceSchema } from "@/lib/schema";
import {
  Badge,
  Button,
  FloatingDecorations,
  GlassCard,
  Reveal,
  Rule,
} from "@/components/ui";
import {
  ServiceCta,
  ServiceFaqs,
  ServiceSections,
} from "@/components/services/content";
import { ResponsiveImage } from "@/components/ui/responsive-image";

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

  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/leistungen/${slug}`,
    image: `/img/og/${service.slug}.jpg`,
    imageAlt: service.subtitle,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) notFound();

  const imageFirst = service.imagePosition === "left";

  const breadcrumbs = [
    { name: "Start", path: "/" },
    { name: "Leistungen", path: "/leistungen" },
    { name: service.title, path: `/leistungen/${service.slug}` },
  ];

  return (
    <main className="relative min-h-screen w-full bg-brand-deep text-white">
      <JsonLd
        id="page-schema"
        data={graph([
          breadcrumbSchema(breadcrumbs),
          serviceSchema({
            name: service.title,
            description: service.metaDescription,
            path: `/leistungen/${service.slug}`,
          }),
        ])}
      />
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
              <span className="inline-flex items-center gap-2">
                <Link
                  href="/leistungen"
                  className="inline-block py-1 transition-colors hover:text-white"
                >
                  Leistungen
                </Link>
                <ChevronRight
                  className="h-3.5 w-3.5 text-white/90"
                  aria-hidden="true"
                />
              </span>
              <span className="text-white/95">{service.title}</span>
            </nav>
          </Reveal>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div
              className={`flex min-w-0 flex-col gap-6 lg:col-span-7 ${
                imageFirst ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <Reveal as="div" delay={80}>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="glass" size="md">
                    {service.category}
                  </Badge>
                </div>
              </Reveal>

              <Reveal
                as="h1"
                delay={140}
                className="max-w-3xl text-5xl font-black leading-[1.08] tracking-tight text-white hyphens-auto break-words sm:text-6xl lg:text-7xl"
              >
                {service.heroTitle}
              </Reveal>

              <Reveal
                as="p"
                delay={200}
                className="max-w-2xl text-lg font-bold leading-relaxed text-white/95 sm:text-xl"
              >
                {service.subtitle}
              </Reveal>

              <div className="flex max-w-2xl flex-col gap-4">
                {service.intro.map((paragraph, index) => (
                  <Reveal
                    key={paragraph}
                    as="p"
                    delay={260 + index * 90}
                    className="text-sm font-medium leading-relaxed text-white/90 sm:text-base"
                  >
                    {paragraph}
                  </Reveal>
                ))}
              </div>

              <Reveal delay={340} className="flex flex-wrap gap-3 pt-1">
                <Button href="/kontakt" variant="solid" size="lg" withArrow>
                  Unverbindlich anfragen
                </Button>
                <Button href="#leistungen" variant="glass" size="lg">
                  {service.subServices.length} Teilleistungen
                </Button>
              </Reveal>
            </div>

            <div
              className={`relative min-w-0 lg:col-span-5 ${
                imageFirst ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <Reveal variant="plate" delay={220}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/25 shadow-2xl">
                  <ResponsiveImage
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-[center_-19px]"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 via-brand-ink/15 to-transparent" />

                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-white/75">
                      Hauptleistung
                    </p>
                    <p className="max-w-[11rem] text-right text-xs font-bold leading-snug text-white/90">
                      {service.subServices.length} Teilleistungen
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2 — the section field carries the content. */}
      <section className="relative bg-brand-ink">
        <FloatingDecorations gridOpacity="opacity-10" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-14 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <section id="leistungen" className="scroll-mt-28">
            <Reveal
              as="div"
              delay={0}
              className="mb-8 flex flex-col gap-3 border-b border-white/20 pb-6 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <p className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                  Leistungen im Überblick
                </p>
                <Rule tone="strong" width="w-16" delay={80} className="mt-4" />
                <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Drei Teilleistungen, individuell abstimmbar
                </h2>
              </div>
              <p className="max-w-md text-sm font-medium leading-relaxed text-white/90">
                Jede Teilleistung richten wir an Ihren Bedarf und an die
                Gegebenheiten vor Ort aus.
              </p>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-3">
              {service.subServices.map((sub) => (
                <Reveal key={sub.id} delay={100} className="h-full">
                  <GlassCard
                    withShine
                    withSparkle={false}
                    className="flex h-full flex-col overflow-hidden p-0"
                    contentClassName="flex flex-1 flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/20">
                      <ResponsiveImage
                        src={sub.imageSrc}
                        alt={sub.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-[center_-19px] transition-transform duration-700 ease-out hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/55 via-transparent to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-4 border-b border-white/20 pb-3">
                        <ArrowRight
                          className="h-4 w-4 text-white/90"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-4 text-lg font-extrabold leading-snug tracking-tight text-white">
                        {sub.title}
                      </h3>

                      <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-white/90">
                        {sub.shortDesc}
                      </p>

                      <Link
                        href={`/leistungen/${service.slug}/${sub.slug}`}
                        className="group mt-5 inline-flex min-h-11 items-center gap-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:text-white/80"
                      >
                        <span className="border-b border-white pb-0.5 group-hover:border-white/60">
                          Teilleistung ansehen
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>                    </div>
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          </section>

          <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12 lg:pt-4">
            <aside className="min-w-0 lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <Reveal as="div" delay={0}>
                  <p className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                    Auf dieser Seite
                  </p>
                  <Rule tone="strong" width="w-16" delay={80} className="mt-4" />
                </Reveal>
                <nav
                  aria-label="Auf dieser Seite"
                  className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:flex-nowrap"
                >
                  {service.sections.map((section, index) => (
                    <Reveal key={section.id} delay={100 + index * 70}>
                      <a
                        href={`#${section.id}`}
                        className="block min-h-11 rounded-xl border border-white/20 bg-brand-ink/25 px-3 py-2 text-xs font-semibold leading-snug text-white/90 transition-colors hover:border-white/40 hover:bg-brand-ink/35 hover:text-white"
                      >
                        {section.title}
                      </a>
                    </Reveal>
                  ))}
                </nav>
              </div>
            </aside>

            <div className="min-w-0 lg:col-span-9">
              <ServiceSections sections={service.sections} />
            </div>
          </div>
        </div>
      </section>

      {/* Band 3 — the deeper band closes the route. */}
      <section className="relative border-t border-white/15 bg-brand-deep">
        <FloatingDecorations gridOpacity="opacity-10" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-14 px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <ServiceFaqs
            faqs={service.faqs}
            title={`Häufige Fragen zur ${service.title}`}
          />

          <ServiceCta cta={service.cta} />

          <Reveal delay={0}>
            <Link
              href="/leistungen"
              className="group inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-white/90 transition-colors hover:text-white"
            >
              <ChevronRight
                className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Zurück zu allen Leistungen</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
