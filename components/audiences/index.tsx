import { audiencesData } from "@/config/home";
import { Button, Reveal, Rule, SectionHeader } from "@/components/ui";

/**
 * Audiences — a 2×2 ruled matrix. Hairlines divide the four fields; there
 * are no cards and no icons, only a brass keyline, the title and the
 * sentence.
 */
export default function Audiences() {
  return (
    <section
      id="fuer-wen"
      className="relative z-20 w-full scroll-mt-24 bg-porcelain pt-24 pb-24 sm:pb-32 lg:pb-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          label="Für wen"
          title="Reinigung für unterschiedliche Räume und Anforderungen"
          description="Jedes Objekt wird anders genutzt. Deshalb unterscheiden sich auch die Anforderungen an die Reinigung."
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-px bg-rule sm:grid-cols-2">
          {audiencesData.map((audience, index) => (
            <div
              key={audience.id}
              className="bg-porcelain px-6 py-8 sm:px-8 sm:py-10"
            >
              <Reveal as="div" delay={Math.min(index * 90, 270)}>
                <Rule tone="brass" width="w-10" />

                <h3 className="type-title mt-5 text-ink">{audience.title}</h3>

                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
                  {audience.description}
                </p>
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal as="div" delay={120} className="mt-12 sm:mt-14">
          <Button href="/leistungen" variant="solid" size="lg" withArrow>
            Passende Reinigung finden
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
