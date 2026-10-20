import React from "react";
import { Badge, Button } from "@/components/ui";
import { trustPoints } from "@/config/home";

interface HeroProps {
  backgroundImage?: string;
}

export function Hero({ backgroundImage = "/hero.jpg" }: HeroProps) {
  return (
    <>
      {/* Fixed Hero Background with Smooth Gradient Fade */}
      <div
        className="fixed inset-0 h-screen w-full z-0 pointer-events-none bg-cover bg-center"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
          maskImage:
            "linear-gradient(to bottom, black 40%, rgba(0,0,0,0.6) 70%, transparent 95%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 40%, rgba(0,0,0,0.6) 70%, transparent 95%)",
        }}
      />

      {/* Hero Section */}
      <section
        id="start"
        className="relative z-10 flex min-h-dvh w-full flex-col justify-center overflow-hidden pt-28 pb-10 sm:pt-32"
      >
        {/* Dark Overlay for Hero only to maintain text legibility */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-48 bg-gradient-to-b from-transparent to-brand-teal" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 sm:px-12 lg:px-20">
          <div className="flex max-w-3xl flex-col items-start gap-6 py-10">
            <Badge variant="glass" size="md">
              Reinigungsservice in Rottweil
            </Badge>

            <h1 className="text-4xl font-black leading-[1.12] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
              Reinigung in{" "}
              <span className="underline decoration-white/50 decoration-[3px] underline-offset-8">
                Rottweil
              </span>
              , die zu Ihrem Objekt passt
            </h1>

            <p className="text-lg font-bold leading-snug text-white sm:text-xl lg:text-2xl">
              Saubere Räume. Gepflegte Objekte. Ein Service, der zu Ihnen passt.
            </p>

            <div className="space-y-4 text-base font-medium leading-relaxed text-white/90 drop-shadow-sm sm:text-lg">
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
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Button href="#kontakt" variant="solid" size="lg" withArrow>
                Unverbindliches Angebot anfragen
              </Button>
              <Button href="#leistungen" variant="glass" size="lg">
                Leistungen ansehen
              </Button>
            </div>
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
                  className="flex items-center gap-3 text-sm font-semibold text-white/95"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md">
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
