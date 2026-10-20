import Image from "next/image";
import { MapPin } from "lucide-react";
import { FloatingDecorations, SectionHeader } from "@/components/ui";

export default function About() {
  return (
    <section
      id="ueber-uns"
      className="relative z-20 w-full scroll-mt-24 overflow-hidden pt-24 pb-24 text-white sm:pb-32 lg:pb-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-brand-teal" />

      <FloatingDecorations showRadialGrid={false} />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-12 sm:px-12 sm:pt-16 lg:grid-cols-12 lg:gap-16 lg:px-20">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <SectionHeader
            badgeText="Über uns"
            title="Reinigung ist mehr als nur Sauberkeit"
            description="Ein sauberer Raum soll sich auch so anfühlen."
          />

          <div className="space-y-4 text-sm font-medium leading-relaxed text-white/85 sm:text-base">
            <p>
              Deshalb schaut MK Reinigung nicht nur auf sichtbare
              Verschmutzungen. Wir achten darauf, wie Räume genutzt werden,
              welche Flächen besonders beansprucht sind und welche Reinigung
              langfristig zu Ihrem Objekt passt.
            </p>
            <p>
              Wir arbeiten für Gewerbe- und Privatkunden in Rottweil und
              Umgebung und übernehmen sowohl regelmäßige Reinigungen als auch
              einzelne intensive Reinigungsarbeiten.
            </p>
          </div>

          <blockquote className="border-l-2 border-white/40 pl-5 text-lg font-bold leading-snug text-white sm:text-xl">
            Eine Reinigung muss im Alltag funktionieren – zuverlässig, gründlich
            und passend zu Ihren Räumlichkeiten.
          </blockquote>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/25 shadow-2xl lg:aspect-[4/5]">
            <Image
              src="/about-team.jpg"
              alt="Mitarbeiter von MK Reinigung bei der Arbeit in einem Bürogebäude"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/60 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-6 left-6 hidden items-center gap-3 rounded-2xl border border-white/25 bg-white/10 p-4 shadow-2xl backdrop-blur-md sm:flex">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="font-mono text-lg font-black leading-tight">
                Rottweil
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/70">
                und Umgebung
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}