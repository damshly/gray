# Surface brief — MK Reinigung (teal identity, deepened)

## Scope and visitor mode

Whole site: `/`, `/leistungen`, `/leistungen/[slug]`, `/leistungen/[slug]/[subSlug]`,
`/ueber-uns`, `/kontakt`, `/impressum`, `/datenschutz`.
Visitor mode: **Persuade** (a Gewerbe decision-maker must decide whether to contact
MK Reinigung).

## Audience, job, action, proof, constraints

- Audience: Gewerbe decision-makers (office and practice owners, facility and property
  managers, landlords) in Rottweil and surroundings; Privatkunden secondary.
- Job: judge whether MK Reinigung is a serious, precise operation, understand the
  three service areas, see that scope is agreed individually, and start a non-binding
  request.
- Action: contact form (primary), service-detail reading.
- Proof available: real service copy from the client documents, real photography, the
  client's brass logo. **No** testimonials, certifications, statistics, guarantees or
  confirmed contact data.
- Constraints: German; "unverbindlich", never "kostenlos"; Next.js 16 / React 19 /
  Tailwind v4; no new runtime dependencies; WCAG AA; `prefers-reduced-motion` honoured.

## Decision

The architecture of `feature/colorize-design-impeccable` (all routes, the service
hierarchy, the section set) is kept. Its visual world is not: this branch carries the
site's own teal identity, deepened.

**THESIS:** One hue at three depths is enough to make a page feel built rather than
painted. The field, the ground and the smoked panel in front of them carry the whole
hierarchy, and every step between them is a hairline.

**OWN-WORLD:** Field `#406D72`, ground `#2A5C67`, ink `#1D4145`. Panels are smoked ink
glass (`bg-brand-ink/35`, `border-white/25`) so body copy keeps 6:1 instead of the
3.9:1 a white-tinted panel gives. Geist Sans and Geist Mono, weight-led hierarchy.
Bands alternate between field and ground and are separated with `border-white/15`.

**STORY:** A serious regional operation that measures before it cleans. The visitor
learns the three service areas, sees the individual-agreement mechanism, and can
start a request.

**FIRST VIEWPORT:** The hero photograph under a teal-tinted scrim (`brand-ink`), a 72px
black-weight headline, a drawn hairline, one lead paragraph, two CTAs, and a ruled
trust strip at the band floor. The band closes on a hairline and the field begins.

**SIGNATURE INTERACTION:** The mount. Every band opener and every repeated item rises
into place once as it enters the viewport, and the hairline under each section title
draws itself from the left.

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish
review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Unresolved decisions

- Contact details remain unconfirmed placeholders ("Auf Anfrage", "Kontaktformular").
- Impressum and Datenschutz stay explicitly labelled as pending client legal text.
- The form still has no backend.
