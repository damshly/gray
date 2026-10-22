---
name: MK Reinigung Rottweil
description: A deep teal service site — three levels of teal depth, smoked glass panels in front, and a single hairline that separates everything.
colors:
  brand-ink: "#1D4145"
  brand-deep: "#2A5C67"
  brand-teal: "#406D72"
  charcoal: "#36454F"
  pure-white: "#FFFFFF"
typography:
  display:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 7vw, 4.5rem)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3.4vw, 3.25rem)"
    fontWeight: 900
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.8vw, 1.75rem)"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.625
  label:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.1em"
  numeric:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "clamp(1.875rem, 3vw, 3rem)"
    fontWeight: 900
    lineHeight: 1
rounded:
  lg: "8px"
  xl: "12px"
  "2xl": "16px"
  "3xl": "24px"
  full: "9999px"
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
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.brand-teal}"
    borderColor: "{colors.pure-white}"
    rounded: "{rounded.xl}"
    padding: "14px 24px"
  button-glass:
    backgroundColor: "rgba(29, 65, 69, 0.35)"
    textColor: "{colors.pure-white}"
    borderColor: "rgba(255, 255, 255, 0.45)"
    rounded: "{rounded.xl}"
    padding: "14px 24px"
  panel-frosted:
    backgroundColor: "rgba(29, 65, 69, 0.35)"
    textColor: "{colors.pure-white}"
    borderColor: "rgba(255, 255, 255, 0.25)"
    rounded: "{rounded.3xl}"
    padding: "40px"
  badge-glass:
    backgroundColor: "rgba(29, 65, 69, 0.40)"
    textColor: "{colors.pure-white}"
    borderColor: "rgba(255, 255, 255, 0.25)"
    rounded: "{rounded.full}"
    padding: "6px 16px"
---

# Design System: MK Reinigung Rottweil

## Overview

**Creative North Star: "The Deep Teal Workshop"**

The site is a workshop built out of one colour at three depths. The page ground is
deep teal `#2A5C67`, the working field is `#406D72`, and the darkest tone `#1D4145`
closes the page and holds the hero photograph. Every panel in front of that field is
smoked glass: ink-tinted, blurred, and outlined with a single hairline, so it reads as
a separate plane rather than a light patch.

The mood is calm competence: a company that measures before it cleans. Confidence
comes from weight and spacing, not from effects. Nothing pulses, nothing floats
unmoored, and the only motion is a block settling into place once.

**Key Characteristics:**
- One hue, three depths: ink `#1D4145`, deep `#2A5C67`, field `#406D72`.
- Panels are smoked ink glass (`bg-brand-ink/35`) with a `border-white/25` hairline.
- Text is white in four measured tiers; nothing on the teal field drops below 90% white
  for running copy, and small labels on glass sit at 75%.
- Hairlines (`border-white/15` to `border-white/30`) separate every band and every
  panel; they carry the structure that glass used to fake.
- Motion is a mount: content rises into place once when it enters the viewport,
  hairlines draw themselves, and reduced motion removes all of it.

## Colors

### The field
- **Brand Teal** `#406D72`: the working field, one step above the page ground. It fills
  the section bands and the services page.
- **Brand Deep** `#2A5C67`: the page ground and the alternating bands. Because the
  body is this colour, a section painted in it reads as a recess.
- **Brand Ink** `#1D4145`: the darkest tone. It carries the hero scrim, the closing
  call to action and the footer, and it tints every panel in front of the field.

### Text
- **Pure White** `#FFFFFF`: all type on teal. Opacity is the scale, and it is
  measured, not decorative.
- **Charcoal** `#36454F`: text on the light scrolled navigation bar.

### Named Rules
**The Depth Rule.** A page reads as three planes: ground, field, panel. Every
surface belongs to one of them, and the step between them is always a hairline.

**The Measured-Tier Rule.** Running copy on the field is `text-white/90` (5.0:1).
Copy on a smoked panel is `text-white/90` (6.2:1). Small labels on a panel are
`text-white/75` (4.9:1). A tier that fails its contrast requirement is not used.

**The Smoked-Glass Rule.** Panels are ink-tinted, not white-tinted. A white panel
raises the background under white text and pushes body copy below 4.5:1; a smoked
panel keeps it above 6:1 and makes the panel itself visible against the field.

## Typography

**Display Font:** Geist Sans (with ui-sans-serif, system-ui fallback)
**Body Font:** Geist Sans (same stack)
**Label/Mono Font:** Geist Mono (with ui-monospace, SFMono-Regular fallback)

Hierarchy comes from weight and size. Body copy is 500, card titles 800, headlines
900, and mono is reserved for figures and index numbers.

- **Display** (900, `clamp(3rem, 7vw, 4.5rem)`, 1.02): the hero headline and every
  route `h1`.
- **Headline** (900, `clamp(1.875rem, 3.4vw, 3.25rem)`, 1.08): every `SectionHeader`.
- **Title** (800, `clamp(1.25rem, 1.8vw, 1.75rem)`): card and row titles.
- **Body** (500, 1rem, 1.625): running copy and feature lists.
- **Label** (800, 0.6875rem, 0.1em, uppercase): badges, eyebrows, micro-labels.
- **Numeric** (900, mono): service indices and statistics.

### Named Rules
**The Three-Weight Rule.** Body 500, titles 800, headlines 900. Black never appears
below 1.25rem except in the mono numerals.

**The Label Rarity Rule.** Uppercase labels are small, numerous and quiet. They never
carry a sentence.

## Layout

One `max-w-7xl` (1280px) container with `px-6` → `sm:px-12` → `lg:px-20`. Sections
run `pt-24 pb-24`, growing to `sm:pb-32 lg:pb-36`. Bands alternate between the field
and the ground, and each band carries `border-t border-white/15` so the step is
visible.

## Elevation & Depth

Depth comes from the three planes and from blur, not from shadow alone. A panel is
ink-tinted glass with a `border-white/25` hairline and a shadow that belongs to it;
the hairline is always present, so a panel never dissolves into the field.

## Motion

- **Mount** (700ms, `cubic-bezier(.22,.61,.36,1)`): a block rises 24px into place as
  it enters the viewport, once.
- **Plate mount** (700ms): a panel rises 36px from 0.995 scale.
- **Keyline** (900ms, `cubic-bezier(.16,1,.3,1)`): a hairline draws from the left.
- **Stagger**: 80–140ms between siblings.
- **Hover**: one step only, a brighter fill, a brighter hairline, one shadow rung.

### Named Rules
**The Reduced-Motion Rule.** The hidden state is scoped to `html[data-motion="on"]`,
which an inline script only sets when the visitor has not asked for reduced motion.
With JavaScript off, or with reduced motion requested, nothing is hidden.

## Components

- **Button** — `solid` (white ground, teal text, the one primary action), `glass`
  (smoked ink glass, white text, inverts to white on hover), `outline`, `link-arrow`
  (inline, with an arrow that travels 4px).
- **Badge** — `glass` (smoked ink glass with a hairline), `solid` (white ground, ink
  text), `outline`, plus an optional status pulse dot.
- **GlassCard** — the panel: `frosted` (ink/35), `translucent` (ink/25), `subtle`
  (ink/15), with a shine sweep and a corner sparkle.
- **SectionHeader** — badge, a hairline, the headline, the description. It mounts.
- **Reveal** — the mount primitive. Every band opener and every repeated item uses it.
- **Rule** — a hairline that draws itself.

## Do's and Don'ts

### Do:
- **Do** keep every surface on one of the three planes: ground, field, panel.
- **Do** separate planes with a hairline, never with a gradient seam.
- **Do** measure text tiers against their actual background before shipping them.
- **Do** give every band opener and every repeated item a `Reveal`, with a stagger.
- **Do** keep running copy at `text-white/90` on the field and on panels.
- **Do** keep the client's brass logo untouched; it is the only warm point on the page.
- **Do** show unconfirmed contact details as "Auf Anfrage" and point to the form.

### Don't:
- **Don't** use a white-tinted panel for body copy; it fails contrast against white
  text.
- **Don't** put small text below `text-white/90` on the raw field.
- **Don't** add a second accent hue; the palette is teal, ink and white.
- **Don't** add looping animation or scroll hijacking; motion is a mount.
- **Don't** hide content behind an animation without the reduced-motion fallback.
- **Don't** present an unconfirmed phone number, address or claim as real.
