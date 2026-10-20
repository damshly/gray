import { ChevronDown } from "lucide-react";
import { faqData } from "@/config/home";
import {
  FloatingDecorations,
  SectionHeader,
} from "@/components/ui";

export default function Faq() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="relative z-20 w-full overflow-hidden bg-brand-teal pt-24 pb-24 text-white backdrop-blur-xl sm:pb-32 lg:pb-36"
    >
      <FloatingDecorations density="sparse" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <SectionHeader
          badgeText="Häufige Fragen"
          title="Häufige Fragen zur Reinigung"
          className="mb-14 sm:mb-16"
        />

        <div className="flex max-w-4xl flex-col gap-3">
          {faqData.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-white/20 bg-white/5 shadow-md backdrop-blur-sm transition-colors duration-300 open:border-white/40 open:bg-white/10"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                <span className="text-sm font-bold leading-relaxed text-white sm:text-base">
                  {item.question}
                </span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-white/60 transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-white/85 sm:px-6 sm:pb-6 sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
