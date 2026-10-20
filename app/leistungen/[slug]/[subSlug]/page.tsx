import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { servicesData } from "@/config/services";
import { Badge, Button, FloatingDecorations } from "@/components/ui";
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
    <main className="relative min-h-screen w-full bg-brand-teal text-white">
      <FloatingDecorations />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-16 px-6 pb-24 pt-36 sm:px-12 lg:gap-20 lg:px-20">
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
          <span className="inline-flex items-center gap-2">
            <Link
              href="/leistungen"
              className="transition-colors hover:text-white"
            >
              Leistungen
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 text-white/40"
              aria-hidden="true"
            />
          </span>
          <span className="inline-flex items-center gap-2">
            <Link
              href={`/leistungen/${service.slug}`}
              className="transition-colors hover:text-white"
            >
              {service.title}
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 text-white/40"
              aria-hidden="true"
            />
          </span>
          <span className="text-white/95">{sub.title}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="glass" size="sm">
                {service.number}.{service.subServices.findIndex((ss) => ss.id === sub.id) + 1}
              </Badge>
              <Badge variant="glass" size="sm">
                {service.title}
              </Badge>
            </div>

            <h1 className="max-w-4xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {sub.heroTitle}
            </h1>

            <p className="max-w-2xl text-lg font-bold leading-relaxed text-white/95 sm:text-xl">
              {sub.subtitle}
            </p>

            <div className="flex max-w-2xl flex-col gap-4">
              {sub.intro.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm font-medium leading-relaxed text-white/85 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button href="/#kontakt" variant="glass" size="lg" withArrow>
                Unverbindlich anfragen
              </Button>
              <Button
                href={`/leistungen/${service.slug}`}
                variant="outline"
                size="lg"
              >
                Alle Teilleistungen
              </Button>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-3xl border border-white/20 bg-white/5 p-6 backdrop-blur-sm lg:sticky lg:top-28">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                Hauptleistung
              </p>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-sm font-black tracking-wider text-white/40">
                    {service.number}
                  </p>
                  <h2 className="mt-2 text-xl font-extrabold leading-snug tracking-tight text-white">
                    {service.title}
                  </h2>
                </div>
                <ArrowRight
                  className="mt-1 h-4 w-4 shrink-0 text-white/30"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-3 text-sm font-medium leading-relaxed text-white/80">
                {service.subtitle}
              </p>

              <Link
                href={`/leistungen/${service.slug}`}
                className="group mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:text-white/80"
              >
                <span className="border-b border-white pb-0.5 group-hover:border-white/60">
                  Bereich ansehen
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <div className="mt-6 border-t border-white/15 pt-5">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                  Weitere Teilleistungen
                </p>
                <div className="mt-3 flex flex-col">
                  {otherSubs.map((other) => (
                    <Link
                      key={other.id}
                      href={`/leistungen/${service.slug}/${other.slug}`}
                      className="group flex items-start justify-between gap-4 border-t border-white/10 py-3 first:border-t-0 first:pt-0"
                    >
                      <span className="text-sm font-semibold leading-snug text-white/85 transition-colors group-hover:text-white">
                        {other.title}
                      </span>
                      <ArrowRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/30 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-white/70"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                Auf dieser Seite
              </p>
              <nav
                aria-label="Auf dieser Seite"
                className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:flex-nowrap"
              >
                {sub.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold leading-snug text-white/75 transition-colors hover:border-white/35 hover:bg-white/10 hover:text-white"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-9">
            <ServiceSections sections={sub.sections} />
          </div>
        </div>

        <ServiceFaqs faqs={sub.faqs} />

        <ServiceCta cta={sub.cta} />

        <Link
          href={`/leistungen/${service.slug}`}
          className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-white/80 transition-colors hover:text-white"
        >
          <ChevronRight
            className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>Zurück zu {service.title}</span>
        </Link>
      </div>
    </main>
  );
}
