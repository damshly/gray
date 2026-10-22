import { workPrinciples } from "@/config/home";
import {
  FloatingDecorations,
  GlassCard,
  Reveal,
  SectionHeader,
} from "@/components/ui";

export default function HowWeWork() {
  return (
    <section
      id="so-arbeiten-wir"
      className="relative z-20 w-full overflow-hidden border-y border-white/15 pt-24 pb-24 text-white sm:pb-32 lg:pb-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-brand-deep" />

      <FloatingDecorations gridOpacity="opacity-10" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          badgeText="So arbeiten wir"
          title="Eine Reinigung, die im Alltag funktioniert"
          description="Jedes Objekt wird anders genutzt. Wir stimmen Reinigungsumfang, Rhythmus und Zeiten auf Ihre Räumlichkeiten ab."
          className="mb-14 sm:mb-16"
        />

        <Reveal as="div" variant="plate">
          <GlassCard withSparkle={false} hoverTranslate={false} className="p-0">
            <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {workPrinciples.map((principle, index) => {
                const Icon = principle.icon;

                return (
                  <Reveal
                    key={principle.id}
                    as="div"
                    delay={index * 110}
                    className="flex flex-col gap-4 p-7 sm:p-8 lg:p-10"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-brand-ink/60">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                      {principle.title}
                    </h3>
                    <p className="text-sm font-medium leading-relaxed text-white/90">
                      {principle.description}
                    </p>
                  </Reveal>
                );
              })}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
