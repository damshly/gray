import { processStepsData } from "@/config/home";
import {
  Button,
  FloatingDecorations,
  GlassCard,
  SectionHeader,
} from "@/components/ui";

export default function Process() {
  return (
    <section className="relative z-20 w-full overflow-hidden bg-brand-teal pt-24 pb-24 text-white backdrop-blur-xl sm:pb-32 lg:pb-36">
      <FloatingDecorations />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          badgeText="Ablauf"
          title="Von der Anfrage bis zur Reinigung"
          className="mb-16 sm:mb-20"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {processStepsData.map((step) => (
            <GlassCard
              key={step.number}
              className="h-full p-7 sm:p-8"
              variant="frosted"
            >
              <div className="flex flex-col gap-5">
                <span className="font-mono text-3xl font-black tracking-tight text-white/30 transition-colors duration-300 group-hover:text-white">
                  {step.number}
                </span>

                <h3 className="text-xl font-extrabold leading-snug tracking-tight text-white">
                  {step.title}
                </h3>

                <p className="text-sm font-medium leading-relaxed text-white/85 sm:text-base">
                  {step.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="mt-12 sm:mt-14">
          <Button href="/kontakt" variant="glass" size="md" withArrow>
            Jetzt Anfrage senden
          </Button>
        </div>
      </div>
    </section>
  );
}
