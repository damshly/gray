import { valuesData } from "@/config/home";
import {
  FloatingDecorations,
  GlassCard,
  SectionHeader,
} from "@/components/ui";

export default function Values() {
  return (
    <section className="relative z-20 w-full overflow-hidden bg-brand-teal pt-24 pb-24 text-white backdrop-blur-xl sm:pb-32 lg:pb-36">
      <FloatingDecorations />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          badgeText="Unsere Werte"
          title="Was Ihnen bei MK Reinigung wichtig sein darf"
          className="mb-16 sm:mb-20"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {valuesData.map((value) => {
            const Icon = value.icon;

            return (
              <GlassCard
                key={value.id}
                variant="translucent"
                rounded="2xl"
                withShine={false}
                withSparkle={false}
                className="h-full p-6 sm:p-7"
              >
                <div className="flex flex-col gap-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white transition-colors duration-500 group-hover:border-white/50 group-hover:bg-white group-hover:text-brand-teal">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="text-lg font-extrabold leading-snug tracking-tight text-white sm:text-xl">
                    {value.title}
                  </h3>

                  <p className="text-sm font-medium leading-relaxed text-white/85">
                    {value.description}
                  </p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
