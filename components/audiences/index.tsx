import { audiencesData } from "@/config/home";
import {
  Button,
  FloatingDecorations,
  GlassCard,
  Reveal,
  SectionHeader,
} from "@/components/ui";

export default function Audiences() {
  return (
    <section
      id="fuer-wen"
      className="relative z-20 w-full overflow-hidden border-t border-white/15 pt-24 pb-24 text-white sm:pb-32 lg:pb-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-brand-teal" />

      <FloatingDecorations gridOpacity="opacity-10" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          badgeText="Für wen"
          title="Reinigung für unterschiedliche Räume und Anforderungen"
          description="Jedes Objekt wird anders genutzt. Deshalb unterscheiden sich auch die Anforderungen an die Reinigung."
          className="mb-14 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audiencesData.map((audience, index) => {
            const Icon = audience.icon;

            return (
              <Reveal as="div" key={audience.id} delay={index * 100} className="h-full">
                <GlassCard
                  variant="translucent"
                  withSparkle={false}
                  className="h-full p-6 sm:p-7"
                  contentClassName="flex flex-1 flex-col gap-4"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-brand-ink/60 text-white transition-colors duration-500 group-hover:bg-white group-hover:text-brand-teal">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-extrabold tracking-tight text-white sm:text-xl lg:min-h-14">
                    {audience.title}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-white/90">
                    {audience.description}
                  </p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal as="div" delay={200} className="mt-12 flex justify-center">
          <Button href="/leistungen" variant="glass" size="lg" withArrow>
            Passende Reinigung finden
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
