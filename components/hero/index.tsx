import React from "react";
import { Badge, Button } from "@/components/ui";
import { siteConfig } from "@/config/site";

interface HeroProps {
  backgroundImage?: string;
}

export function Hero({ backgroundImage = "/hero.jpg" }: HeroProps) {
  return (
    <>
      {/* 🖼️ Fixed Hero Background with Smooth Gradient Fade */}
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
        className="relative w-full h-screen min-h-dvh flex items-center z-10"
      >
        {/* Dark Overlay for Hero only to maintain text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30 z-0" />

        {/* Fades the hero scrim into the teal floor so the next section starts seamlessly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-brand-teal"
        />

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
          <div className="max-w-2xl text-left flex flex-col items-start gap-6">
            <Badge variant="glass" size="md" className="gap-2.5">
              <span className="font-extrabold text-white">{siteConfig.brandShort}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span className="font-bold text-white/90">Reinigungsservice in Rottweil</span>
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15] drop-shadow-sm">
              Reinigung in Rottweil, die zu Ihrem Objekt passt
            </h1>

            <p className="text-xl font-extrabold leading-snug text-white sm:text-2xl drop-shadow-sm">
              Saubere Räume. Gepflegte Objekte. Ein Service, der zu Ihnen passt.
            </p>

            <p className="text-base sm:text-lg lg:text-xl text-white/90 font-medium leading-relaxed drop-shadow-sm">
              Ob Büro, Praxis, Gewerbeobjekt oder private Räume: MK Reinigung
              übernimmt die Reinigung dort, wo im Alltag Sauberkeit und ein
              gepflegtes Umfeld gefragt sind.
            </p>

            <p className="text-base sm:text-lg lg:text-xl text-white/90 font-medium leading-relaxed drop-shadow-sm">
              Von der regelmäßigen Unterhaltsreinigung über Fenster- und
              Glasreinigung bis zur Grund- und Bauendreinigung –{" "}
              <strong className="font-black text-white underline decoration-white/50 underline-offset-4">
                in Rottweil und Umgebung
              </strong>
              .
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Button href="/kontakt" variant="glass" size="lg" withArrow>
                Unverbindliches Angebot anfragen
              </Button>
              <Button href="/leistungen" variant="glass" size="lg">
                Leistungen ansehen
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
