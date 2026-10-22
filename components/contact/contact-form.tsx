"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { Button, Reveal } from "@/components/ui";

const serviceOptions = [
  "Unterhalts- & Gebäudereinigung",
  "Glas- & Fassadenreinigung",
  "Grund- & Spezialreinigung",
  "Sonstige Anfrage",
];

const fieldClasses =
  "w-full rounded-xl border border-white/25 bg-brand-ink/40 px-4 py-3 text-sm font-medium text-white outline-none transition-colors placeholder:text-white/90 focus:border-white/60 focus:ring-2 focus:ring-white/20";

const labelClasses =
  "text-[12px] font-extrabold uppercase tracking-widest text-white/75";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Reveal as="div" delay={80} className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClasses}>
            Name <span className="text-white/90">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Ihr Name"
            className={fieldClasses}
          />
        </Reveal>

        <Reveal as="div" delay={140} className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClasses}>
            E-Mail <span className="text-white/90">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="ihre@email.de"
            className={fieldClasses}
          />
        </Reveal>

        <Reveal as="div" delay={200} className="flex flex-col gap-2">
          <label htmlFor="phone" className={labelClasses}>
            Telefon
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Ihre Telefonnummer"
            className={fieldClasses}
          />
        </Reveal>

        <Reveal as="div" delay={260} className="flex flex-col gap-2">
          <label htmlFor="service" className={labelClasses}>
            Leistung
          </label>
          <div className="relative">
            <select
              id="service"
              name="service"
              defaultValue=""
              className={`${fieldClasses} appearance-none pr-10`}
            >
              <option value="" disabled className="bg-brand-deep text-white">
                Bitte auswählen
              </option>
              {serviceOptions.map((service) => (
                <option
                  key={service}
                  value={service}
                  className="bg-brand-deep text-white"
                >
                  {service}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/90"
              aria-hidden="true"
            />
          </div>
        </Reveal>

        <Reveal
          as="div"
          delay={320}
          className="flex flex-col gap-2 sm:col-span-2"
        >
          <label htmlFor="location" className={labelClasses}>
            Standort / Objekt
          </label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="Ort und Art des Objekts"
            className={fieldClasses}
          />
        </Reveal>

        <Reveal
          as="div"
          delay={380}
          className="flex flex-col gap-2 sm:col-span-2"
        >
          <label htmlFor="message" className={labelClasses}>
            Nachricht <span className="text-white/90">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            placeholder="Beschreiben Sie kurz Ihren Reinigungsbedarf."
            className={`${fieldClasses} resize-y`}
          />
        </Reveal>
      </div>

      <Reveal as="div" delay={440}>
        <label className="flex items-start gap-3 text-sm font-medium leading-relaxed text-white/90">
          <input
            type="checkbox"
            name="privacy"
            required
            className="mt-0.5 h-6 w-6 shrink-0 rounded border-white/40 bg-brand-ink/40 accent-white"
          />
          <span>
            Ich habe die{" "}
            <Link
              href="/datenschutz"
              className="font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
            >
              Datenschutzerklärung
            </Link>{" "}
            gelesen und stimme der Verarbeitung meiner Angaben zu.
          </span>
        </label>
      </Reveal>

      <Reveal
        as="div"
        delay={500}
        className="flex flex-col gap-4 border-t border-white/20 pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="max-w-xl text-xs font-medium leading-relaxed text-white/90">
          Pflichtfelder sind mit * markiert. Der Formularversand wird nach
          Freigabe der Kontaktdaten aktiviert. In diesem Prototyp werden keine
          Daten gespeichert oder versendet.
        </p>
        <Button type="submit" variant="solid" size="lg" withArrow>
          Anfrage senden
        </Button>
      </Reveal>

      {submitted && (
        <Reveal as="div" delay={0}>
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-3 rounded-2xl border border-white/25 bg-brand-ink/25 p-5 text-white"
          >
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-white/80"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-extrabold">
                Vielen Dank für Ihre Angaben.
              </p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-white/90">
                Der Formularversand ist in diesem Prototyp noch nicht aktiv. Es
                wurden keine Daten gespeichert oder versendet.
              </p>
            </div>
          </div>
        </Reveal>
      )}
    </form>
  );
}
