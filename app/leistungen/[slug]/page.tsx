import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import { servicesData } from "@/config/services";
import { Badge, Button, FloatingDecorations, GlassCard } from "@/components/ui";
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

  const imageFirst = service.imagePosition === "left";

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
          <span className="text-white/95">{service.title}</span>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div
            className={`flex flex-col gap-6 lg:col-span-7 ${
              imageFirst ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="glass" size="md">
                  {service.category}
                </Badge>
                <span className="font-mono text-sm font-black tracking-widest text-white/45">
                  {service.number}
                </span>
              </div>

              <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {service.heroTitle}
              </h1>

              <p className="mt-5 max-w-2xl text-lg font-bold leading-relaxed text-white/95 sm:text-xl">
                {service.subtitle}
              </p>
            </div>

            <div className="flex max-w-2xl flex-col gap-4">
              {service.intro.map((paragraph) => (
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
              <Button href="#leistungen" variant="outline" size="lg">
                3 Teilleistungen
              </Button>
            </div>
          </div>

          <div
            className={`relative lg:col-span-5 ${
              imageFirst ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/25 shadow-2xl">
              <Image
                src={service.imageSrc}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/80 via-brand-teal/10 to-transparent" />

              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-white/65">
                    Hauptleistung
                  </p>
                  <p className="mt-1 font-mono text-3xl font-black leading-none text-white">
                    {service.number}
                  </p>
                </div>
                <p className="max-w-[11rem] text-right text-xs font-bold leading-snug text-white/85">
                  {service.subServices.length} Teilleistungen
                </p>
              </div>
            </div>
          </div>
        </div>

        <section id="leistungen" className="scroll-mt-28">
          <div className="mb-8 flex flex-col gap-3 border-b border-white/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                Leistungen im Überblick
              </p>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
                Drei Teilleistungen, individuell abstimmbar
              </h2>
            </div>
            <p className="max-w-md text-sm font-medium leading-relaxed text-white/75">
              Wählen Sie die passende Teilleistung oder besprechen Sie den
              Umfang direkt mit uns.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {service.subServices.map((sub, index) => (
              <GlassCard
                key={sub.id}
                withShine
                withSparkle={false}
                className="flex h-full flex-col p-6"
                contentClassName="flex flex-1 flex-col"
              >
                <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-3">
                  <span className="font-mono text-xs font-black tracking-wider text-white/40">
                    {service.number}.{index + 1}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-white/30"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 text-lg font-extrabold leading-snug tracking-tight text-white">
                  {sub.title}
                </h3>

                <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-white/80">
                  {sub.shortDesc}
                </p>

                <Link
                  href={`/leistungen/${service.slug}/${sub.slug}`}
                  className="group mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:text-white/80"
                >
                  <span className="border-b border-white pb-0.5 group-hover:border-white/60">
                    Teilleistung ansehen
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </GlassCard>
            ))}
          </div>
        </section>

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
                {service.sections.map((section) => (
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
            <ServiceSections sections={service.sections} />
          </div>
        </div>

        <ServiceFaqs
          faqs={service.faqs}
          title={`Häufige Fragen zur ${service.title}`}
        />

        <ServiceCta cta={service.cta} />

        <Link
          href="/leistungen"
          className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-white/80 transition-colors hover:text-white"
        >
          <ChevronRight
            className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>Zurück zu allen Leistungen</span>
        </Link>
      </div>
    </main>
  );
}
