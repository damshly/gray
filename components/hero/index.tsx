import { Button, ImagePlate, Label, Reveal } from "@/components/ui";
import { trustPoints } from "@/config/home";

interface HeroProps {
  backgroundImage?: string;
}

export function Hero({ backgroundImage = "/hero.jpg" }: HeroProps) {
  return (
    <section
      id="start"
      className="on-dark relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-cobalt-900 text-white"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-16 pt-32 sm:px-12 sm:pb-20 lg:px-20 lg:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Statement */}
          <div className="flex flex-col lg:col-span-7">
            <Reveal as="div" className="mb-7">
              <Label tone="onDark" dash>
                Reinigungsservice in Rottweil
              </Label>
            </Reveal>

            <Reveal
              as="h1"
              delay={80}
              className="type-display text-[clamp(2.6rem,6.2vw,5.25rem)]"
            >
              Reinigung in Rottweil, die zu Ihrem Objekt passt
            </Reveal>

            <Reveal
              as="span"
              variant="rule"
              delay={200}
              className="mt-8 block h-px w-28 bg-brass-400"
            />

            <Reveal as="p" delay={240} className="mt-8 max-w-xl text-xl font-semibold leading-snug text-white sm:text-2xl">
              Saubere Räume. Gepflegte Objekte. Ein Service, der zu Ihnen passt.
            </Reveal>

            <Reveal
              as="div"
              delay={320}
              className="mt-6 flex max-w-2xl flex-col gap-4 text-base leading-relaxed text-cobalt-100"
            >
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

            <Reveal
              as="div"
              delay={400}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button href="/kontakt" variant="brass" size="lg" withArrow>
                Unverbindliches Angebot anfragen
              </Button>
              <Button href="/leistungen" variant="outline-dark" size="lg">
                Leistungen ansehen
              </Button>
            </Reveal>
          </div>

          {/* Plate */}
          <Reveal
            as="div"
            variant="plate"
            delay={220}
            className="lg:col-span-5"
          >
            <ImagePlate
              src={backgroundImage}
              alt="Professionelle Reinigung eines Büroarbeitsplatzes in Rottweil"
              ratio="4/5"
              tone="dark"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </Reveal>
        </div>
      </div>

      {/* Proof strip: a ruled measure, not a row of cards */}
      <div className="border-t border-white/12">
        <div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
          <ul className="grid grid-cols-1 divide-y divide-white/12 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {trustPoints.map((point) => (
              <li
                key={point.label}
                className="flex items-center gap-3 py-4 text-sm font-medium text-cobalt-100 sm:px-5 sm:first:pl-0 lg:py-5"
              >
                <span aria-hidden="true" className="h-px w-5 shrink-0 bg-brass-400" />
                <span>{point.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="h-px w-full bg-brass-400" aria-hidden="true" />
    </section>
  );
}

export default Hero;
