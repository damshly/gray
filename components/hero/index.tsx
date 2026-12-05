import React from "react";
import { Badge, Button, ResponsiveImage, Reveal, Rule } from "@/components/ui";
import { trustPoints } from "@/config/home";

interface HeroProps {
  backgroundImage?: string;
}

export function Hero({ backgroundImage = "/hero.jpg" }: HeroProps) {
  return (
    <>
      {/* Fixed hero background with smooth gradient fade. Rendered as a real
          <img> so the browser discovers it during parsing and gets the
          responsive WebP set instead of one 4592px original. */}
      <div
        className="fixed inset-0 h-screen w-full z-0 pointer-events-none overflow-hidden bg-brand-ink"
        style={{
          maskImage:
            "linear-gradient(to bottom, black 40%, rgba(0,0,0,0.6) 70%, transparent 95%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 40%, rgba(0,0,0,0.6) 70%, transparent 95%)",
        }}
      >
        <ResponsiveImage
          src={backgroundImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-center"
        />
      </div>

      {/* Hero Section */}
      <section
        id="start"
        className="relative z-10 flex min-h-dvh w-full flex-col justify-center overflow-hidden pt-28 pb-10 sm:pt-32"
      >
        {/* Scrim: teal-tinted so the photograph sits inside the palette */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-brand-ink/90 via-brand-ink/65 to-brand-ink/40" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-56 bg-gradient-to-b from-transparent to-brand-deep" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 sm:px-12 lg:px-20">
          <div className="flex max-w-3xl flex-col items-start gap-6 py-10">
            <Reveal as="div">
              <Badge variant="glass" size="md">
                Reinigungsservice in Rottweil
              </Badge>
            </Reveal>

            <Reveal
              as="h1"
              delay={80}
              className="text-5xl font-black leading-[1.02] tracking-[-0.03em] text-white drop-shadow-sm sm:text-6xl lg:text-7xl"
            >
              Reinigung in{" "}
              <span className="underline decoration-white/60 decoration-[3px] underline-offset-8">
                Rottweil
              </span>
              , die zu Ihrem Objekt passt
            </Reveal>

            <Rule tone="strong" width="w-24" delay={160} className="mt-2" />

            <Reveal as="p" delay={200}>
              <span className="block text-xl font-bold leading-snug text-white sm:text-2xl lg:text-3xl">
                Saubere Räume. Gepflegte Objekte. Ein Service, der zu Ihnen passt.
              </span>
            </Reveal>

            <Reveal as="div" delay={260} className="space-y-4 text-base font-medium leading-relaxed text-white/90 drop-shadow-sm sm:text-lg">
              <p>
                Ob Büro, Praxis, Gewerbeobjekt oder private Räume: MK Reinigung
                übernimmt die Reinigung dort, wo im Alltag Sauberkeit und ein
                gepflegtes Umfeld gefragt sind.
              </p>
              <p>
                Von der regelmäßigen Unterhalts- und Gebäudereinigung über die
                Glas- und Fassadenreinigung bis zur Grund- und Spezialreinigung
                – in Rottweil und Umgebung.
              </p>
            </Reveal>

            <Reveal as="div" delay={340} className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Button href="/kontakt" variant="solid" size="lg" withArrow>
                Unverbindliches Angebot anfragen
              </Button>
              <Button href="/leistungen" variant="glass" size="lg">
                Leistungen ansehen
              </Button>
            </Reveal>
          </div>
        </div>

        {/* Trust Bar */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-12 lg:px-20">
          <ul className="grid grid-cols-1 gap-3 border-t border-white/25 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustPoints.map((point) => {
              const Icon = point.icon;

              return (
                <li
                  key={point.label}
                  className="flex items-center gap-3 text-sm font-semibold text-white"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/15 backdrop-blur-md">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{point.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}

export default Hero;
