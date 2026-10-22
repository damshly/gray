"use client";

import { useId, useState } from "react";
import { Check, Plus } from "lucide-react";
import type {
  FaqItem,
  ServiceCta as ServiceCtaContent,
  ServiceSection,
} from "@/types";
import { Button, Label, Reveal } from "@/components/ui";

interface ServiceSectionsProps {
  sections: ServiceSection[];
}

/**
 * The long read of a service. Ruled blocks with brass numerals, hairline
 * separators, no cards — each section states its own name the way a plate
 * states its label.
 */
export function ServiceSections({ sections }: ServiceSectionsProps) {
  return (
    <div className="flex flex-col">
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-28 border-t border-rule py-10 first:border-t-0 first:pt-0 sm:py-12"
        >
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Reveal as="div" className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="mt-3 h-px w-8 shrink-0 bg-brass-400"
                />
                <h2 className="type-title text-xl text-ink sm:text-2xl">
                  {section.title}
                </h2>
              </Reveal>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-7">
              {section.paragraphs?.map((paragraph, paragraphIndex) => (
                <Reveal
                  as="p"
                  key={paragraph}
                  delay={paragraphIndex * 80}
                  className="text-base leading-relaxed text-ink-soft"
                >
                  {paragraph}
                </Reveal>
              ))}

              {section.items && (
                <ul className="flex flex-col border-t border-rule">
                  {section.items.map((item, itemIndex) => (
                    <Reveal
                      as="li"
                      key={item}
                      delay={itemIndex * 80}
                      className="flex items-start gap-3 border-b border-rule py-3.5"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-brass-600"
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-relaxed text-ink-soft">
                        {item}
                      </span>
                    </Reveal>
                  ))}
                </ul>
              )}

              {section.benefits && (
                <dl className="flex flex-col border-t border-rule">
                  {section.benefits.map((benefit, benefitIndex) => (
                    <Reveal
                      as="div"
                      key={benefit.title}
                      delay={benefitIndex * 80}
                      className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-8"
                    >
                      <dt className="type-title text-base text-ink">
                        {benefit.title}
                      </dt>
                      <dd className="text-sm leading-relaxed text-ink-soft">
                        {benefit.description}
                      </dd>
                    </Reveal>
                  ))}
                </dl>
              )}

              {section.note && (
                <Reveal
                  as="p"
                  className="border-l-2 border-brass-400 pl-4 text-sm leading-relaxed text-ink-muted"
                >
                  {section.note}
                </Reveal>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

interface ServiceFaqsProps {
  faqs: FaqItem[];
  title?: string;
}

/**
 * Accordion rows with hairline separators and a rotating plus. Real buttons
 * with `aria-expanded`, so the disclosure state is announced.
 */
export function ServiceFaqs({ faqs, title = "Häufige Fragen" }: ServiceFaqsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <section className="border-t border-rule pt-12">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal as="div">
            <Label tone="muted" dash>
              Fragen &amp; Antworten
            </Label>
          </Reveal>
          <Reveal
            as="h2"
            delay={80}
            className="type-headline mt-5 text-[clamp(1.6rem,2.6vw,2.25rem)] text-ink"
          >
            {title}
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <ul className="flex flex-col border-t border-rule">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const buttonId = `${baseId}-frage-${index}`;
              const panelId = `${baseId}-antwort-${index}`;

              return (
                <li key={faq.question} className="border-b border-rule">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex min-h-[44px] w-full cursor-pointer items-start justify-between gap-5 py-5 text-left transition-colors duration-300 hover:text-cobalt-700"
                    >
                      <span className="flex items-start gap-4">
                        <span className="tnum mt-1.5 font-display text-xs font-semibold tracking-[0.2em] text-brass-600">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="type-title text-base text-ink sm:text-lg">
                          {faq.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-rule text-brass-600"
                      >
                        <Plus
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isOpen ? "rotate-45" : ""
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="pb-6 pr-10"
                  >
                    <p className="max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

interface ServiceCtaProps {
  cta: ServiceCtaContent;
}

/**
 * The closing plate: a dark cobalt band with a brass keyline on top and one
 * brass action. No glass, no glow.
 */
export function ServiceCta({ cta }: ServiceCtaProps) {
  return (
    <section className="on-dark overflow-hidden rounded-[4px] bg-cobalt-700">
      <div className="h-px w-full bg-brass-400" aria-hidden="true" />

      <div className="px-8 py-10 sm:px-12 sm:py-12 lg:px-14 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <Reveal as="div">
              <Label tone="onDark" dash>
                Nächster Schritt
              </Label>
            </Reveal>

            <Reveal
              as="h2"
              delay={80}
              className="type-headline mt-5 text-[clamp(1.75rem,3.1vw,2.75rem)] text-white"
            >
              {cta.title}
            </Reveal>

            <div className="mt-5 flex max-w-2xl flex-col gap-3">
              {cta.paragraphs.map((paragraph, index) => (
                <Reveal
                  as="p"
                  key={paragraph}
                  delay={140 + index * 80}
                  className="text-base leading-relaxed text-cobalt-100"
                >
                  {paragraph}
                </Reveal>
              ))}
            </div>

            {cta.note && (
              <Reveal
                as="p"
                delay={220}
                className="mt-6 text-sm font-semibold leading-relaxed text-brass-300"
              >
                {cta.note}
              </Reveal>
            )}
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Button href="/kontakt" variant="brass" size="lg" withArrow>
              Unverbindlich anfragen
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
