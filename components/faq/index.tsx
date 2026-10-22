import { Plus } from "lucide-react";
import { faqData } from "@/config/home";
import { Button, Reveal, SectionHeader } from "@/components/ui";

/**
 * FAQ — accordion rows separated by hairlines. Native disclosure elements
 * keep the behaviour keyboard-operable without scripting; the plus rotates
 * to a cross and a brass keyline opens under the question.
 */
export default function Faq() {
  return (
    <section
      id="faq"
      className="relative z-20 w-full scroll-mt-24 bg-porcelain pt-24 pb-24 sm:pb-32 lg:pb-36"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:px-12 lg:grid-cols-12 lg:gap-16 lg:px-20">
        <div className="lg:col-span-5">
          <SectionHeader label="FAQ" title="Häufige Fragen zur Reinigung" />

          <Reveal as="div" delay={120} className="mt-8">
            <Button href="#kontakt" variant="link" withArrow>
              Unverbindliches Angebot anfragen
            </Button>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <div className="border-t border-rule">
            {faqData.map((faq, index) => (
              <Reveal as="div" key={faq.question} delay={Math.min(index * 70, 280)}>
                <details className="group border-b border-rule">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                    <span className="type-title text-ink">{faq.question}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-rule text-ink-muted transition-colors duration-300 group-open:rotate-45 group-open:border-brass-400 group-open:text-brass-600">
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </summary>

                  <div className="pb-8">
                    <span
                      aria-hidden="true"
                      className="mb-5 block h-px w-16 bg-brass-400"
                    />
                    <p className="max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
