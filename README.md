# MK Reinigung Rottweil

Marketing site for MK Reinigung, a cleaning-service company in Rottweil and the
surrounding region (Baden-Württemberg).

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · pnpm

## Commands

```bash
pnpm dev      # development server
pnpm build    # production build
pnpm start    # serve the production build
pnpm lint     # ESLint
npx tsc --noEmit   # type check
```

## Design system

The visual identity is documented in [`DESIGN.md`](./DESIGN.md) — the cobalt
"Signalplatte" system: hard-edged hairline plates, brass marks, engraved
labels, and the Archivo/Hanken Grotesk type pair.

- Tokens and motion primitives: `app/globals.css`
- Reusable primitives: `components/ui/` (`Button`, `Label`, `Plate`, `Rule`,
  `ImagePlate`, `SectionHeader`, `Reveal`)
- Product truth and constraints: [`PRODUCT.md`](./PRODUCT.md)

## Routes

| Route | Purpose |
|---|---|
| `/` | Startseite — hero, Leistungen, Werte, Über uns, Ablauf, FAQ, CTA |
| `/leistungen` | All service areas |
| `/leistungen/[slug]` | One service area (Unterhalt, Glas, Grund) |
| `/leistungen/[slug]/[subSlug]` | One sub-service |
| `/ueber-uns` | Company, principles, region |
| `/kontakt` | Contact data, map and request form |
| `/impressum`, `/datenschutz` | Legal pages (placeholder pending client text) |

## Content and data

- Service copy: `config/services.ts` (transcribed from the client documents in
  `public/trello/`).
- Homepage copy: `config/home.ts`.
- Navigation and footer links: `config/navigation.ts`.
- Business identity and contact placeholders: `config/site.ts`.

**Contact details are not yet confirmed by the client.** The site therefore
shows honest placeholders ("Auf Anfrage", "Kontaktformular") instead of
unverified phone numbers or e-mail addresses. The contact form is a prototype:
it confirms locally and sends nothing.

Wording rule: use **"unverbindlich"** — never "kostenlos".
