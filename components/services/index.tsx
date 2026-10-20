import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { homeServices } from "@/config/home";
import {
  Button,
  FloatingDecorations,
  GlassCard,
  SectionHeader,
} from "@/components/ui";

export default function Services() {
  return (
    <section
      id="leistungen"
      className="relative z-20 w-full scroll-mt-24 overflow-hidden pt-24 pb-24 text-white backdrop-blur-xl sm:pb-32 lg:pb-36"
    >
      {/* Smooth transition from the hero photograph into the teal field */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(64, 109, 114, 0.75) 25%, #406D72 65%, #406D72 100%)",
        }}
      />

      <FloatingDecorations />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-12 sm:px-12 sm:pt-16 lg:px-20">
        <SectionHeader
          badgeText="Unsere Leistungen"
          title="Unsere Reinigungsleistungen"
          description="Von der regelmäßigen Büro- und Unterhaltsreinigung über die Fenster- und Glasreinigung bis hin zur gründlichen Reinigung nach Bau- und Renovierungsarbeiten – MK Reinigung bietet zuverlässige Reinigung für unterschiedlichste Objekte in Rottweil und Umgebung."
          className="mb-14 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {homeServices.map((service) => (
            <GlassCard
              key={service.id}
              withSparkle
              withShine
              className="flex h-full flex-col p-0"
              contentClassName="flex flex-1 flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/70 via-brand-teal/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/30 px-3 py-1 font-mono text-sm font-black text-white backdrop-blur-md">
                  {service.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
                <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  {service.title}
                </h3>

                <p className="flex-1 text-sm font-medium leading-relaxed text-white/85">
                  {service.description}
                </p>

                <div>
                  <p className="mb-2 text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                    Unter anderem
                  </p>
                  <ul className="space-y-2">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-semibold text-white/95"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/20">
                          <Check className="h-2.5 w-2.5" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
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
                  <span className="transition-transform duration-300 group-hover/link:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </GlassCard>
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
