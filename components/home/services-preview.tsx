import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/config/services";
import { servicePreviewCopy } from "@/config/home";
import {
  Button,
  FloatingDecorations,
  GlassCard,
  SectionHeader,
} from "@/components/ui";

/**
 * Quick overview of the three service groups: number, title, one sentence,
 * one link. Detail lives on /leistungen.
 */
export default function ServicesPreview() {
  return (
    <section
      id="leistungen"
      className="relative z-20 w-full overflow-hidden pt-20 pb-24 text-white backdrop-blur-xl sm:pb-32 lg:pb-36"
    >
      {/* Fades the hero photograph into the flat teal floor */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-brand-teal/75 to-brand-teal" />

      <FloatingDecorations />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-12 sm:px-12 sm:pt-16 lg:px-20">
        <SectionHeader
          badgeText="Unsere Leistungen"
          title="Unsere Reinigungsleistungen"
          description="Welche Reinigung sinnvoll ist, hängt immer vom Objekt, der Nutzung und dem gewünschten Reinigungsumfang ab."
          className="mb-16 sm:mb-20"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {servicesData.map((service) => {
            const preview = servicePreviewCopy[service.slug];

            return (
              <GlassCard
                key={service.id}
                className="h-full p-7 sm:p-8"
                variant="frosted"
              >
                <Link
                  href={`/leistungen/${service.slug}`}
                  className="flex h-full flex-col gap-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-2xl font-black tracking-tight text-white/40 transition-colors duration-300 group-hover:text-white">
                      {service.number}
                    </span>
                    <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white" />
                  </div>

                  <h3 className="text-xl font-extrabold leading-snug tracking-tight text-white sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="text-sm font-medium leading-relaxed text-white/85 sm:text-base">
                    {preview?.description ?? service.description}
                  </p>

                  {preview?.items && (
                    <>
                      <p className="text-xs font-extrabold uppercase tracking-widest text-white/60">
                        Unter anderem
                      </p>
                      <ul className="flex flex-col gap-1.5">
                        {preview.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm font-medium text-white/80"
                          >
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/60"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  <span className="mt-auto inline-flex w-fit items-center border-b border-white/40 pb-0.5 text-xs font-extrabold uppercase tracking-widest text-white/90 transition-colors duration-300 group-hover:border-white group-hover:text-white">
                    {preview?.linkLabel ?? "Leistung entdecken"}
                  </span>
                </Link>
              </GlassCard>
            );
          })}
        </div>

        <div className="mt-12 sm:mt-14">
          <Button href="/leistungen" variant="glass" size="md" withArrow>
            Alle Leistungen ansehen
          </Button>
        </div>
      </div>
    </section>
  );
}
