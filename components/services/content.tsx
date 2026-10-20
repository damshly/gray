import { CheckCircle2, ChevronDown } from "lucide-react";
import type { FaqItem, ServiceCta as ServiceCtaContent, ServiceSection } from "@/types";
import { Button, GlassCard } from "@/components/ui";

interface ServiceSectionsProps {
  sections: ServiceSection[];
}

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
            <div className="flex items-start gap-4">
              <span className="mt-0.5 font-mono text-sm font-black text-white/35">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="text-xl font-extrabold leading-snug tracking-tight text-white sm:text-2xl">
                {section.title}
              </h2>
            </div>

            <div className="flex flex-col gap-5">
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm font-medium leading-relaxed text-white/90 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}

              {section.items && (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-white/55"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium leading-snug text-white/90">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {section.benefits && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {section.benefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="rounded-2xl border border-white/15 bg-white/5 p-5"
                    >
                      <h3 className="text-base font-extrabold tracking-tight text-white">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-white/85">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {section.note && (
                <p className="border-l-2 border-white/30 pl-4 text-sm font-medium leading-relaxed text-white/80">
                  {section.note}
                </p>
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
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
            Fragen & Antworten
          </p>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
        </div>

        <div className="flex flex-col">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group border-t border-white/15 py-5 first:border-t-0 first:pt-0"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-left text-sm font-bold leading-snug text-white marker:content-none sm:text-base [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="mr-3 font-mono text-xs font-black text-white/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {faq.question}
                </span>
                <ChevronDown
                  className="mt-0.5 h-4 w-4 shrink-0 text-white/50 transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 pl-8 text-sm font-medium leading-relaxed text-white/85 sm:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

interface ServiceCtaProps {
  cta: ServiceCtaContent;
}

export function ServiceCta({ cta }: ServiceCtaProps) {
  return (
    <GlassCard withShine withSparkle className="p-8 sm:p-10 lg:p-12">
      <div className="grid gap-7 lg:grid-cols-[minmax(0,1.2fr)_auto] lg:items-end">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
            Nächster Schritt
          </p>
          <h2 className="mt-3 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
            {cta.title}
          </h2>

          <div className="mt-4 flex max-w-2xl flex-col gap-3">
            {cta.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm font-medium leading-relaxed text-white/85 sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {cta.note && (
            <p className="mt-5 text-sm font-bold leading-relaxed text-white/95">
              {cta.note}
            </p>
          )}
        </div>

        <Button href="/#kontakt" variant="solid" size="lg" withArrow>
          Unverbindlich anfragen
        </Button>
      </div>
    </GlassCard>
  );
}
