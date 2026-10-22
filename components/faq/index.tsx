import { Plus } from "lucide-react";
import { faqData } from "@/config/home";
import {
  Button,
  FloatingDecorations,
  Reveal,
  SectionHeader,
} from "@/components/ui";

export default function Faq() {
  return (
    <section
      id="faq"
      className="relative z-20 w-full scroll-mt-24 overflow-hidden border-t border-white/15 pt-24 pb-24 text-white sm:pb-32 lg:pb-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-brand-deep" />

      <FloatingDecorations gridOpacity="opacity-10" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:px-12 lg:grid-cols-12 lg:gap-16 lg:px-20">
        <div className="lg:col-span-5">
          <SectionHeader
            badgeText="FAQ"
            title="Häufige Fragen zur Reinigung"
          />

          <Reveal as="div" delay={240} className="mt-8">
            <Button href="/kontakt" variant="glass" size="lg" withArrow>
              Unverbindliches Angebot anfragen
            </Button>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal
            as="div"
            variant="plate"
            className="divide-y divide-white/15 overflow-hidden rounded-3xl border border-white/30 bg-brand-ink/35 shadow-2xl backdrop-blur-md"
          >
            {faqData.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 transition-colors duration-300 hover:bg-white/5 focus-visible:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/70 sm:p-6 [&::-webkit-details-marker]:hidden">
                  <span className="text-base font-bold text-white sm:text-lg">
                    {faq.question}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/15 transition-transform duration-300 group-open:rotate-45">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="px-5 pb-6 pr-14 text-sm font-medium leading-relaxed text-white/90 sm:px-6 sm:pb-7 sm:pr-16">
                  {faq.answer}
                </p>
              </details>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
