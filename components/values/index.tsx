import { valuesData } from "@/config/home";
import { SectionHeader } from "@/components/ui";
import ValueCard from "./value-card";

/**
 * Values — six ruled columns on the porcelain body. The hairline grid does
 * the separating; a short brass keyline opens each column like an engraved
 * mark on a plate.
 */
export default function Values() {
  return (
    <section
      id="unsere-werte"
      className="relative z-20 w-full scroll-mt-24 bg-porcelain pt-24 pb-24 sm:pb-32 lg:pb-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          label="Unsere Werte"
          title="Was Ihnen bei MK Reinigung wichtig sein darf"
          className="mb-12 sm:mb-16"
        />

        <ul className="grid grid-cols-1 gap-px bg-rule md:grid-cols-2 lg:grid-cols-3">
          {valuesData.map((value, index) => (
            <ValueCard
              key={value.id}
              value={value}
              delay={Math.min(index * 90, 360)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
