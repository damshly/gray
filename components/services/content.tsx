"use client";

import { useId, useState } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";
import type { FaqItem, ServiceCta as ServiceCtaContent, ServiceSection } from "@/types";
import { Button, GlassCard, Reveal, Rule } from "@/components/ui";

interface ServiceSectionsProps {
  sections: ServiceSection[];
}

/**
 * The long form part of a service route. Every section mounts once when it
 * enters the viewport, paragraphs and list entries follow with a short
 * stagger so the page reads as one block instead of a stack of jumps.
 */
export function ServiceSections({ sections }: ServiceSectionsProps) {
  return (
    <div className="flex flex-col">
      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-28 border-t border-white/15 py-10 first:border-t-0 first:pt-0 sm:py-12"
        >
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] lg:gap-12">
            <Reveal as="div" delay={0} className="flex items-start gap-4">
              <span className="mt-0.5 font-mono text-sm font-black text-white/90">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="text-xl font-extrabold leading-snug tracking-tight text-white sm:text-2xl">
                {section.title}
              </h2>
            </Reveal>

            <div className="flex flex-col gap-5">
              {section.paragraphs?.map((paragraph, paragraphIndex) => (
                <Reveal
                  key={paragraph}
                  as="p"
                  delay={80 + paragraphIndex * 90}
                  className="text-sm font-medium leading-relaxed text-white/90 sm:text-base"
                >
                  {paragraph}
                </Reveal>
              ))}

              {section.items && (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {section.items.map((item, itemIndex) => (
                    <Reveal
                      key={item}
                      as="li"
                      delay={100 + itemIndex * 80}
                      className="flex items-start gap-3 rounded-xl border border-white/20 bg-brand-ink/25 p-3.5"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-white/90"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium leading-snug text-white/90">
                        {item}
                      </span>
                    </Reveal>
                  ))}
                </ul>
              )}

              {section.benefits && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {section.benefits.map((benefit, benefitIndex) => (
                    <Reveal
                      key={benefit.title}
                      as="div"
                      delay={100 + benefitIndex * 90}
                      className="rounded-2xl border border-white/20 bg-brand-ink/25 p-5"
                    >
                      <h3 className="text-base font-extrabold tracking-tight text-white">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-white/90">
                        {benefit.description}
                      </p>
                    </Reveal>
                  ))}
                </div>
              )}

              {section.note && (
                <Reveal
                  as="p"
                  delay={140}
                  className="border-l-2 border-white/50 pl-4 text-sm font-medium leading-relaxed text-white/90"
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

export function ServiceFaqs({
  faqs,
  title = "Häufige Fragen",
}: ServiceFaqsProps) {
  return (
    <section className="border-t border-white/15 pt-12">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] lg:gap-12">
        <Reveal as="div" delay={0}>
          <p className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
            Fragen &amp; Antworten
          </p>
          <Rule tone="strong" width="w-16" delay={80} className="mt-4" />
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
        </Reveal>

        <div className="flex flex-col">
          {faqs.map((faq, index) => (
            <FaqRow key={faq.question} faq={faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface FaqRowProps {
  faq: FaqItem;
  index: number;
}

/**
 * A single question. The button carries the expanded state, the answer sits
 * in a labelled region so a screen reader can jump back and forth.
 */
function FaqRow({ faq, index }: FaqRowProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonId = `${panelId}-button`;

  return (
    <Reveal
      as="div"
      delay={80 + index * 90}
      className="border-t border-white/20 py-5 first:border-t-0 first:pt-0"
    >
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-start justify-between gap-5 text-left text-sm font-bold leading-snug text-white transition-colors hover:text-white/90 sm:text-base"
        >
          <span>
            <span className="mr-3 font-mono text-xs font-black text-white/90">
              {String(index + 1).padStart(2, "0")}
            </span>
            {faq.question}
          </span>
          <ChevronDown
            className={`mt-0.5 h-4 w-4 shrink-0 text-white/90 transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="mt-3 pl-8"
      >
        <p className="text-sm font-medium leading-relaxed text-white/90 sm:text-base">
          {faq.answer}
        </p>
      </div>
    </Reveal>
  );
}

interface ServiceCtaProps {
  cta: ServiceCtaContent;
}

export function ServiceCta({ cta }: ServiceCtaProps) {
  return (
    <Reveal variant="plate" delay={0}>
      <GlassCard withShine withSparkle className="p-8 sm:p-10 lg:p-12">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,1.2fr)_auto] lg:items-end">
          <div>
            <p className="text-[12px] font-extrabold uppercase tracking-widest text-white/90">
              Nächster Schritt
            </p>
            <Rule tone="strong" width="w-16" delay={80} className="mt-4" />

            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {cta.title}
            </h2>

            <div className="mt-5 flex max-w-2xl flex-col gap-3">
              {cta.paragraphs.map((paragraph, index) => (
                <Reveal
                  key={paragraph}
                  as="p"
                  delay={120 + index * 80}
                  className="text-sm font-medium leading-relaxed text-white/90 sm:text-base"
                >
                  {paragraph}
                </Reveal>
              ))}
            </div>

            {cta.note && (
              <Reveal
                as="p"
                delay={200}
                className="mt-5 text-sm font-bold leading-relaxed text-white"
              >
                {cta.note}
              </Reveal>
            )}
          </div>

          <Reveal delay={160}>
            <Button href="/kontakt" variant="solid" size="lg" withArrow>
              Unverbindlich anfragen
            </Button>
          </Reveal>
        </div>
      </GlassCard>
    </Reveal>
  );
}
