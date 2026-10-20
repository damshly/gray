import { Phone, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge, Button, FloatingDecorations, GlassCard } from "@/components/ui";

export default function FinalCta() {
  return (
    <section
      id="kontakt"
      className="relative z-20 w-full scroll-mt-24 overflow-hidden pt-24 pb-24 text-white sm:pb-32 lg:pb-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-brand-teal" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-64 w-3/4 -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />

      <FloatingDecorations gridOpacity="opacity-10" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <GlassCard
          withSparkle
          withShine
          hoverTranslate={false}
          className="border border-white/30 bg-white/10 p-8 shadow-2xl sm:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-7">
              <Badge variant="glass" size="md" className="gap-2 self-start">
                <Sparkles
                  className="h-3.5 w-3.5 animate-pulse text-white"
                  aria-hidden="true"
                />
                <span>Unverbindlich anfragen</span>
              </Badge>

              <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Ihr Objekt soll wieder richtig gepflegt aussehen?
              </h2>

              <p className="text-sm font-medium leading-relaxed text-white/90 sm:text-base lg:text-lg">
                Ob regelmäßige Reinigung, saubere Fenster oder eine intensive
                Grund- und Spezialreinigung: Sprechen Sie mit uns über Ihren
                konkreten Bedarf.
              </p>

              <p className="text-sm font-semibold leading-relaxed text-white/90 sm:text-base">
                MK Reinigung in Rottweil – persönlich abgestimmt und passend zu
                Ihrem Objekt.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5">
              <Button
                href={`mailto:${siteConfig.contact.email}`}
                variant="solid"
                size="lg"
                withArrow
                className="w-full"
              >
                Unverbindliches Angebot anfragen
              </Button>
              <Button
                href={`tel:${siteConfig.contact.phone}`}
                variant="glass"
                size="lg"
                icon={<Phone className="h-4 w-4 text-white" aria-hidden="true" />}
                className="w-full"
              >
                Kontakt aufnehmen
              </Button>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}