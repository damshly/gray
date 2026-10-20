import { Plus } from "lucide-react";
import { faqData } from "@/config/home";
import {
  Button,
  FloatingDecorations,
  SectionHeader,
} from "@/components/ui";

export default function Faq() {
  return (
    <section
      id="faq"
      className="relative z-20 w-full scroll-mt-24 overflow-hidden border-t border-white/10 pt-24 pb-24 text-white sm:pb-32 lg:pb-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-brand-teal" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-black/10" />

      <FloatingDecorations gridOpacity="opacity-10" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:px-12 lg:grid-cols-12 lg:gap-16 lg:px-20">
        <div className="lg:col-span-5">
          <SectionHeader
            badgeText="FAQ"
            title="Häufige Fragen zur Reinigung"
          />

          <div className="mt-6">
            <Button href="#kontakt" variant="link-arrow" withArrow>
              Unverbindliches Angebot anfragen
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="divide-y divide-white/15 overflow-hidden rounded-3xl border border-white/25 bg-white/10 shadow-2xl backdrop-blur-md">
            {faqData.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 transition-colors duration-300 hover:bg-white/5 focus-visible:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/70 sm:p-6 [&::-webkit-details-marker]:hidden">
                  <span className="text-sm font-bold text-white sm:text-base">
                    {faq.question}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 transition-transform duration-300 group-open:rotate-45">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="px-5 pb-6 pr-14 text-sm font-medium leading-relaxed text-white/85 sm:px-6 sm:pb-7 sm:pr-16">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}