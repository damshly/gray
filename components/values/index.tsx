import { valuesData } from "@/config/home";
import { FloatingDecorations, Reveal, SectionHeader } from "@/components/ui";
import ValueCard from "./value-card";

export default function Values() {
  return (
    <section
      id="unsere-werte"
      className="relative z-20 w-full overflow-hidden border-t border-white/15 pt-24 pb-24 text-white sm:pb-32 lg:pb-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-brand-deep" />

      <FloatingDecorations gridOpacity="opacity-10" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          badgeText="Unsere Werte"
          title="Was Ihnen bei MK Reinigung wichtig sein darf"
          className="mb-14 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {valuesData.map((value, index) => (
            <Reveal as="div" key={value.id} delay={index * 110} className="h-full">
              <ValueCard
                value={value}
                number={`0${index + 1}`}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
