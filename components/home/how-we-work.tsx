import { workPrinciplesData } from "@/config/home";
import {
  FloatingDecorations,
  GlassCard,
  SectionHeader,
} from "@/components/ui";

export default function HowWeWork() {
  return (
    <section className="relative z-20 w-full overflow-hidden bg-brand-teal pt-24 pb-24 text-white backdrop-blur-xl sm:pb-32 lg:pb-36">
      <FloatingDecorations />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          badgeText="Zusammenarbeit"
          title="So arbeiten wir"
          description="Eine Reinigung muss im Alltag funktionieren – zuverlässig, gründlich und passend zu Ihren Räumlichkeiten."
          className="mb-14 sm:mb-16"
        />

        <GlassCard
          withShine={false}
          withSparkle={false}
          hoverTranslate={false}
          className="p-2 sm:p-4"
        >
          <ul className="flex flex-col divide-y divide-white/20">
            {workPrinciplesData.map((principle) => {
              const Icon = principle.icon;

              return (
                <li
                  key={principle.id}
                  className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:gap-8 sm:p-8"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-extrabold leading-snug tracking-tight text-white sm:text-xl">
                      {principle.title}
                    </h3>
                    <p className="max-w-3xl text-sm font-medium leading-relaxed text-white/85 sm:text-base">
                      {principle.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </GlassCard>
      </div>
    </section>
  );
}
