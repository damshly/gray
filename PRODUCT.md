# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: Gewerbe decision-makers** (confirmed 2026-10-22). Office and practice owners, facility and property managers, landlords, and small commercial operators in Rottweil and the surrounding region who commission recurring cleaning for a specific building. Their job: find a local cleaning partner they can rely on, understand exactly what is covered, and arrange a first appointment or quote, usually from a phone or office desktop.

**Secondary: Privatkunden** who need a trustworthy cleaner for recurring work in a home.

## Product Purpose

MK Reinigung provides cleaning services in and around Rottweil (Baden-Württemberg): **Unterhalts- & Gebäudereinigung**, **Glas- & Fassadenreinigung**, and **Grund- & Spezialreinigung**, each with three sub-services. The site exists to make a first, uncommitted contact easy: a visitor should understand within seconds what MK Reinigung does, see that the scope is agreed individually rather than sold as a package, and be able to start a request through the contact form.

Success = a qualified inquiry (form submission or call) from a business or private customer in the service area.

## Positioning

MK Reinigung does not sell cleaning hours or fixed packages. The mechanism is **object-specific scoping**: the team looks at how a space is actually used, which surfaces carry the load, and what the rhythm should be, then agrees the scope, cycle and time window with the client before work starts. Regional proximity (Rottweil and surroundings, short distances, one reachable contact person) is the second differentiator; ecologically sound, material-friendly products are the third.

The page this category always ships: a dark photo hero with a scrim headline, three translucent service cards, a trust-badge row, and a call-to-action band, all in one flat colour. The predictable opposite: a bright white landing page with pastel accents and a sticky rounded call button.

## Operating Context

- German-language marketing site, `lang="de"`, all copy in German.
- Business base and service area: Rottweil and surrounding area, Baden-Württemberg.
- Contact path today: contact form (prototype, no backend). Legal pages are placeholders.
- The site is judged by a business owner as evidence of whether MK Reinigung is a serious, precise operation, and that judgment happens before the first call.
- Real contact details (phone, e-mail, street address) are **not yet confirmed**; the site presents the contact path as intentional without inventing data.

## Capabilities and Constraints

- Content model and routing are stable and must be preserved: three service categories × three sub-services, services overview, service detail pages, sub-service pages, about, contact, Impressum, Datenschutz.
- Service copy originates from the client documents `docs/client-sources/New Service_1.docx`, `New Service-2.docx`, `New Service-3.docx` and is transcribed in `config/services.ts`. Approved client copy must not be rewritten without reason. (They live outside `public/` on purpose: anything under `public/` is published with the build.)
- Wording rule: **"unverbindlich"** (non-binding), never "kostenlos" (free).
- Contact details, address, certifications, guarantees, testimonials and statistics are unconfirmed and must not be presented as real.
- Impressum and Datenschutz are explicitly placeholders ("Inhalt folgt in Kürze") pending client legal text.
- The contact form has no backend: it confirms locally and states that nothing is sent or stored.
- Stack is fixed: Next.js 16.3.3 (App Router), React 19, TypeScript, Tailwind CSS v4, pnpm. No additional runtime dependencies unless a concrete need arises.

## Brand Commitments

- Name: **MK Reinigung**, "MK Reinigung Rottweil"; short mark "MK". Tagline: "Sauberkeit & Werterhalt".
- **Logo assets are the client's and must not be altered**: `public/logo.png` (brass/gold wordmark on dark slate, used in the navbar) and `public/logo2.png` (dark variant, used on the light scrolled navigation bar). The brass is the only warm hue in the system.
- The site identity is **teal**: field `#406D72`, ground `#2A5C67`, ink `#1D4145`, with the client's brass as the sole accent.
- Voice: German, plain, professional, factual. No hype, no gamification, no inflated claims.

## Evidence on Hand

- Photography published with the site: `public/hero.jpg`, `public/about-team.jpg`, `public/logo.png`, `public/logo2.png`, the twelve plates in `public/services/`, and the responsive variants in `public/img/`. Working images that are not part of the design were moved out of `public/` so they are no longer served.
- Client service documents: `docs/client-sources/New Service_1.docx`, `New Service-2.docx`, `New Service-3.docx`.
- Copy sources: `config/home.ts`, `config/services.ts`, `config/site.ts`, `config/navigation.ts`.
- **Absent and not to be fabricated**: confirmed phone number, e-mail address, street address, testimonials, customer names, certifications, response-time or satisfaction statistics, guarantees, awards, team counts, or client approvals. `config/site.ts` now carries a phone number, e-mail, street address and structured address parts, but none of them has been confirmed against an authoritative client source; the structured data uses them only because the same values are already rendered on the contact page.

## Product Principles

1. **Gewerbe first.** Speak first to the business decision-maker: clarity of scope, reliability, and a reachable contact matter more to them than warmth.
2. **Claims stay factual.** Every statement must be traceable to confirmed client content. Where a fact is missing, the design must make the absence look intentional rather than fill it.
3. **Scope over package.** The individual agreement of cleaning scope, cycle and time windows is the mechanism; the design should make that mechanism visible, not bury it in feature lists.
4. **Regional proximity is a feature.** Rottweil and its surroundings are the point, not a footnote.
5. **One world, every route.** The homepage, services, about, contact and legal pages must read as the same identity, not as a homepage with leftovers.

## Accessibility & Inclusion

- WCAG 2.1 AA for text and interface contrast; keyboard operability for all navigation, dropdowns, disclosures and form controls; visible focus states.
- `prefers-reduced-motion` must be honoured: content visible by default, no motion required to read the page.
- German language throughout; plain reading level; no text baked into images.
- Touch targets ≥ 24px (WCAG 2.2 AA); no information conveyed by colour alone.

## Related work

A separate branch, `feature/colorize-design-impeccable`, carries an exploration of a blue "Signalplatte" identity with Archivo/Hanken typography. It is not this site's identity. The teal system in `DESIGN.md` is the one in production here.
