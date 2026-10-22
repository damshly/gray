import { ImagePlate, Reveal, SectionHeader } from "@/components/ui";

/**
 * About — text and a framed plate of real photography. The pull quote is set
 * behind a brass keyline: the rule runs the full measure and the quote is
 * stamped over it, so the line disappears behind the words and returns on
 * the other side.
 */
export default function About() {
  return (
    <section
      id="ueber-uns"
      className="relative z-20 w-full scroll-mt-24 bg-porcelain pt-24 pb-24 sm:pb-32 lg:pb-36"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 sm:px-12 lg:grid-cols-12 lg:gap-16 lg:px-20">
        <div className="lg:col-span-7">
          <SectionHeader
            label="Über uns"
            title="Reinigung ist mehr als nur Sauberkeit"
            description="Ein sauberer Raum soll sich auch so anfühlen."
          />

          <Reveal
            as="div"
            delay={120}
            className="mt-8 space-y-4 text-sm leading-relaxed text-ink-soft sm:text-base"
          >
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
          </Reveal>

          <Reveal as="figure" delay={200} className="relative mt-12 sm:mt-16">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-brass-400"
            />

            <blockquote className="relative -mt-[0.8em]">
              <p className="font-display text-lg leading-snug tracking-[-0.015em] text-ink sm:text-xl lg:text-2xl">
                <span className="bg-porcelain px-1">
                  Eine Reinigung muss im Alltag funktionieren – zuverlässig,
                  gründlich und passend zu Ihren Räumlichkeiten.
                </span>
              </p>
            </blockquote>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal as="div" delay={160} variant="plate">
            <ImagePlate
              src="/about-team.jpg"
              alt="Reinigungskraft bei der maschinellen Bodenpflege in einem modernen Büroflur"
              ratio="4/5"
              imageClassName="object-[58%_center]"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
