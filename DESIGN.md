---
name: MK Reinigung Rottweil
description: Cobalt enamel signage on a porcelain wall — hard-edged plates, brass hairlines, engraved labels, and an Archivo/Hanken typographic voice.
colors:
  cobalt-950: "#04101F"
  cobalt-900: "#071A33"
  cobalt-800: "#0B2A4F"
  cobalt-700: "#0E3A6B"
  cobalt-600: "#14508F"
  cobalt-500: "#2A6BB5"
  cobalt-300: "#8FB6DC"
  cobalt-100: "#DBE7F4"
  brass-600: "#8A6A1F"
  brass-500: "#B98F3A"
  brass-400: "#D1AE5F"
  brass-300: "#EBD08A"
  porcelain: "#F6F4EF"
  porcelain-bright: "#FFFFFF"
  ink: "#0A1F3D"
  ink-soft: "#3A4A63"
  ink-muted: "#5C6B80"
  rule: "#D8DCE1"
  success: "#1F7A4D"
  error: "#B3261E"
  warning: "#8A5A00"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6.2vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.03em"
    fontVariationSettings: "wdth 112"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.4vw, 3rem)"
    fontWeight: 650
    lineHeight: 1.06
    letterSpacing: "-0.025em"
    fontVariationSettings: "wdth 106"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.8vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 450
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.18em"
    fontVariationSettings: "wdth 78"
  numeric:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.2vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1
    fontVariationSettings: "wdth 112"
rounded:
  plate: "4px"
  control: "3px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  "2xl": "48px"
  "3xl": "96px"
  section-bottom: "144px"
components:
  button-solid:
    backgroundColor: "{colors.cobalt-700}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.control}"
    padding: "14px 24px"
  button-brass:
    backgroundColor: "{colors.brass-400}"
    textColor: "{colors.cobalt-950}"
    rounded: "{rounded.control}"
    padding: "14px 24px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.control}"
    padding: "14px 24px"
  plate-light:
    backgroundColor: "{colors.porcelain-bright}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.plate}"
    padding: "32px"
  plate-dark:
    backgroundColor: "{colors.cobalt-800}"
    borderColor: "rgba(255,255,255,0.15)"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.plate}"
    padding: "32px"
  rule-brass:
    backgroundColor: "{colors.brass-400}"
    height: "1px"
  label-engraved:
    fontFamily: "{typography.label}"
    textColor: "{colors.ink-muted}"
  image-plate:
    borderColor: "{colors.rule}"
    rounded: "{rounded.plate}"
    cornerMarks: "brass-400 1px L-shaped ticks"
---

# Design System: MK Reinigung Rottweil

## Overview

**Creative North Star: "The Enamel Sign"**

MK Reinigung's site is the signage of a well-kept building: cobalt vitreous-enamel
plates mounted on a pale wall, each carrying a hairline brass rule, an engraved
label and the work itself. Nothing floats, nothing blurs, nothing glows. The
plates are hard-edged and hairline-bordered; the brass is a mark — a rule, a
tick, a numeral — not a wash. Type is the part that does the shouting: expanded
Archivo headlines, condensed uppercase labels, and a quiet humanist sans for
reading.

The mood is competent, municipal and calm: a company that measures before it
cleans. The site's job is to look like the operation it describes — regional,
precise, reachable, and without a single claim it cannot stand behind.

**Key Characteristics:**
- One chromatic field: **cobalt**; one warm accent: the **brass of the client's own logo**.
- Split ground: dark cobalt bands (hero, key transitions, footer) carry a porcelain body.
- Plates, not cards: every container is a hairline-bordered rectangle with 4px corners.
- Hairlines do the work glass used to do — separation, rhythm, structure.
- Motion is a mounting: content arrives once, keylines draw themselves, nothing loops.
- Photography is always framed by a plate with brass corner marks.

## Colors

A cold two-hue system: cobalt owns every large field, brass only ever marks.
Porcelain and ink carry the reading surfaces. There is no third hue in the
interface.

### Cobalt (the field)
- **Cobalt 900** `#071A33`: the hero band and the deepest ground.
- **Cobalt 800** `#0B2A4F`: plates sitting on a dark band, and caption strips.
- **Cobalt 700** `#0E3A6B`: the primary action colour, and the colour of the closing CTA band.
- **Cobalt 600** `#14508F`: hover and pressed state of the primary action.
- **Cobalt 300** `#8FB6DC` / **Cobalt 100** `#DBE7F4`: secondary and body text on dark bands.

### Brass (the mark)
- **Brass 400** `#D1AE5F`: the logo's own colour. Hairlines, corner ticks, engraved dashes on dark, and the single brass action.
- **Brass 300** `#EBD08A`: brass hover on dark.
- **Brass 600** `#8A6A1F`: brass that must carry text or a mark on the porcelain ground.
- Brass is never a large fill. One brass button per view is the discipline.

### Porcelain & ink
- **Porcelain** `#F6F4EF`: the body ground. **Porcelain Bright** `#FFFFFF`: plates on it.
- **Ink** `#0A1F3D`: headlines and strong text on light. **Ink Soft** `#3A4A63`: body copy.
- **Ink Muted** `#5C6B80`: engraved labels and metadata on light.
- **Rule** `#D8DCE1`: the hairline that separates everything on the porcelain ground.

### Semantic
- **Success** `#1F7A4D`, **Error** `#B3261E`, **Warning** `#8A5A00`: status only, never decoration.

### Named Rules
**The Plate Rule.** Every container is a hard-edged plate: a hairline border, a 4px radius, a real background, and no blur. A surface without a hairline is not a plate.

**The Brass Mark Rule.** Brass appears as a 1px rule, a 4–24px tick, an engraved numeral or one action. It never washes an area, never becomes a second CTA, and never carries a sentence.

**The Split-Ground Rule.** Dark bands and the light body alternate deliberately. Every dark band ends on a 1px brass rule so the porcelain body slides underneath a visible line, never an accidental seam.

**The One-Action Rule.** A view has one primary action. On a dark band it is the brass button; on the porcelain body it is the cobalt button.

## Typography

Two voices, no third: **Archivo** (variable, 100–900 weight, 62–125 width) and **Hanken Grotesk** (variable, 100–900).

- **Display** — `type-display`: Archivo, weight 700, width 112, `clamp(2.6rem, 6.2vw, 5.25rem)`, leading 0.98, tracking −0.03em. Hero and route headlines only.
- **Headline** — `type-headline`: Archivo, weight 650, width 106, `clamp(1.9rem, 3.4vw, 3rem)`, leading 1.06. Every section headline and CTA statement.
- **Title** — `type-title`: Archivo, weight 600, width 100, `clamp(1.25rem, 1.8vw, 1.75rem)`. Row, card and plate titles.
- **Body** — Hanken Grotesk, weight 450, 1rem, leading 1.6. Running copy, 65–75ch measures.
- **Label** — `label-engraved`: Archivo, weight 600, width 78, 0.6875rem, tracking 0.18em, uppercase. Every eyebrow, badge, breadcrumb and metadata line. It never carries a sentence.
- **Numeric** — Archivo, weight 700, width 112, tabular figures. Service indices and any figure.

### Named Rules
**The Width Dial Rule.** Archivo carries two widths on purpose: expanded (106–112) for headlines, condensed (78) for engraved labels. A headline at label width or a label at headline width breaks the voice.

**The Label Rarity Rule.** Engraved labels are small, uppercase, and quiet. If a thought needs a sentence, it is body copy.

## Layout

One container: `max-w-7xl` (1280px) with `px-6` → `sm:px-12` → `lg:px-20`. Sections run `pt-24 pb-24`, growing to `sm:pb-32 lg:pb-36`. The dominant arrangement is a 12-column split: 7 columns of statement, 5 columns of plate, flipping sides where a route needs it. Supporting content uses ruled structures — index rows, hairline columns, a step rail — never a repeated grid of identical cards.

## Elevation & Depth

Depth is structural, not optical. There is no blur, no glow and no glass anywhere in the system. A plate is separated from the ground by its hairline, by the ground colour change, or by a shadow used exactly once per surface: `0 1px 2px rgba(10,31,61,.06)` on porcelain plates, `0 24px 60px -30px rgba(10,31,61,.55)` on the floating services panel.

## Motion

Motion is a mounting, not an announcement. Content arrives once, when it enters the viewport, and stays.

- **Mount** (700ms, `cubic-bezier(.22,.61,.36,1)`): a block rises 22px into place while fading in.
- **Plate mount** (700ms): a plate rises 34px at 0.995 scale.
- **Keyline** (900ms, `cubic-bezier(.16,1,.3,1)`): a rule draws from the left.
- **Stagger**: 80–120ms between siblings.
- **Hover**: one step only — the hairline darkens, the plate lifts 2px, the photograph scales to 1.04, an arrow travels 4px.
- **Scroll scale**: a 1px brass bar under the header tracks reading progress.
- The only loop in the system is a status pulse dot, reserved for a live claim.

### Named Rules
**The Reduced-Motion Rule.** `prefers-reduced-motion: reduce` removes every transform and transition; content is visible by default and the hidden state is scoped to `html[data-motion="on"]`, which is only set when motion is welcome. With JavaScript off, nothing is ever hidden.

## Components

- **Button** — `solid` (cobalt), `brass` (the one emphasis), `outline` / `outline-dark`, `link` / `link-dark` (inline engraved action whose rule retracts on hover). 3px radius, arrow travels 4px.
- **Label** — engraved uppercase label, optionally led by a 24px brass dash.
- **Plate** — the only container: `light`, `quiet`, `dark`, `brass`; optional hover response.
- **Rule** — a hairline that draws itself.
- **ImagePlate** — photography in a hairline frame with brass corner ticks and an engraved caption strip.
- **SectionHeader** — label, brass hairline, headline, description.
- **Reveal** — the mount primitive; every block opener and staggered item uses it.

## Do's and Don'ts

### Do:
- **Do** keep cobalt as the field and brass as the mark; one brass action per view.
- **Do** end every dark band on a 1px brass rule and let the porcelain body slide under it.
- **Do** build containers with the full plate recipe: hairline border, 4px radius, real ground.
- **Do** set headlines in expanded Archivo and labels in condensed Archivo.
- **Do** mount content once with `Reveal` and stagger siblings by 80–120ms.
- **Do** keep running copy at Ink Soft on porcelain, and labels at Ink Muted.
- **Do** frame every photograph in a plate with brass corner ticks.
- **Do** keep the hero and every route's first band cobalt, so the identity is stated before it is explained.

### Don't:
- **Don't** reintroduce glass: no `backdrop-blur`, no `bg-white/10`, no glow, no gradient hero, no floating decorative icons, no dot grid, no sparkle or shine sweeps.
- **Don't** use the retired teal palette (`brand-teal`, `brand-deep`).
- **Don't** let brass become a second accent: no brass washes, no brass body text on the porcelain ground at small sizes, no two brass buttons in one view.
- **Don't** build a section as a grid of identical icon+heading+text cards; each section gets its own ruled structure.
- **Don't** add scroll-triggered parallax, looping decoration, or any entrance that blocks reading.
- **Don't** bake text into images, use unicode glyphs as icons, or encode meaning in colour alone.
