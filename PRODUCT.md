# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: Gewerbe decision-makers** (confirmed 2026-10-22). Office and practice owners, facility and property managers, landlords, and small commercial operators in Rottweil and the surrounding region who commission recurring cleaning for a specific building. Their job: find a local cleaning partner they can rely on, understand exactly what is covered, and arrange a first appointment or quote — usually from a phone or office desktop, sometimes in daylight, sometimes in a stairwell.

**Secondary: Privatkunden** who need a trustworthy cleaner for recurring work in a home.

## Product Purpose

MK Reinigung provides cleaning services in and around Rottweil (Baden-Württemberg): **Unterhalts- & Gebäudereinigung**, **Glas- & Fassadenreinigung**, and **Grund- & Spezialreinigung**, each with three sub-services. The site exists to make a first, uncommitted contact easy: a visitor should understand within seconds what MK Reinigung does, see that the scope is agreed individually rather than sold as a package, and be able to start a request through the contact form or a phone call.

Success = a qualified inquiry (form submission or call) from a business or private customer in the service area.

## Positioning

MK Reinigung does not sell cleaning hours or fixed packages. The mechanism is **object-specific scoping**: the team looks at how a space is actually used, which surfaces carry the load, and what the rhythm should be, then agrees the scope, cycle and time window with the client before work starts. Regional proximity (Rottweil and surroundings, short distances, one reachable contact person) is the second differentiator; ecologically sound, material-friendly products are the third.

The page this category always ships: a dark photo hero with a centered scrim headline, three translucent service cards, a trust-badge row, and a call-to-action band. The predictable opposite: a bright white landing page with pastel accents, an oversized sans headline and a sticky rounded call button. Both are the rut.

## Operating Context

- German-language marketing site, `lang="de"`, all copy in German.
- Business base and service area: Rottweil and surrounding area, Baden-Württemberg.
- Contact path today: contact form (prototype, no backend) and a phone number. Legal pages are placeholders.
- The site is judged by a business owner as evidence of whether MK Reinigung is a serious, precise operation — that judgment happens before the first call.
- Real contact details (phone, e-mail, street address) are **not yet confirmed**; the site must present the contact path as intentional without inventing data.

## Capabilities and Constraints

- Content model and routing are stable and must be preserved: three service categories × three sub-services, services overview, service detail pages, sub-service pages, about, contact, Impressum, Datenschutz.
- Service copy originates from the client documents `public/trello/New Service_1.docx`, `New Service-2.docx`, `New Service-3.docx` and is transcribed in `config/services.ts`. Approved client copy must not be rewritten without reason.
- Wording rule: **"unverbindlich"** (non-binding) — never "kostenlos" (free).
- Contact details, address, certifications, guarantees, testimonials and statistics are unconfirmed and must not be presented as real.
- Impressum and Datenschutz are explicitly placeholders ("Inhalt folgt in Kürze") pending client legal text.
- The contact form has no backend: it currently confirms locally and states that nothing is sent or stored.
- Stack is fixed: Next.js 16.3.3 (App Router), React 19, TypeScript, Tailwind CSS v4, pnpm. No additional runtime dependencies unless a concrete need arises.

## Brand Commitments

- Name: **MK Reinigung**, "MK Reinigung Rottweil"; short mark "MK". Tagline: "Sauberkeit & Werterhalt".
- **Logo assets are the client's and must not be altered**: `public/logo.png` (brass/gold wordmark on dark slate, the version used in the navbar) and `public/logo2.png` (dark variant). The mark is not final-asset-needing, but the wordmark is fixed.
- The brass/gold of the logo (#D1AE5F, with #F4DF8B highlights and #B48C45 shadows) is approved as the site's warm accent and is the only sanctioned warm hue.
- **Blue is the approved primary brand color** (client decision, 2026-10-22); the previous teal identity is retired.
- Voice: German, plain, professional, factual. No hype, no gamification, no inflated claims.

## Evidence on Hand

- Photography (tracked in `public/`): `hero.jpg` (4592×3056), `about-team.jpg` (1600×1067), `service-unterhalt.jpg`, `service-glas.jpg` (1600×1067 each), `services-3.jpg` (5904×3936), `services-1.jpg`, `services-2.jpg`, `MK.jpeg`. The client-supplied images in `public/trello/` are low-resolution (≈375×330) and not suitable as full-width plates.
- Client service documents: `public/trello/New Service_1.docx`, `New Service_2.docx`, `New Service_3.docx`.
- Copy sources: `config/home.ts`, `config/services.ts`, `config/site.ts`, `config/navigation.ts`.
- **Absent and not to be fabricated**: confirmed phone number, e-mail address, street address, testimonials, customer names, certifications, response-time or satisfaction statistics, guarantees, awards, team counts, or client approvals. `config/site.ts` holds placeholder values (`+491234567890`, `info@mk-reinigung.de`) that must not be presented as confirmed.

## Product Principles

1. **Gewerbe first.** Speak first to the business decision-maker: clarity of scope, reliability, and a reachable contact matter more to them than warmth.
2. **Claims stay factual.** Every statement on the site must be traceable to confirmed client content. Where a fact is missing, the design must make the absence look intentional rather than fill it.
3. **Scope over package.** The individual agreement of cleaning scope, cycle and time windows is the mechanism; the design should make that mechanism visible, not bury it in feature lists.
4. **Regional proximity is a feature.** Rottweil and its surroundings are the point, not a footnote.
5. **One world, every route.** The homepage, services, about, contact and legal pages must read as the same identity, not as a homepage with leftovers.

## Accessibility & Inclusion

- WCAG 2.1 AA for text and interface contrast; keyboard operability for all navigation, dropdowns, accordions and form controls; visible focus states.
- `prefers-reduced-motion` must be honoured: content visible by default, no required motion to read the page.
- German language throughout; plain, plain-German reading level; no text baked into images.
- Touch targets ≥ 44px on mobile; no information conveyed by colour alone.
