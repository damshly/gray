import { processSteps } from "@/config/home";
import { Button, Reveal, Rule, SectionHeader } from "@/components/ui";

/**
 * Process — three steps on a drawn hairline connector. The brass square
 * nodes sit on the line on wide screens; on narrow screens the hairline
 * turns and every step hangs off it.
 */
export default function Process() {
  return (
    <section
      id="ablauf"
      className="relative z-20 w-full scroll-mt-24 bg-porcelain pt-24 pb-24 sm:pb-32 lg:pb-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          label="Ablauf"
          title="Von der Anfrage bis zur Reinigung"
          description="In 3 einfachen Schritten zu einem gepflegten Objekt."
          className="mb-14 sm:mb-20"
        />

        <div className="relative">
          {/* The connector: one hairline drawn from the first node to the third. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-1/3 top-[6px] hidden md:block"
          >
            <Rule tone="light" width="w-full" />
          </div>

          <ol className="grid gap-10 md:grid-cols-3 md:gap-0">
            {processSteps.map((step, index) => (
              <li
                key={step.number}
                className="relative flex flex-col border-t border-rule pt-8 md:border-t-0 md:pt-0 md:pr-10 md:last:pr-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-[6px] left-0 h-3 w-3 bg-brass-400 md:relative md:left-auto md:top-auto md:mb-6"
                />

                <Reveal as="div" delay={index * 120}>
                  <h3 className="type-title text-ink">{step.title}</h3>

                  <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
                    {step.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal as="div" delay={120} className="mt-14 sm:mt-16">
          <Button href="#kontakt" variant="solid" size="lg" withArrow>
            Jetzt Anfrage senden
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
