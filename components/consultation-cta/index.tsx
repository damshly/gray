import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  Badge,
  Button,
  FloatingDecorations,
  GlassCard,
} from "@/components/ui";

interface ConsultationCtaProps {
  id?: string;
  badgeText?: string;
  title?: string;
  description?: string;
}

/**
 * Site-wide closing CTA. Formerly the first band of the footer; it is now its
 * own section so every page ends with one conversion pane instead of two.
 */
export default function ConsultationCta({
  id = "beratung",
  badgeText = "Kostenlose & unverbindliche Beratung",
  title = "Ihr Objekt soll wieder richtig gepflegt aussehen?",
  description = "Ob regelmäßige Reinigung, saubere Fenster oder eine intensive Grund- und Baureinigung: Sprechen Sie mit uns über Ihren konkreten Bedarf. MK Reinigung in Rottweil – persönlich abgestimmt und passend zu Ihrem Objekt.",
}: ConsultationCtaProps) {
  return (
    <section
      id={id}
      className="relative z-20 w-full scroll-mt-24 overflow-hidden bg-brand-teal pt-8 pb-24 text-white sm:pb-32 lg:pb-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-3/4 -translate-x-1/2 rounded-full bg-white/5 blur-3xl"
      />
      <FloatingDecorations density="sparse" showRadialGrid={false} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        <GlassCard className="p-8 sm:p-12 lg:p-14" withSparkle withShine>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col items-start gap-5 lg:col-span-7">
              <Badge variant="glass" size="md" pulseDot>
                {badgeText}
              </Badge>

              <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {title}
              </h2>

              <p className="max-w-2xl text-sm font-medium leading-relaxed text-white/90 sm:text-base lg:text-lg">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-stretch">
              <Button href="/kontakt" variant="solid" size="lg" withArrow>
                Angebot anfragen
              </Button>
              <Button
                href={`tel:${siteConfig.contact.phone}`}
                variant="glass"
                size="lg"
                icon={<Phone className="h-4 w-4" />}
              >
                {siteConfig.contact.phoneDisplay}
              </Button>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
