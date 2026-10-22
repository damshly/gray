"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui";

const serviceOptions = [
  "Unterhalts- & Gebäudereinigung",
  "Glas- & Fassadenreinigung",
  "Grund- & Spezialreinigung",
  "Sonstige Anfrage",
];

type FieldKey = "name" | "email" | "message" | "privacy";

const fieldClasses =
  "w-full rounded-[3px] border border-rule bg-porcelain-bright px-4 py-3 text-sm font-medium text-ink transition-colors duration-200 placeholder:text-ink-muted focus:border-cobalt-600 focus-visible:outline-none! focus-visible:ring-2 focus-visible:ring-brass-600";

const labelClasses = "label-engraved text-ink";

const errorClasses = "border-error focus:border-error";

const errorTextClasses = "mt-2 text-sm leading-relaxed text-error";

export default function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const fieldRefs = useRef<Partial<Record<FieldKey, HTMLElement | null>>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const privacy = data.get("privacy") === "on";

    const nextErrors: Partial<Record<FieldKey, string>> = {};

    if (!name) {
      nextErrors.name = "Bitte geben Sie Ihren Namen an.";
    }
    if (!email) {
      nextErrors.email = "Bitte geben Sie Ihre E-Mail-Adresse an.";
    } else if (!email.includes("@")) {
      nextErrors.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
    }
    if (!message) {
      nextErrors.message =
        "Bitte beschreiben Sie kurz Ihren Reinigungsbedarf.";
    }
    if (!privacy) {
      nextErrors.privacy =
        "Bitte bestätigen Sie, dass Sie die Datenschutzerklärung gelesen haben.";
    }

    setErrors(nextErrors);

    const firstInvalid = (Object.keys(nextErrors) as FieldKey[])[0];
    if (firstInvalid) {
      setSubmitted(false);
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    setSubmitted(true);
  }

  const errorList = (Object.keys(errors) as FieldKey[]).filter(
    (key) => errors[key]
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      {/* Status: announced politely once the form is complete. */}
      <div
        role="status"
        aria-live="polite"
        className={
          submitted
            ? "flex items-start gap-3 rounded-[3px] border border-rule border-l-4 border-l-success bg-porcelain-bright p-5"
            : ""
        }
      >
        {submitted && (
          <>
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-success"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-ink">
                Vielen Dank für Ihre Angaben.
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Der Formularversand ist in diesem Prototyp noch nicht aktiv. Es
                wurden keine Daten gespeichert oder versendet.
              </p>
            </div>
          </>
        )}
      </div>

      {/* Errors: announced once, each entry jumps to its field. */}
      <div
        role="alert"
        className={
          errorList.length
            ? "rounded-[3px] border border-rule border-l-4 border-l-error bg-porcelain-bright p-5"
            : ""
        }
      >
        {errorList.length > 0 && (
          <>
            <p className="text-sm font-semibold text-error">
              Bitte prüfen Sie die markierten Felder.
            </p>
            <ul className="mt-2 flex flex-col gap-1">
              {errorList.map((key) => (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => fieldRefs.current[key]?.focus()}
                    className="min-h-[44px] cursor-pointer text-left text-sm text-ink-soft underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink"
                  >
                    {errors[key]}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClasses}>
            Name <span className="text-brass-600">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Ihr Name"
            ref={(node) => {
              fieldRefs.current.name = node;
            }}
            className={`${fieldClasses} ${errors.name ? errorClasses : ""}`}
          />
          {errors.name && (
            <p id="name-error" className={errorTextClasses}>
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClasses}>
            E-Mail <span className="text-brass-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="ihre@email.de"
            ref={(node) => {
              fieldRefs.current.email = node;
            }}
            className={`${fieldClasses} ${errors.email ? errorClasses : ""}`}
          />
          {errors.email && (
            <p id="email-error" className={errorTextClasses}>
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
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
        </div>

        <div className="flex flex-col gap-2">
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
              <option value="" disabled className="bg-porcelain-bright text-ink">
                Bitte auswählen
              </option>
              {serviceOptions.map((service) => (
                <option
                  key={service}
                  value={service}
                  className="bg-porcelain-bright text-ink"
                >
                  {service}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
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
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <label htmlFor="message" className={labelClasses}>
            Nachricht <span className="text-brass-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            aria-required="true"
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "message-error" : undefined}
            placeholder="Beschreiben Sie kurz Ihren Reinigungsbedarf."
            ref={(node) => {
              fieldRefs.current.message = node;
            }}
            className={`${fieldClasses} resize-y ${errors.message ? errorClasses : ""}`}
          />
          {errors.message && (
            <p id="message-error" className={errorTextClasses}>
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="privacy"
          className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-soft"
        >
          <input
            id="privacy"
            type="checkbox"
            name="privacy"
            required
            aria-required="true"
            aria-invalid={errors.privacy ? true : undefined}
            aria-describedby={errors.privacy ? "privacy-error" : undefined}
            ref={(node) => {
              fieldRefs.current.privacy = node;
            }}
            className={`mt-0.5 h-5 w-5 shrink-0 rounded-[3px] border border-rule bg-porcelain-bright accent-cobalt-700 ${
              errors.privacy ? errorClasses : ""
            }`}
          />
          <span>
            Ich habe die{" "}
            <Link
              href="/datenschutz"
              className="font-semibold text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-ink"
            >
              Datenschutzerklärung
            </Link>{" "}
            gelesen und stimme der Verarbeitung meiner Angaben zu.
          </span>
        </label>
        {errors.privacy && (
          <p id="privacy-error" className={errorTextClasses}>
            {errors.privacy}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-xs leading-relaxed text-ink-muted">
          Pflichtfelder sind mit * markiert. Der Formularversand wird nach
          Freigabe der Kontaktdaten aktiviert. In diesem Prototyp werden keine
          Daten gespeichert oder versendet.
        </p>
        <Button type="submit" variant="solid" size="lg" withArrow>
          Anfrage senden
        </Button>
      </div>
    </form>
  );
}
