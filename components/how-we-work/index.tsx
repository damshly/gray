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

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          badgeText="So arbeiten wir"
          title="Eine Reinigung, die im Alltag funktioniert"
          description="Nicht jedes Objekt ist gleich. Deshalb stimmen wir Reinigungsumfang, Rhythmus und Zeiten auf Ihre Räumlichkeiten ab."
          className="mb-14 sm:mb-16"
        />

        <GlassCard withSparkle={false} hoverTranslate={false} className="p-0">
          <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {workPrinciples.map((principle) => {
              const Icon = principle.icon;

              return (
                <div
                  key={principle.id}
                  className="flex flex-col gap-4 p-7 sm:p-8 lg:p-10"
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
    </section>
  );
}