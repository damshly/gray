# Build spec — Signalplatte (MK Reinigung)

Approved direction: **Signalplatte** (cobalt vitreous-enamel plates on a porcelain ground,
brass hairlines, engraved labels). Split ground: **dark cobalt hero band → light body → dark
bands for key transitions → dark footer**. Full contract: `.impeccable/surface-brief.md`.

## 1. Non-negotiables

- **No glass.** No `backdrop-blur`, no `bg-white/10`, no glow, no gradient hero, no floating
  decorative icons, no radial dot grid, no sparkle, no shine sweep. The old teal glass language
  is gone.
- **No teal.** `brand-teal` / `brand-deep` are retired; use the cobalt scale.
- **Brass is a mark, never a fill for large areas** — hairlines, small labels, one CTA, corner
  marks. Never a background wash.
- **No card grid of icon+heading+text.** Every section needs its own structure: index rows,
  ruled cells, numbered steps, an accordion, a wide plate. Never three identical cards in a row.
- **German copy stays as approved.** Do not rewrite marketing copy, claims, FAQ answers, service
  names or numbers. Use the data already in `config/home.ts` and `config/services.ts`.
- **No invented facts.** No statistics, testimonials, certifications, guarantees, prices, or
  contact details. Where contact data is missing, keep the honest wording already in the code
  ("Auf Anfrage", "Kontaktformular").
- **Every image is real client photography** from `public/` (`hero.jpg`, `about-team.jpg`,
  `service-unterhalt.jpg`, `service-glas.jpg`, `services-3.jpg`). Do not invent projects, do not
  use the low-resolution images in `public/trello/`.
- Accessibility: real `<button>`/`<a>`, `aria-expanded` on disclosures, visible focus (the global
  `:focus-visible` rule handles it), ≥44px touch targets, no colour-only information.

## 2. Tokens (already in `app/globals.css` — use these class names)

| Class prefix | Use |
|---|---|
| `bg-cobalt-950 / 900 / 800 / 700` | Dark bands: footer `950`, hero `900`, key band `700`, plate on dark `800` |
| `bg-cobalt-600 / 500` | Interactive states, links on dark |
| `text-cobalt-300 / 100` | Secondary text on dark bands |
| `text-brass-300 / 400` | Accent text on dark, hairlines, corner marks |
| `text-brass-600` | Accent text on light |
| `bg-brass-400` | The one brass fill (secondary CTA) |
| `bg-porcelain` / `bg-porcelain-bright` | The light body ground / plates on it |
| `text-ink` / `text-ink-soft` / `text-ink-muted` | Type on light |
| `border-rule` | Hairlines on light |
| `border-white/12`, `border-white/40` | Hairlines on dark |

Type helpers (already defined as classes in `globals.css`): `type-display` (expanded Archivo
headline), `type-headline` (section headline), `type-title` (card/row title), `label-engraved`
(condensed uppercase label), `label-engraved-lg`, `tnum` (tabular numerals), `font-display`.

Layout: `mx-auto max-w-7xl px-6 sm:px-12 lg:px-20`. Section rhythm:
`pt-24 pb-24 sm:pb-32 lg:pb-36`. Radii: `rounded-[4px]` for plates, `rounded-[3px]` for buttons.
Rules: `h-px w-full bg-rule` (light) / `bg-white/15` (dark) / `bg-brass-400` (accent).

## 3. Primitives (already built — import from `@/components/ui`)

```tsx
import { Button, ImagePlate, Label, Plate, Reveal, Rule, SectionHeader } from "@/components/ui";
```

- `<Button variant="solid" | "brass" | "outline" | "outline-dark" | "link" | "link-dark"
   size="sm" | "md" | "lg" withArrow href icon>` — `solid` is the primary action,
  `brass` the single emphasis, `outline`/`outline-dark` tertiary, `link`/`link-dark` inline
  engraved actions (arrow underline retracts on hover).
- `<Label tone="ink" | "muted" | "onDark" | "brass" dash>` — the engraved label; `dash` draws
  the short brass rule in front of it.
- `<Plate tone="light" | "quiet" | "dark" | "brass" interactive as="div"|"article"|"figure">` —
  the only container: hard-edged, hairline-bordered.
- `<Rule tone="light" | "dark" | "brass" width="w-full" thickness="h-px" delay={n} />` — a
  hairline that draws itself left-to-right when its block mounts.
- `<Reveal as="div" | "h2" | "span" variant="rise" | "plate" | "rule" delay={n}>` — mounts
  content once on scroll. Use it on every section's opener and on each staggered item.
  Delay steps of 80–120ms create the stagger.
- `<ImagePlate src alt ratio="4/3" caption={<>…</>} tone="light" | "dark" cornerMarks />` —
  photography in a hairline frame with brass corner marks and an optional caption strip.
- `<SectionHeader label title description tone="light" | "dark" align="left" | "center" />`.

**Motion rules:** reveal on scroll via `Reveal`; hover responses are one-step only (hairline
darkens, 2px lift, image scales to 1.04, arrow translates 4px); no looping animation except the
existing `animate-pulse` status dot; never hide content without a fallback (the `Reveal`
primitive already handles reduced motion).

## 4. Section grammar

- **Hero band (dark cobalt `bg-cobalt-900`):** 12-column split. Left 7: engraved label, `h1` in
  `type-display` at `clamp(2.6rem, 6.2vw, 5.25rem)`, a brass hairline under the headline, one
  lead paragraph (`text-cobalt-100`), two CTAs (brass primary → `/kontakt`, `outline-dark`
  secondary → `/leistungen`). Right 5: `ImagePlate` with the real photo and a caption strip.
  Band floor: a hairline row of the four `trustPoints` (from `config/home.ts`) separated by
  hairlines, each with a brass dash — **not** cards. Bottom edge: a 1px `bg-brass-400` rule so
  the light body slides underneath a deliberate line.
- **Service index (light):** the lead service (`homeServices[0]`) as a wide plate (image 5 cols /
  content 7 cols) with a brass "Leitleistung" marker; the other services as **index rows**
  (number · title + description + item list · thumbnail + arrow) separated by hairlines — not
  three cards.
- **Supporting sections (light):** each needs a different structure —
  values → ruled columns with brass numerals; about → text + image plate with a pull quote
  behind a brass rule; audiences → a 2×2 ruled matrix (no cards); process → three steps on a
  drawn hairline with brass square nodes; FAQ → accordion rows with hairline separators and a
  rotating plus; one section may sit on a **dark cobalt band** (`bg-cobalt-700`) to break the
  light run.
- **Final CTA (dark `bg-cobalt-700`):** one wide plate with a brass top rule, a `type-headline`
  statement, two CTAs. No glass card.
- **Footer:** `bg-cobalt-950` with a brass top rule, four columns, legal row. (Already rebuilt —
  do not touch.)

## 5. Rules of the world

1. Every container is a **hard-edged plate**: hairline border, no blur, no glow, no gradient.
2. **Brass appears as a mark** — 1px rules, small caps labels, corner ticks, one CTA.
3. Section openers are **label + hairline + headline**, never a pill badge.
4. Corners are square-ish (`4px`), not rounded blobs.
5. Hairlines do the work that glass used to do: separation, rhythm, structure.
6. Photography is always framed, never floating.
