import { Button, Label, Reveal } from "@/components/ui";

export default function FinalCta() {
  return (
    <section
      id="kontakt"
      className="on-dark relative w-full scroll-mt-24 overflow-hidden bg-cobalt-700 text-white"
    >
      <div className="h-px w-full bg-brass-400" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-24 sm:px-12 sm:pb-32 lg:px-20 lg:pb-36">
        <Reveal
          as="div"
          variant="plate"
          className="grid grid-cols-1 gap-10 border border-white/15 bg-cobalt-800 p-8 sm:p-12 lg:grid-cols-12 lg:items-end lg:gap-16 lg:p-16"
        >
          <div className="flex flex-col gap-6 lg:col-span-7">
            <Label tone="onDark" dash>
              Unverbindlich anfragen
            </Label>

            <h2 className="type-headline text-[clamp(1.9rem,3.4vw,3rem)] text-white">
              Ihr Objekt soll wieder richtig gepflegt aussehen?
            </h2>

            <p className="max-w-2xl text-base leading-relaxed text-cobalt-100 sm:text-lg">
              Ob regelmäßige Reinigung, saubere Fenster oder eine intensive
              Grund- und Spezialreinigung: Sprechen Sie mit uns über Ihren
              konkreten Bedarf.
            </p>

            <p className="max-w-2xl text-base font-semibold leading-relaxed text-white">
              MK Reinigung in Rottweil – persönlich abgestimmt und passend zu
              Ihrem Objekt.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5 lg:flex-row lg:items-center lg:justify-end">
            <Button href="/kontakt" variant="brass" size="lg" withArrow>
              Unverbindliches Angebot anfragen
            </Button>
            <Button href="/leistungen" variant="outline-dark" size="lg">
              Leistungen ansehen
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
