# Surface brief — MK Reinigung marketing site (replacement visual world)

## Scope and visitor mode

Whole site: `/`, `/leistungen`, `/leistungen/[slug]`, `/leistungen/[slug]/[subSlug]`, `/ueber-uns`, `/kontakt`, `/impressum`, `/datenschutz`.
Visitor mode: **Persuade** (a Gewerbe decision-maker must decide whether to contact MK Reinigung).

## Audience, job, action, proof, constraints

- Audience: Gewerbe decision-makers (office/practice owners, facility & property managers, landlords) in Rottweil + surroundings; Privatkunden secondary.
- Job: judge whether MK Reinigung is a serious, precise operation; understand the three service areas; see that scope is agreed individually; start a non-binding request.
- Action: contact form (primary), phone (secondary), service-detail reading.
- Proof available: real service copy from the client documents, real photography, the client's brass logo. **No** testimonials, certifications, statistics, guarantees or contact data — the design must make their absence look deliberate, never fill it.
- Constraints: German; "unverbindlich", never "kostenlos"; Next.js 16 / React 19 / Tailwind v4; no new runtime dependencies; WCAG AA; `prefers-reduced-motion` honoured.

## Chosen direction and memorable moment

**Signalplatte** — the site as a set of cobalt vitreous-enamel sign plates mounted on a pale building wall, with brass hairlines and engraved labels. The memorable moment: the page **mounts** — each section arrives like a plate being fixed to the wall, its brass keyline drawing itself as it lands.

**Direction contract**

- **THESIS:** The site is a set of mounted enamel plates on a pale wall — a building's own signage system. It refuses the category's dark-glass-hero-plus-three-translucent-cards arrangement and its pastel-bento opposite.
- **OWN-WORLD:** Split ground — deep cobalt bands (hero, key transitions, footer) on a porcelain light body. Brass (#D1AE5F, the logo's own colour) is the only warm hue, used as hairline keylines, engraved labels, step markers and small rules — never as a fill. Ink-navy type on light; white on cobalt. Typography: **Archivo** (display: expanded for headlines, condensed uppercase for engraved labels) + **Hanken Grotesk** (body). Plates are hard-edged rectangles with 1px hairlines and no blur, no glass, no glow.
- **STORY:** A serious regional operation that measures before it cleans: scope, cycle and time window are agreed for one object. The visitor learns the three service areas, sees the individual-agreement mechanism, and can start a request.
- **FIRST VIEWPORT:** Full-bleed cobalt band. Left seven columns: engraved label, headline in expanded Archivo at display scale, a brass keyline under it, one lead paragraph, two CTAs, and a hairline row of four proof points at the band floor. Right five columns: the photograph in a rectangular plate with a brass keyline and an engraved caption strip reading the region and service. A 1px brass rule marks the band's bottom edge, where the porcelain body slides underneath.
- **FORM:** Assigned direction "Signalplatte" from the direction round; challengers B "Werkstattmessung" and C "Blaues Wasser" retained as alternates only.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Unresolved decisions

- Contact details remain placeholders ("Auf Anfrage", "Kontaktformular") until the client confirms them; the design must not imply otherwise.
- Impressum and Datenschutz stay explicitly labelled as pending client legal text.
- `components/why-us/index.tsx` is pre-existing uncommitted user work, is not imported by any route, and is left untouched.
