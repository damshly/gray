import { workPrinciples } from "@/config/home";
import { Reveal, Rule, SectionHeader } from "@/components/ui";

/**
 * How we work — the one dark band in the light run of the body. Three
 * principles in columns divided by hairlines, each opened by a brass
 * keyline instead of an icon.
 */
export default function HowWeWork() {
  return (
    <section
      id="so-arbeiten-wir"
      className="on-dark relative z-20 w-full scroll-mt-24 bg-cobalt-700 pt-24 pb-24 text-white sm:pb-32 lg:pb-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          label="So arbeiten wir"
          title="Eine Reinigung, die im Alltag funktioniert"
          description="Nicht jedes Objekt ist gleich. Deshalb stimmen wir Reinigungsumfang, Rhythmus und Zeiten auf Ihre Räumlichkeiten ab."
          tone="dark"
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-px bg-white/15 md:grid-cols-3">
          {workPrinciples.map((principle, index) => (
            <div key={principle.id} className="bg-cobalt-700 p-7 sm:p-8 lg:p-10">
              <Reveal as="div" delay={index * 100}>
                <Rule tone="brass" width="w-10" />

                <h3 className="type-title mt-5 text-white">{principle.title}</h3>

                <p className="mt-3 text-sm leading-relaxed text-cobalt-100">
                  {principle.description}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
