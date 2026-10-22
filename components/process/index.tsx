import { processSteps } from "@/config/home";
import {
  Button,
  FloatingDecorations,
  Reveal,
  SectionHeader,
} from "@/components/ui";

export default function Process() {
  return (
    <section
      id="ablauf"
      className="relative z-20 w-full overflow-hidden border-t border-white/15 pt-24 pb-24 text-white sm:pb-32 lg:pb-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-brand-teal" />

      <FloatingDecorations showRadialGrid={false} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          badgeText="Ablauf"
          title="Von der Anfrage bis zur Reinigung"
          description="In 3 einfachen Schritten zu einem gepflegten Objekt."
          className="mb-16 sm:mb-20"
        />

        <div className="relative">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-white/30 to-transparent md:block" />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {processSteps.map((step, index) => (
              <Reveal
                key={step.number}
                as="div"
                delay={index * 120}
                className="relative flex flex-col gap-4"
              >
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/45 bg-brand-deep font-mono text-lg font-black text-white shadow-lg">
                  {step.number}
                </span>
                <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  {step.title}
                </h3>
                <p className="text-sm font-medium leading-relaxed text-white/90 sm:text-base">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal as="div" delay={200} className="mt-14">
          <Button href="/kontakt" variant="solid" size="lg" withArrow>
            Jetzt Anfrage senden
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
