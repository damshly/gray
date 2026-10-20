"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui";

const serviceOptions = [
  "Unterhalts- & Gebäudereinigung",
  "Glas- & Fassadenreinigung",
  "Grund- & Spezialreinigung",
  "Sonstige Anfrage",
];

const fieldClasses =
  "w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white outline-none transition-colors placeholder:text-white/40 focus:border-white/50 focus:bg-white/15 focus:ring-2 focus:ring-white/10";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="name"
            className="text-[11px] font-extrabold uppercase tracking-widest text-white/75"
          >
            Name <span className="text-white/45">*</span>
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
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="text-[11px] font-extrabold uppercase tracking-widest text-white/75"
          >
            E-Mail <span className="text-white/45">*</span>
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
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="phone"
            className="text-[11px] font-extrabold uppercase tracking-widest text-white/75"
          >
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
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="service"
            className="text-[11px] font-extrabold uppercase tracking-widest text-white/75"
          >
            Leistung
          </label>
          <select
            id="service"
            name="service"
            defaultValue=""
            className={`${fieldClasses} appearance-none`}
          >
            <option value="" disabled className="bg-brand-teal text-white">
              Bitte auswählen
            </option>
            {serviceOptions.map((service) => (
              <option
                key={service}
                value={service}
                className="bg-brand-teal text-white"
              >
                {service}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <label
            htmlFor="location"
            className="text-[11px] font-extrabold uppercase tracking-widest text-white/75"
          >
            Standort / Objekt
          </label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="Ort und Art des Objekts"
            className={fieldClasses}
          />
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <label
            htmlFor="message"
            className="text-[11px] font-extrabold uppercase tracking-widest text-white/75"
          >
            Nachricht <span className="text-white/45">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            placeholder="Beschreiben Sie kurz Ihren Reinigungsbedarf."
            className={`${fieldClasses} resize-y`}
          />
        </div>
      </div>

      <label className="flex items-start gap-3 text-sm font-medium leading-relaxed text-white/80">
        <input
          type="checkbox"
          name="privacy"
          required
          className="mt-1 h-4 w-4 shrink-0 rounded border-white/30 bg-white/10 accent-white"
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

      <div className="flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-xs font-medium leading-relaxed text-white/60">
          Pflichtfelder sind mit * markiert. Der Formularversand wird nach
          Freigabe der Kontaktdaten aktiviert. In diesem Prototyp werden keine
          Daten gespeichert oder versendet.
        </p>
        <Button type="submit" variant="solid" size="lg" withArrow>
          Anfrage senden
        </Button>
      </div>

      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 rounded-2xl border border-white/25 bg-white/10 p-5 text-white"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-white/80"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-extrabold">
              Vielen Dank für Ihre Angaben.
            </p>
            <p className="mt-1 text-sm font-medium leading-relaxed text-white/80">
              Der Formularversand ist in diesem Prototyp noch nicht aktiv. Es
              wurden keine Daten gespeichert oder versendet.
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
