import { audienceData } from "@/config/home";
import {
  Button,
  FloatingDecorations,
  GlassCard,
  SectionHeader,
} from "@/components/ui";

export default function Audience() {
  return (
    <section className="relative z-20 w-full overflow-hidden bg-brand-teal pt-24 pb-24 text-white backdrop-blur-xl sm:pb-32 lg:pb-36">
      <FloatingDecorations />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          badgeText="Für wen"
          title="Reinigung für unterschiedliche Räume und Anforderungen"
          description="Jedes Objekt wird anders genutzt. Deshalb unterscheiden sich auch die Anforderungen an die Reinigung."
          className="mb-16 sm:mb-20"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audienceData.map((audience) => {
            const Icon = audience.icon;

            return (
              <GlassCard
                key={audience.id}
                variant="translucent"
                rounded="2xl"
                withShine={false}
                withSparkle={false}
                className="h-full p-6"
              >
                <div className="flex flex-col gap-4">
                  <Icon
                    className="h-8 w-8 text-white/80 transition-colors duration-300 group-hover:text-white"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-extrabold leading-snug tracking-tight text-white">
                    {audience.title}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-white/85">
                    {audience.description}
                  </p>
                </div>
              </GlassCard>
            );
          })}
        </div>

        <div className="mt-10 sm:mt-12">
          <Button href="/leistungen" variant="link-arrow" withArrow>
            Passende Reinigung finden
          </Button>
        </div>
      </div>
    </section>
  );
}
