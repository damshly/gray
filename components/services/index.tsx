import { Check } from "lucide-react";
import { homeServices } from "@/config/home";
import {
  Button,
  ImagePlate,
  Label,
  Plate,
  Reveal,
  SectionHeader,
} from "@/components/ui";

export default function Services() {
  const [leadService, ...otherServices] = homeServices;

  return (
    <section
      id="leistungen"
      className="relative w-full scroll-mt-24 bg-porcelain pb-24 pt-24 text-ink sm:pb-32 lg:pb-36 lg:pt-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">

        <SectionHeader
          label="Unsere Leistungen"
          title="Unsere Reinigungsleistungen"
          description="Von der regelmäßigen Unterhalts- und Gebäudereinigung über die Glas- und Fassadenreinigung bis hin zur Grund- und Spezialreinigung – MK Reinigung bietet zuverlässige Reinigung für unterschiedlichste Objekte in Rottweil und Umgebung."
          className="mb-14 sm:mb-16"
        />

        {/* Lead service — the wide plate */}
        {leadService && (
          <Reveal as="div" variant="plate" className="mb-6 lg:mb-8">
            <Plate
              tone="light"
              className="grid grid-cols-1 overflow-hidden lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <ImagePlate
                  src={leadService.imageSrc}
                  alt={leadService.imageAlt}
                  ratio="16/10"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              <div className="flex flex-col gap-6 p-7 sm:p-9 lg:col-span-7 lg:p-11">
                <Label tone="brass" dash>
                  Hauptleistung
                </Label>

                <h3 className="type-headline text-[clamp(1.6rem,2.6vw,2.4rem)]">
                  {leadService.title}
                </h3>

                <p className="max-w-2xl text-base leading-relaxed text-ink-soft">
                  {leadService.description}
                </p>

                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {leadService.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center bg-brass-600"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Button href={leadService.href} variant="link" withArrow>
                    {leadService.linkLabel}
                  </Button>
                </div>
              </div>
            </Plate>
          </Reveal>
        )}

        {/* The index — a ruled schedule of the remaining services */}
        <div className="border-t border-rule">
          {otherServices.map((service, index) => (
            <Reveal
              as="article"
              key={service.id}
              delay={index * 90}
              className="group grid grid-cols-1 items-start gap-6 border-b border-rule py-10 lg:grid-cols-12 lg:gap-10 lg:py-14"
            >
              <div className="flex flex-col gap-5 lg:col-span-7">
                <h3 className="type-title text-2xl sm:text-3xl">
                  {service.title}
                </h3>
                <p className="max-w-xl text-base leading-relaxed text-ink-soft">
                  {service.description}
                </p>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-ink-soft"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center bg-brass-600"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-1">
                  <Button href={service.href} variant="link" withArrow>
                    {service.linkLabel}
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ImagePlate
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  ratio="4/3"
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Button href="/leistungen" variant="outline" size="lg" withArrow>
            Alle Leistungen ansehen
          </Button>
        </div>
      </div>
    </section>
  );
}
