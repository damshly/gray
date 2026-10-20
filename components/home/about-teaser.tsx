import Image from "next/image";
import { siteConfig } from "@/config/site";
import {
  Badge,
  Button,
  FloatingDecorations,
} from "@/components/ui";

export default function AboutTeaser() {
  return (
    <section className="relative z-20 w-full overflow-hidden bg-brand-teal pt-24 pb-24 text-white backdrop-blur-xl sm:pb-32 lg:pb-36">
      <FloatingDecorations />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-12 lg:grid-cols-12 lg:gap-16 lg:px-20">
        {/* Copy */}
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <Badge variant="glass" size="md">
            Über MK Reinigung
          </Badge>

          <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Reinigung ist mehr als nur Sauberkeit
          </h2>

          <p className="text-lg font-bold leading-relaxed text-white/95 sm:text-xl">
            Ein sauberer Raum soll sich auch so anfühlen.
          </p>

          <p className="text-sm font-medium leading-relaxed text-white/85 sm:text-base">
            Deshalb schaut MK Reinigung nicht nur auf sichtbare Verschmutzungen.
            Wir achten darauf, wie Räume genutzt werden, welche Flächen besonders
            beansprucht sind und welche Reinigung langfristig zu Ihrem Objekt
            passt.
          </p>

          <p className="text-sm font-medium leading-relaxed text-white/85 sm:text-base">
            Wir arbeiten für Gewerbe- und Privatkunden in Rottweil und Umgebung
            und übernehmen sowohl regelmäßige Reinigungen als auch einzelne
            intensive Reinigungsarbeiten.
          </p>

          <p className="text-sm font-extrabold leading-relaxed text-white sm:text-base">
            Eine Reinigung muss im Alltag funktionieren – zuverlässig, gründlich
            und passend zu Ihren Räumlichkeiten.
          </p>

          <div className="pt-2">
            <Button href="/ueber-uns" variant="glass" size="lg" withArrow>
              Mehr über MK Reinigung
            </Button>
          </div>
        </div>

        {/* Media */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/30 shadow-2xl lg:col-span-6">
          <Image
            src="/services-3.jpg"
            alt={`Team von ${siteConfig.name} bei der Reinigung eines gepflegten Innenraums`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/50 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}
