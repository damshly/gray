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

  return pageMetadata({
    title: sub.metaTitle,
    description: sub.metaDescription,
    path: `/leistungen/${slug}/${subSlug}`,
    image: `/img/og/${sub.slug}.jpg`,
    imageAlt: sub.subtitle,
  });
}

export default async function SubServicePage({ params }: Props) {
  const { slug, subSlug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  const sub = service?.subServices.find((ss) => ss.slug === subSlug);
  if (!service || !sub) notFound();

  const otherSubs = service.subServices.filter((ss) => ss.slug !== subSlug);

  const breadcrumbs = [
    { name: "Start", path: "/" },
    { name: "Leistungen", path: "/leistungen" },
    { name: service.title, path: `/leistungen/${service.slug}` },
    { name: sub.title, path: `/leistungen/${service.slug}/${sub.slug}` },
  ];

  return (
    <main className="relative min-h-screen w-full bg-brand-deep text-white">
      <JsonLd
        id="page-schema"
        data={graph([
          breadcrumbSchema(breadcrumbs),
          serviceSchema({
            name: sub.title,
            description: sub.metaDescription,
            path: `/leistungen/${service.slug}/${sub.slug}`,
            parentPath: `/leistungen/${service.slug}`,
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
              <span className="inline-flex items-center gap-2">
                <Link
                  href={`/leistungen/${service.slug}`}
                  className="inline-block py-1 transition-colors hover:text-white"
                >
                  {service.title}
                </Link>
                <ChevronRight
                  className="h-3.5 w-3.5 text-white/90"
                  aria-hidden="true"
                />
              </span>
              <span className="text-white/95">{sub.title}</span>
            </nav>
          </Reveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex min-w-0 flex-col gap-6 lg:col-span-8">
              <Reveal as="div" delay={80}>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="glass" size="sm">
                    {service.title}
                  </Badge>
                </div>
              </Reveal>

              <Reveal
                as="div"
                delay={120}
                className="overflow-hidden rounded-3xl border border-white/25 shadow-2xl"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <ResponsiveImage
                    src={sub.imageSrc}
                    alt={sub.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    priority
                    className="object-cover object-[center_-19px] transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/60 via-transparent to-transparent" />
                </div>
              </Reveal>

              <Reveal
                as="h1"
                delay={140}
                className="max-w-4xl text-5xl font-black leading-[1.08] tracking-tight text-white hyphens-auto break-words sm:text-6xl lg:text-7xl"
              >
                {sub.heroTitle}
              </Reveal>

              <Reveal
                as="p"
                delay={200}
                className="max-w-2xl text-lg font-bold leading-relaxed text-white/95 sm:text-xl"
              >
                {sub.subtitle}
              </Reveal>

              <div className="flex max-w-2xl flex-col gap-4">
                {sub.intro.map((paragraph, index) => (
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
                <Button
                  href={`/leistungen/${service.slug}`}
                  variant="glass"
                  size="lg"
                >
                  Alle Teilleistungen
                </Button>
              </Reveal>
            </div>

            <aside className="min-w-0 lg:col-span-4">
              <Reveal variant="plate" delay={200}>
                <div className="rounded-3xl border border-white/20 bg-brand-ink/25 p-6 backdrop-blur-sm lg:sticky lg:top-28">
                  <p className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                    Hauptleistung
                  </p>

                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h2 className="mt-2 text-xl font-extrabold leading-snug tracking-tight text-white">
                        {service.title}
                      </h2>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-white/90"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-3 text-sm font-medium leading-relaxed text-white/90">
                    {service.subtitle}
                  </p>

                  <Link
                    href={`/leistungen/${service.slug}`}
                    className="group mt-5 inline-flex min-h-11 items-center gap-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:text-white/80"
                  >
                    <span className="border-b border-white pb-0.5 group-hover:border-white/60">
                      Bereich ansehen
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <div className="mt-6 border-t border-white/20 pt-5">
                    <p className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
                      Weitere Teilleistungen
                    </p>
                    <div className="mt-3 flex flex-col gap-2">
                      {otherSubs.map((other, index) => (
                        <Reveal key={other.id} delay={100 + index * 90}>
                          <Link
                            href={`/leistungen/${service.slug}/${other.slug}`}
                            className="group flex min-h-11 items-start justify-between gap-4 rounded-xl border border-white/20 bg-brand-ink/25 px-3 py-2.5 transition-colors hover:border-white/40 hover:bg-brand-ink/35"
                          >
                            <span className="text-sm font-semibold leading-snug text-white/90 transition-colors group-hover:text-white">
                              {other.title}
                            </span>
                            <ArrowRight
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/90 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-white"
                              aria-hidden="true"
                            />
                          </Link>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* Band 2 — the section field carries the content. */}
      <section className="relative bg-brand-ink">
        <FloatingDecorations gridOpacity="opacity-10" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-14 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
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
                  {sub.sections.map((section, index) => (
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
              <ServiceSections sections={sub.sections} />
            </div>
          </div>
        </div>
      </section>

      {/* Band 3 — the deeper band closes the route. */}
      <section className="relative border-t border-white/15 bg-brand-deep">
        <FloatingDecorations gridOpacity="opacity-10" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-14 px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <ServiceFaqs faqs={sub.faqs} />

          <ServiceCta cta={sub.cta} />

          <Reveal delay={0}>
            <Link
              href={`/leistungen/${service.slug}`}
              className="group inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-white/90 transition-colors hover:text-white"
            >
              <ChevronRight
                className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Zurück zu {service.title}</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
