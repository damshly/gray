import { workPrinciples } from "@/config/home";
import {
  FloatingDecorations,
  GlassCard,
  SectionHeader,
} from "@/components/ui";

export default function HowWeWork() {
  return (
    <section
      id="so-arbeiten-wir"
      className="relative z-20 w-full overflow-hidden border-y border-white/10 pt-24 pb-24 text-white sm:pb-32 lg:pb-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-brand-teal" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-black/10" />

      <FloatingDecorations gridOpacity="opacity-10" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 pt-12 sm:px-12 sm:pt-16 lg:grid-cols-12 lg:gap-16 lg:px-20">
        <div className="lg:col-span-4">
          <SectionHeader
            badgeText="So arbeiten wir"
            title="Eine Reinigung, die im Alltag funktioniert"
            description="Nicht jedes Objekt ist gleich. Deshalb stimmen wir Reinigungsumfang, Rhythmus und Zeiten auf Ihre Räumlichkeiten ab."
          />
        </div>

        <div className="lg:col-span-8">
          <GlassCard
            withSparkle={false}
            hoverTranslate={false}
            className="p-0"
          >
            <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {workPrinciples.map((principle) => {
                const Icon = principle.icon;

                return (
                  <div
                    key={principle.id}
                    className="flex flex-col gap-4 p-7 sm:p-8"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                      {principle.title}
                    </h3>
                    <p className="text-sm font-medium leading-relaxed text-white/85">
                      {principle.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}