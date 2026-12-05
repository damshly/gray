import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { homeServices } from "@/config/home";
import { servicesData } from "@/config/services";
import {
  Badge,
  Button,
  FloatingDecorations,
  GlassCard,
  Reveal,
  SectionHeader,
} from "@/components/ui";
import { ResponsiveImage } from "@/components/ui/responsive-image";

const subServicesByCategory = new Map(
  servicesData.map((service) => [
    `/leistungen/${service.slug}`,
    service.subServices.map((sub) => ({
      name: sub.title,
      href: `/leistungen/${service.slug}/${sub.slug}`,
    })),
  ]),
);

export default function Services() {
  const [leadService, ...otherServices] = homeServices;

  return (
    <section
      id="leistungen"
      className="relative z-20 w-full scroll-mt-24 overflow-hidden pt-24 pb-24 text-white backdrop-blur-xl sm:pb-32 lg:pb-36"
    >
      {/* The section field stands one step above the page ground */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(64, 109, 114, 0.85) 25%, #406D72 62%, #406D72 100%)",
        }}
      />

      <FloatingDecorations />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-12 sm:px-12 sm:pt-16 lg:px-20">
        <SectionHeader
          badgeText="Unsere Leistungen"
          title="Unsere Reinigungsleistungen"
          description="Von der regelmäßigen Unterhalts- und Gebäudereinigung über die Glas- und Fassadenreinigung bis hin zur Grund- und Spezialreinigung – MK Reinigung bietet zuverlässige Reinigung für unterschiedlichste Objekte in Rottweil und Umgebung."
          className="mb-14 sm:mb-16"
        />

        {/* Lead service: the full-width row that carries the page */}
        {leadService && (
          <Reveal as="div" variant="plate" className="mb-6 lg:mb-8">
            <GlassCard
              withSparkle
              withShine
              className="grid grid-cols-1 overflow-hidden lg:grid-cols-12"
              contentClassName="contents"
            >
              <div className="relative lg:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:h-full">
                  <ResponsiveImage
                    src={leadService.imageSrc}
                    alt={leadService.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-[center_-19px] transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/70 via-brand-teal/10 to-transparent" />
                </div>
              </div>

              <div className="flex flex-col gap-5 p-7 sm:p-9 lg:col-span-7 lg:p-11">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="solid" size="sm">
                    Hauptleistung
                  </Badge>
                  <span className="text-[12px] font-extrabold uppercase tracking-widest text-white/75">
                    Regelmäßige Reinigung für Arbeitsplätze und Gebäude
                  </span>
                </div>

                <h3 className="text-2xl font-black tracking-tight leading-[1.1] text-white sm:text-3xl lg:text-4xl">
                  {leadService.title}
                </h3>

                <p className="max-w-2xl text-base font-medium leading-relaxed text-white/90">
                  {leadService.description}
                </p>

                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {(subServicesByCategory.get(leadService.href) ?? []).map((item) => (
                    <li
                      key={item.href}
                      className="flex items-start gap-2.5 text-sm font-semibold text-white"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/25">
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      <Link
                        href={item.href}
                        className="underline-offset-4 transition-colors hover:underline hover:decoration-white/60"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  href={leadService.href}
                  className="group/link inline-flex items-center gap-2 pt-1 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:text-white/80 sm:text-sm"
                >
                  <span className="border-b border-white pb-0.5 group-hover/link:border-white/60">
                    {leadService.linkLabel}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </GlassCard>
          </Reveal>
        )}

        {/* The remaining two services */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {otherServices.map((service, index) => (
            <Reveal as="div" key={service.id} delay={index * 120} className="h-full">
              <GlassCard
                withSparkle
                withShine
                className="flex h-full flex-col p-0"
                contentClassName="flex flex-1 flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ResponsiveImage
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-[center_-19px] transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/70 via-brand-teal/10 to-transparent" />
                </div>

                <div className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
                  <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="flex-1 text-sm font-medium leading-relaxed text-white/90">
                    {service.description}
                  </p>

                  <div>
                    <p className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-white/75">
                      Unter anderem
                    </p>
                    <ul className="space-y-2">
                      {(subServicesByCategory.get(service.href) ?? []).map((item) => (
                        <li
                          key={item.href}
                          className="flex items-start gap-2.5 text-sm font-semibold text-white"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/25">
                            <Check className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                          <Link
                            href={item.href}
                            className="underline-offset-4 transition-colors hover:underline hover:decoration-white/60"
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={service.href}
                    className="group/link inline-flex items-center gap-2 pt-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:text-white/80 sm:text-sm"
                  >
                    <span className="border-b border-white pb-0.5 group-hover/link:border-white/60">
                      {service.linkLabel}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/leistungen" variant="glass" size="lg" withArrow>
            Alle Leistungen ansehen
          </Button>
        </div>
      </div>
    </section>
  );
}
