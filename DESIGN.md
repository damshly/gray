---
name: MK Reinigung Rottweil
description: Frosted-glass cleaning service site — white glass panels floating on deep teal.
colors:
  brand-teal: "#406D72"
  brand-teal-deep: "#36454F"
  muted-teal: "#667373"
  slate-gray: "#708090"
  silver: "#C0C0C0"
  cream: "#E6E2D0"
  pure-white: "#FFFFFF"
  glass-fill: "rgba(255, 255, 255, 0.10)"
  glass-fill-hover: "rgba(255, 255, 255, 0.15)"
  glass-fill-soft: "rgba(255, 255, 255, 0.05)"
  glass-fill-whisper: "rgba(255, 255, 255, 0.03)"
  glass-border: "rgba(255, 255, 255, 0.25)"
  glass-border-hover: "rgba(255, 255, 255, 0.50)"
  glass-border-soft: "rgba(255, 255, 255, 0.10)"
  glass-border-strong: "rgba(255, 255, 255, 0.40)"
  text-secondary: "rgba(255, 255, 255, 0.85)"
  text-muted: "rgba(255, 255, 255, 0.70)"
  text-faint: "rgba(255, 255, 255, 0.40)"
typography:
  display:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif'
    fontSize: "3.75rem"
    fontWeight: 900
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  headline:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif'
    fontSize: "3rem"
    fontWeight: 900
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif'
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "normal"
  body-sm:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif'
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "normal"
  label:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif'
    fontSize: "0.75rem"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "0.1em"
  micro-label:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif'
    fontSize: "0.6875rem"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "0.1em"
  numeric:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
    fontSize: "3rem"
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: "-0.025em"
rounded:
  lg: "8px"
  xl: "12px"
  "2xl": "16px"
  "3xl": "24px"
  full: "9999px"
spacing:
  "1": "4px"
  "2": "8px"
  "2.5": "10px"
  "3": "12px"
  "3.5": "14px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
  "20": "80px"
  "24": "96px"
  "32": "128px"
  "36": "144px"
components:
  button-glass:
    backgroundColor: "{colors.glass-fill-hover}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.xl}"
    padding: "10px 20px"
  button-glass-hover:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.brand-teal}"
    rounded: "{rounded.xl}"
    padding: "10px 20px"
  button-glass-lg:
    backgroundColor: "{colors.glass-fill-hover}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.xl}"
    padding: "14px 28px"
  button-solid:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.brand-teal}"
    rounded: "{rounded.xl}"
    padding: "14px 28px"
  button-solid-hover:
    backgroundColor: "rgba(255, 255, 255, 0.90)"
    textColor: "{colors.brand-teal}"
    rounded: "{rounded.xl}"
    padding: "14px 28px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.xl}"
    padding: "10px 20px"
  button-glass-scrolled:
    backgroundColor: "rgba(54, 69, 79, 0.05)"
    textColor: "{colors.brand-teal-deep}"
    rounded: "{rounded.xl}"
    padding: "10px 20px"
  badge-glass:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.full}"
    padding: "6px 16px"
  badge-solid:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.brand-teal}"
    rounded: "{rounded.full}"
    padding: "4px 14px"
  card-frosted:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.3xl}"
    padding: "32px"
  card-frosted-hover:
    backgroundColor: "{colors.glass-fill-hover}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.3xl}"
    padding: "32px"
  card-translucent:
    backgroundColor: "{colors.glass-fill-soft}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.3xl}"
    padding: "32px"
  card-subtle:
    backgroundColor: "{colors.glass-fill-whisper}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.3xl}"
    padding: "32px"
  tile-subservice:
    backgroundColor: "{colors.glass-fill-soft}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.2xl}"
    padding: "20px"
  nav-link-top:
    backgroundColor: "transparent"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.lg}"
    padding: "4px 0"
  nav-link-scrolled:
    backgroundColor: "transparent"
    textColor: "{colors.brand-teal-deep}"
    rounded: "{rounded.lg}"
    padding: "4px 0"
  nav-item-hover:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.xl}"
    padding: "4px 0"
  icon-chip:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.2xl}"
    padding: "14px"
  icon-chip-hover:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.brand-teal}"
    rounded: "{rounded.2xl}"
    padding: "14px"
  status-dot:
    backgroundColor: "{colors.pure-white}"
    rounded: "{rounded.full}"
    size: "6px"
  media-frame:
    backgroundColor: "transparent"
    rounded: "{rounded.3xl}"
    width: "100%"
    height: "auto"
---

# Design System: MK Reinigung Rottweil

## Overview

**Creative North Star: "Klarheitsglas"**

The site is one material used everywhere: frosted white glass floating on a single deep teal field. Nothing sits on an opaque panel. Cards, badges, buttons, the navigation dropdown and the footer CTA are the same physical substance at different thicknesses — a 3% whisper, a 10% frost, a 15% hover lift — with a hairline white rim (25% at rest, 50% on hover) and a blurred backdrop that lets the page's teal and dot-grid show through. Depth is therefore *material*, not graphic: the reader looks *through* the interface rather than *at* it.

The mood is professional cleanliness: clinical without being cold, premium without being luxurious. The palette is deliberately narrow — one teal, one charcoal, and white at six opacities — because a cleaning company's promise is legibility and order, not visual variety. Type is heavy and tight (900/800 weights, −0.025em tracking) so headlines feel stamped and confident; body copy drops to a calm 400–500 weight at 0.875–1rem so density never turns shouty.

Motion is small, physical and slow: 200ms for state changes inside menus, 300ms for buttons and underlines, 500–700ms for card lifts and image zooms, 1000ms for the shine sweep. Nothing bounces, nothing scales past 1.05, and nothing travels further than 6px — except the shine, which is a single diagonal pass and then gone.

**Key Characteristics:**
- One teal surface (`#406D72`) on every page; there is no light theme and no section that switches background color.
- Glass is the only container language: tint + blur + hairline rim + one soft shadow, all four together, never one alone.
- The type scale jumps in large steps (12 → 16 → 24/30 → 48 → 60px) with nothing in between except uppercase labels.
- Numerals (service `01`–`03`, stats) are always monospaced and semi-transparent, used as quiet wayfinding.
- Decoration is ambient, never focal: a 28px dot grid at 10–15% opacity and 13 floating line icons at 20–40% white, all `aria-hidden`.

## Colors

A monochrome system wearing a single teal: white is the only ink, teal is the only ground, and every "color" between them is white at reduced alpha.

### Primary
- **Reinraum-Teal** (`#406D72`): the entire page floor — body, every `<main>`, every section. Always 100% opacity; the only variation is the gradient at the top of the services section that fades the hero photograph into flat teal.
- **Reinraum-Teal, veiled** (`rgba(64, 109, 114, 0.50)`): image scrims only — the bottom-up gradient over card photos and the service hero image, so photos feel embedded in the floor rather than pasted on it.

### Secondary
- **Zeichenkohle / Drawing Charcoal** (`#36454F`): the only dark ink, and it appears exclusively when the navbar switches to its scrolled state (`text-charcoal/90`, `border-charcoal/10`, the `glass-dark` badge variant). It never appears on the teal floor — white is the only readable ink there.
- **Nebelteal / Haze Teal** (`#667373`): three decorative icon strokes in the floating layer at 40–50% opacity. Its job is to make decoration recede; it is never used for text or borders.
- **Status-Grün** (Tailwind `emerald-300`, ≈ `#6EE7B7`): the single sanctioned non-palette color, used exactly once — the 6px pulse dot on the footer's "Einsatzbereit in Rottweil & Region" availability badge. It signals live operational status, not brand. Do not spread it to buttons, icons or headings.

### Neutral
- **Klarglas-Weiß** (`#FFFFFF`): all text, all rims, all shine gradients, the solid button fill, and the logo container.
- **Silber** (`#C0C0C0`), **Schiefergrau** (`#708090`), **Creme** (`#E6E2D0`): declared in `app/globals.css` (`--color-silver`, `--color-slate-gray`, `--color-cream` plus `brand-*` aliases) but **referenced by no component**. Reserved, not available.
- **Glass tints** (the real neutral ladder): fill `10%` rest → `15%` hover → `5%` nested tile → `3%` whisper panel; rim `10%` soft → `20%` row hairline → `25%` card → `40%` button and image frame → `50%` hover.
- **Text ladder**: `100%` headings and primary values · `90–95%` body on cards · `85%` card body copy · `80%` secondary labels · `70%` breadcrumbs, tertiary copy · `60%` captions, hover-revealed icons · `40–50%` numerals at rest, chevrons · `30%` decorative numerals.

### Named Rules
**The No-Fill Rule.** No glass surface is ever opaque. If a panel must hide what is behind it, add blur (`backdrop-blur-2xl`), never fill opacity above 15%.

**The White-Ink Rule.** On the teal floor, text is white at some alpha — never charcoal, never teal, never a gray. Charcoal exists only for the light navbar state.

**The One Teal Rule.** `#406D72` is a surface, not an accent. A component that needs emphasis gets *white* (a solid button, a white chip), never a second hue.

## Typography

**Display Font:** the platform UI stack that `--font-sans` actually resolves to — `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif`. Geist is downloaded by `next/font` but never mapped into `--font-sans`, so it never paints.
**Body Font:** the same stack; there is no separate body family, and no serif or display face anywhere in the system.
**Label/Mono Font:** the platform mono stack `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` — reserved exclusively for numerals.

**Character:** a neutral platform grotesque — Segoe UI, Roboto or Helvetica Neue depending on the OS — used heavy and tight, with letterspaced uppercase labels doing the "technical" work that a second typeface would normally do. Hierarchy is created by *weight and size*, never by family change, italic, or color.

### Hierarchy
- **Display** (900, `2.25rem → 3rem @640 → 3.75rem @1024`, line-height 1.15, tracking −0.025em): hero `<h1>` only, one per page, max 2 lines, sits inside a `max-w-2xl` column.
- **Headline** (900, `1.875rem → 2.25rem @640 → 3rem @1024`, line-height 1.25, tracking −0.025em): section `<h2>` via `SectionHeader`; the service-page `<h1>` uses the same step at the same weight.
- **Title** (800, `1.5rem → 1.875rem @640`, line-height 1.33): card `<h3>`, service names. Detail cards drop one step: `1.125rem → 1.25rem @640`.
- **Body** (400–500, `0.875rem → 1rem @640`, line-height 1.625): descriptions and feature rows; hero lead is `1rem → 1.125rem @640 → 1.25rem @1024` at weight 500. Measure is bounded by the column (`max-w-2xl` ≈ 42rem, `max-w-3xl` ≈ 48rem), never by a hard `ch` cap.
- **Label** (800, `0.75rem`, tracking 0.1em, uppercase): category tags, section badges, menu group headings. Nested menus use `0.6875rem` (11px) at the same weight and tracking.
- **Micro** (`0.625rem`/10px): only the ✓ glyph inside the 16px feature bullet.
- **Numeric** (900, mono, `1.25rem–3rem`, line-height 1.2, tracking −0.025em, `white/30–50%` at rest, `white` on hover): service numbers `01`–`03` and the stats banner values.

### Named Rules
**The Two-Weight Rule.** A text block uses at most two weights from `{400, 500, 600, 700, 800, 900}`; contrast comes from the 800/900 → 400/500 jump, never from 700 vs 800 side by side.

**The Mono-Is-Numbers Rule.** Monospace appears only on digits. No German word is ever set in mono, even as a label.

**The Label-Always-Uppercase Rule.** Any text at 0.75rem or smaller that is not body copy must be uppercase with 0.1em tracking and weight 800. Unstyled small text is not allowed.

## Layout

A single 1280px (`max-w-7xl`) container, centered, with generous gutters that grow with the viewport: 24px (`px-6`) → 48px (`sm:px-12`) → 80px (`lg:px-20`). Content never touches the viewport edge, and full-bleed color is achieved with a full-width section behind that container — not by widening the container.

Vertical rhythm is section-scoped: every section is `pt-24` (96px) with `pb-24` → `pb-32` (128px) → `pb-36` (144px) as the viewport grows; the inner content column adds `pt-12`/`sm:pt-16` where a header meets a hero overlap. Service rows stack at `space-y-16` (64px) → 96px @640 → 128px @1024. Interior content gaps are 24px (`gap-6`) for text stacks, 32px (`gap-8`) for grid cells, 40–48px (`gap-10`/`gap-12`) for the hero split.

The hero is a one-viewport `h-screen min-h-dvh` stage with a **fixed** background layer behind it; because the navbar is `fixed`, every non-home page starts at `pt-36` (144px) so the first heading clears the bar. Anchored sections that the nav scrolls into (`#kontakt`) carry `scroll-mt-24` (96px).

Grid model:
- Hero and service rows: 12 columns at `lg`, split 6/6 with the text column ordered left or right by `imagePosition`; single column below `lg`.
- Card collections: 1 column → `md:grid-cols-2` → `lg:grid-cols-3` (sub-services); the "why us" reasons stop at 2 columns.
- Stats: 2 columns on mobile (stacked with `divide-y`), 4 columns at `md` with vertical `divide-x` rules.
- Purely additive breakpoints: the codebase only uses `sm 640`, `md 768`, `lg 1024`. There is no `xl` layout change and no container-height drama — density changes, not structure.

The z-index ladder is flat and memorized: hero background `z-0` → hero content `z-10` → page sections `z-20` → fixed navbar `z-50` → nav dropdown `z-50` (inside the bar's stacking context). Nothing else in the project may claim a z-index.

## Elevation & Depth

Depth is a **hybrid of material and shadow**: every raised surface is a translucent pane (tint + backdrop blur + 1px white rim) sitting on the teal floor, and the pane's shadow is what separates it from that floor. The shadow is never the only cue, and the tint is never enough without blur. Because the floor is dark and saturated, shadows read as *contact* (the pane is slightly above the page) rather than as *floating UI* — so they stay neutral black, never colored, and never larger than `shadow-2xl`.

Layers, back to front:
1. **Fixed hero photograph** behind the whole home page, masked vertically so it dissolves into teal (`linear-gradient(to bottom, black 40%, rgba(0,0,0,0.6) 70%, transparent 95%)`), with a left-to-right dark scrim (`rgba(0,0,0,0.75) → 0.50 → 0.30`) between photo and text.
2. **Flat teal floor** — every section at 100% `#406D72`; section boundaries are invisible because the color never changes.
3. **Dot grid** — `radial-gradient(#FFFFFF 1px, transparent 1px)` at `28px × 28px`, `opacity-15` in sections and `opacity-10` in the footer.
4. **Floating icon field** — 13 lucide line icons, 40–112px, rotated ±45°, white at 20–40% (or haze-teal `#667373` at 40–50%).
5. **Glass panes** — the only interactive layer; each carries `backdrop-blur` so the grid and icons smear behind it.
6. **Text** — always the top layer, always pure white or white-alpha.

### Shadow Vocabulary
- **Rest, small controls** (`shadow-sm`, `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`): badges, the scrolled navbar bar, footer contact rows.
- **Rest, cards** (`shadow-xl`, `0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`): image frames, subtle glass variant.
- **Rest, primary panes** (`shadow-2xl`, `0 25px 50px -12px rgb(0 0 0 / 0.25)`): frosted cards, dropdown panel, service cards, footer CTA.
- **Hover** (`hover:shadow-2xl`, `hover:shadow-xl`, `hover:shadow-md`): one step up from rest, paired with a fill bump and a translate — never used alone.
- **Ambient glow** (`bg-white/5` + `blur-3xl` on a 75%-wide, 256px-tall ellipse): footer only, behind the CTA, to lift the page bottom.
- No inner shadows, no colored shadows, no focus glows.

Blur ladder (`backdrop-filter`): `sm` 4px (nested tiles) · `md` 12px (buttons, cards, navbar) · `xl` 24px (page sections over the hero) · `2xl` 40px (dropdown panel).

### Named Rules
**The Four-Part Glass Rule.** A glass surface is only legitimate with all four: a white tint (5–15%), a 1px white rim (20–50%), a backdrop blur (≥4px), and a shadow. Three of four reads as a bug.

**The Hover-Lift Rule.** Hover raises a pane by translate only (`-translate-y-1`/`-1.5`, i.e. 4–6px) over ≥500ms, and simultaneously brightens the fill one step and the rim one step. No scale on containers; scale is reserved for images (1.05) and the hover sparkle (1.25).

**The Blur-Before-Opacity Rule.** When a pane must become more legible, increase blur or rim strength first; raise fill opacity only as the last resort and never past 15%.

## Shapes

Every silhouette is a rounded rectangle or a pill — no clipping, no angles, no notches. Radius climbs with surface size so that small objects never look like squashed cards:

| Surface | Radius | Note |
| --- | --- | --- |
| Menu row, small link | 8px (`rounded-lg`) | inside panels only |
| Button, contact row, nested list item | 12px (`rounded-xl`) | the default interactive radius |
| Sub-service tile, icon chip, logo capsule | 16px (`rounded-2xl`) | "object" radius |
| Card, image frame, dropdown panel, CTA pane | 24px (`rounded-3xl`) | the default container radius |
| Badge, status dot, avatar-like circles | pill (`rounded-full`) | only for tiny, word-length elements |

Borders are always 1px white-alpha hairlines on glass; the only other rules in the system are *accents*, and they have three prescribed weights: a **4px** white/40 underline beneath the hero's key phrase, a **1.5px** nav underline that grows from 0 to full width on hover, and a **1px** bottom border under inline link text (`border-b` + `pb-0.5`).

Media frames are 4:3 on mobile and 5:4 at `lg` for service cards, 4:3 for hero/detail images, always `object-cover` centered, always with a 24px radius, a `white/25–30` rim, and a bottom-up teal scrim (`from-brand-teal/50 via-transparent`).

The one non-rectangular gesture in the system is the **shine**: a 120%-wide white gradient band, skewed `-25°`, parked outside the pane's left edge and swept to `translate-x(260%)` once on hover (1000ms, `ease-out`), masked by the pane's `overflow-hidden`.

### Named Rules
**The One-Pixel Rule.** Borders are 1px. The only exceptions are the three accent underlines above; if a design needs a heavier frame, it needs a different surface, not a thicker border.

**The No-Cut-Corner Rule.** No `clip-path`, no diagonal section dividers, no hexagons or blobs. Expressive geometry is limited to rotated decorative icons and the skewed shine band.

## Components

All components are built from the same five ingredients — white alpha fill, white alpha rim, backdrop blur, black shadow, 12/16/24px radius — so a new component is usually a *recombination*, not a new visual idea. The recipes below are the canonical implementations in `components/ui/`; new components must resolve to these values, not to approximations of them.

### Buttons
- **Shape:** 12px radius (`rounded-xl`), fully rounded caps only in the badge family; padding `10px 20px` at `md`, `8px 16px` at `sm`, `14px 28px` at `lg`; icon/label gap 8–12px; weight 700; font-size `0.75rem` (`sm`) → `0.875rem`/`1rem` (`md`) → `0.875rem`/`1rem` (`lg`).
- **Primary (glass):** white 15% fill + `white/40` rim + `backdrop-blur-md` + `shadow-lg`; label white. Hover inverts the material: **white fill, teal label**, `shadow-2xl`, 300ms. This inversion is the system's main "press" gesture. (The navbar's call CTA is the one bespoke variant: same recipe, but its hover label is charcoal, to match the light bar.)
- **Solid:** white fill + teal label, `shadow-lg` → white/90 + `shadow-xl` on hover. Used for the single most valuable action in a view (footer CTA, "Angebot anfordern").
- **Outline:** transparent fill, `white/40` rim, hover `white/10` fill + full-white rim. Used when a second action sits beside a glass button.
- **Glass-scrolled:** charcoal 5% fill, `charcoal/30` rim, charcoal text; hover flips to charcoal fill + white text. Only for buttons that live on the light scrolled navbar.
- **Link-arrow:** no container at all — uppercase, `0.75–0.875rem`, weight 700, tracking 0.05em, label underlined 1px (`border-b`, `pb-0.5`), `→` glyph that translates 4px right on hover. Used inside cards (`Unverbindlich anfragen`) where a button would be too heavy.
- **Trailing arrow:** the literal character `→` (not an icon set), inside a `group`, `group-hover:translate-x-1`, 300ms. Icons come from `lucide-react` and are always `w-3.5`–`w-4` with the label's color.
- **Focus:** none defined today — see Known Gaps.

### Badges (chips)
- **Shape:** pill (`rounded-full`), 1px rim, weight 800, uppercase, tracking 0.1em; `sm` `14px 4px`/12px text, `md` `16px 6px`/12px text (14px at ≥640), `lg` `20px 8px`/14px.
- **Glass:** white 10% fill, `white/30` rim, blur, `shadow-sm`, white text — the default.
- **Glass-dark / Outline / Solid:** charcoal 5% on light surfaces; transparent with `white/20` rim for stacked metadata; white fill with teal text for maximum emphasis.
- **Optional pulse dot:** 6px (`w-1.5 h-1.5`) white circle + `animate-pulse`, 8px from the label. Used in the hero and the footer CTA to signal "live/available".
- **Pairing rule:** badges never appear alone above a heading — they always introduce a heading or a metadata row.

### Cards / Containers
- **`GlassCard` — frosted (default):** white 10% fill, `white/25` rim, `backdrop-blur-md`, `shadow-2xl`, 24px radius, `overflow-hidden`, padding 32 / 40 / 48px by breakpoint; hover white 15% + `white/50` rim + `-translate-y-1.5`; 700ms `transition-all`.
- **`GlassCard` — translucent:** white 5% fill, `white/20` rim, `blur-sm`, `shadow-xl`; hover 10% + `white/40`.
- **`GlassCard` — subtle:** white 3% fill, `white/10` rim, `blur-sm`, `shadow-md`; hover 7%. The quietest legal pane — use it for dense lists, never for hero content.
- **Composition inside a card:** 24px gap between blocks, `border-b border-white/20 pb-4` for a metadata header row, body copy at `white/85`, one action per card.
- **Decoration hooks:** `ShineEffect` (sweeps once on group hover; intensity `subtle` 20% / `normal` 40% / `strong` 60%) and `SparkleIcon` (24px four-point star at `white/60`, invisible until group hover, then scales 1.25). Cards may carry shine only, sparkle only, both, or neither — never a third decoration.
- **Radius variant:** `2xl` for compact cards, `3xl` for standard, `full` only for pill-shaped stat capsules.

### Feature Lists
Two legal bullets, never mixed in one list:
- **Glyph bullet (card-level):** 16px circle (`h-4 w-4`), white 20% fill, `white/40` rim, 10px white `✓` centered; row gap 12px; text `0.75rem → 0.875rem` at weight 600, `white/95`; row spacing 10px (`space-y-2.5`).
- **Icon bullet (page-level):** `CheckCircle2` from lucide at 16–20px, `white/60`, aligned to the first text line (`mt-0.5`); text `0.875rem → 1rem` at weight 500, `white/90`; row spacing 12px.
- Icon-bulleted features live on the teal floor; glyph-bulleted features live inside a card. That distinction is how the eye tells "page claim" from "included item".

### Service Row (signature composition)
The home page's service block is a 12-column row at `lg`: a glass pane (6 columns) beside an image frame (6 columns), alternating sides via the data's `imagePosition`, 48px gap, centered vertically.
- **Pane header row:** category label (uppercase, 12–14px, weight 800, `white/90`) on the left and the monospaced service number (`01`) on the right at `white/50`, separated from the body by `border-b border-white/20 pb-4`. The number turns white on card hover.
- **Body order:** category row → title (24/30px, weight 800) → description (`white/85`, 14/16px) → feature list → link-arrow.
- **Image frame:** 24px radius, `white/30` rim, `shadow-xl`, `aspect-[4/3]` → `5:4` at `lg`, `object-cover`, `group-hover:scale-105` over 700ms, teal scrim fading from 60% to 30% on hover.
- Rows repeat with 64–128px vertical space; the composition never changes orientation inside one section.

### Sub-Service Tile
Smaller relative of the service row, used in 3-column grids: 16px radius, white 5% fill, `white/20` rim, 20px padding, title 18/20px weight 800, description 14px `white/70`, 4–8px gap; hover fills to 10% and lifts 4px (`-translate-y-1`) over 300ms. No shine, no sparkle — decoration stops at card scale.

### Numeric Display
Service numbers and stats are the only mono text. They are set at weight 900 with −0.025em tracking, at `white/30` (list rows) or `white/50` (card header) at rest, and go to `white` on hover of the containing pane. In the stats banner each value is `1.875rem → 2.25rem @640 → 3rem @1024`, over an uppercase 12–14px label at `white/80`, separated by `divide-x divide-white/20` at `md` and `divide-y` below it.

### Section Header
The standard opening of every section: an optional glass badge (uppercase label), then `<h2>` at 30/36/48px weight 900 tracking-tight, then one description paragraph at `white/90` weight 500, max-width `3xl` by default (`2xl` on service pages). Alignment defaults to left; `center` exists but is reserved for CTA banners. Bottom margin is 48–96px (`mb-12`/`mb-16`/`mb-20`/`mb-24`) — headers never sit closer than 48px to their content.

### Breadcrumb
A single row of 12px `white/70` links separated by 14px `ChevronRight` at `white/40`, with the current page at `white/95`. Hover raises a link to pure white over 300ms; there is no background, no pill, no underline. It always starts with `Start` and mirrors the URL hierarchy exactly.

### Media Blocks
Photography is always inside a 24px-radius frame with a `white/25–30` rim and a teal-tinted scrim, never bare and never circular. Images are the only elements that scale on hover (1.05, 700ms, `ease-out`) and the only elements allowed `priority` loading — hero and service hero images.

### Navigation
The bar has exactly two states, toggled at `scrollY > 20`, and both are 300ms `transition-all`:
- **At top:** transparent, 20px vertical padding, white links at 95% with `drop-shadow-sm`, logo at 36px height with `drop-shadow-md`.
- **Scrolled:** white 80% fill, `backdrop-blur-md`, `border-b border-charcoal/10`, `shadow-sm`, 14px vertical padding, charcoal links at 90%, logo 44px without shadow. This is the *only* light surface in the product; it exists so navigation stays readable over photography.

Desktop links are 14px → 16px at `lg`, weight 600, tracking-wide, with a 1.5px underline that grows from 0 to 100% width over 300ms (white at top, charcoal when scrolled). The persistent call CTA at the right is a glass button (`12px` radius, `20px 10px`, blur, `shadow-sm` → `shadow-md`, phone icon 16px): over the hero it is white 15% with a white rim and hovers to a white fill with charcoal text; once scrolled it becomes charcoal 5% with a charcoal rim and hovers to a charcoal fill with white text.

The services dropdown is an 820px-max panel (`min(92vw, 820px)`) centered under its trigger, 24px radius, white 10% fill, `blur-2xl`, `white/20` rim, `shadow-2xl`, with a 2px white gradient accent line across its top edge. Inside: an 11px uppercase header row (`white/70`, `border-b white/15`), a 3-column group grid divided by `white/10`, 12px-radius rows that fill to `white/10` on hover, group headings at weight 800 with a 14px arrow, sub-items at 14px weight 600 with a 12px `white/60` description clamped to one line — and a footer bar holding a 12px site note plus an "Alle Leistungen" link.

Mobile replaces everything with a hamburger (40px target, 8px radius, black 20% fill at top / white 20% when scrolled) that opens a sheet: full-width, `#406D72` at 95% opacity, `blur-xl`, `border-b white/15`, `shadow-xl`, 16px side padding. Rows are `12px` radius at `12px 16px`, expanding groups indent 16px with an 11px uppercase group label, and the sheet always ends with a full-width call button above a `border-t white/15`.

### Footer
A second teal surface separated from the page by a 1px white gradient hairline, the 28px dot grid at 10%, and a soft white 5% glow ellipse behind the CTA. Three stacked bands:
1. **CTA pane** (`#kontakt`): a frosted `GlassCard` with 32–56px padding, badge + 30/36/48px headline + one paragraph on the left, and one glass (phone) plus one solid (email) button on the right; stacks to a column below `lg`.
2. **Directory grid** (12 columns): brand capsule 5 columns (white logo inverted via `brightness-0 invert`, 16px radius, white 10% fill), two link columns of 2 (12–14px uppercase headings with a `border-b white/20`, 14px links with a `›` glyph that turns white and shifts 6px right on hover), and a contact column of 3 (rows at 12px radius, white 10% fill, `white/20` rim, icon chip 16px radius at white 15%; hover flips the whole row to a white fill with teal text).
3. **Legal bar:** 12–14px at `white/75`, copyright left, `Impressum`/`Datenschutz` right separated by a `white/30` bullet, hover underline with 4px offset.

### Known Implementation Gaps (documented, not endorsed)
- The dropdown's `animate-in fade-in slide-in-from-top-2` classes are inert: no animation plugin is installed, so the panel pops. Add a keyframe or the plugin before treating entrance animation as part of the language.
- `group-hover:scale-102` on the footer logo capsule is legal in Tailwind v4 (numeric scale is generated dynamically) but is a 2% nudge nobody can perceive; use the standard 1.05 step instead.
- Geist Sans/Mono are downloaded in `app/layout.tsx` and registered as `--font-geist-sans`/`--font-geist-mono`, but `@theme` never maps `--font-sans`, so the built CSS still resolves `font-sans` to `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, …`. Either wire the variable or stop loading the font; do not document a typeface the page doesn't paint.
- No `:focus-visible` styling and no skip-link exist anywhere; keyboard focus falls back to the UA ring. New components should add a 2px white ring with a 2px teal offset rather than inventing a glow.
- `silver`, `slate-gray`, `cream` (and their `brand-*` aliases) are declared but unused; `#406D72` is additionally hard-coded inline in nine places instead of referencing `brand-teal`.
- There are no form controls in the product. The only conversion paths are `tel:`, `mailto:` and the `#kontakt` CTA pane — do not infer an input style from a design that has none.

### Utility Cheat Sheet
The token names in the frontmatter map one-to-one onto utilities already in use. Reach for these strings before writing a one-off value:

| Intent | Value | Utility |
| --- | --- | --- |
| Page floor | `#406D72` | `bg-brand-teal` |
| Glass fill, rest / hover / nested / whisper | 10 / 15 / 5 / 3% white | `bg-white/10` · `bg-white/15` · `bg-white/5` · `bg-white/[0.03]` |
| Glass rim, soft / row / card / button / hover | 10 / 20 / 25 / 40 / 50% | `border-white/10` · `/20` · `/25` · `/40` · `/50` |
| Blur, tile / default / section / panel | 4 / 12 / 24 / 40px | `backdrop-blur-sm` · `-md` · `-xl` · `-2xl` |
| Shadow, control / card / pane | sm / xl / 2xl | `shadow-sm` · `shadow-xl` · `shadow-2xl` |
| Radius, control / object / container / pill | 12 / 16 / 24 / full | `rounded-xl` · `rounded-2xl` · `rounded-3xl` · `rounded-full` |
| Text, primary / body / secondary / muted / faint | 100 / 85 / 70 / 50 / 30% | `text-white` · `text-white/85` · `/70` · `/50` · `/30` |
| Heading tracking | −0.025em | `tracking-tight` |
| Label tracking | 0.1em | `tracking-widest` |
| Container | 1280px, 24–48–80px gutters | `max-w-7xl px-6 sm:px-12 lg:px-20` |
| Section rhythm | 96 → 144px | `pt-24 pb-24 sm:pb-32 lg:pb-36` |

## Do's and Don'ts

### Do:
- **Do** build every new surface from the four-part glass recipe (tint + rim + blur + shadow) on the `#406D72` floor; a component that needs a different ground is a redesign, not a component.
- **Do** let radius climb with size: 12px controls, 16px objects, 24px containers, pill badges.
- **Do** give each card exactly one action, and make it a link-arrow unless the card is the page's primary conversion point.
- **Do** set headings at weight 900 (display/headline) or 800 (title), and body at 400–500; the jump between them is the hierarchy.
- **Do** set every sub-12px label in uppercase, weight 800, 0.1em tracking.
- **Do** reserve monospace for digits only, at `white/30–50` at rest and white on hover.
- **Do** express hover as one combined gesture: +5% fill, one step stronger rim, translate ≤6px, 300ms on controls or 500–700ms on cards.
- **Do** keep every duration inside `{200, 300, 500, 700, 1000}ms` and use `ease-out` for transforms.
- **Do** mark decoration (`FloatingDecorations`, `ShineEffect`, `SparkleIcon`, the dot grid) with `aria-hidden="true"` and `pointer-events-none`.
- **Do** keep body copy at `white/85` or brighter on the teal floor; `white/70` is the floor for anything at 14px or larger.
- **Do** preserve the page stack when composing a new page: fixed photograph → teal floor → 28px dot grid → floating icons → glass panes → white text.
- **Do** add a 2px white `:focus-visible` ring with a 2px teal offset when you create any new interactive element — the current absence is a gap, not a style.

### Don't:
- **Don't** introduce a second hue, a color gradient mesh, or any colored shadow; the system has exactly one teal plus the single emerald availability dot.
- **Don't** use an opaque panel. Maximum glass fill is 15%; if content needs separation, add blur or rim.
- **Don't** place charcoal or black text on the teal floor, and don't place white text on a white fill (solid buttons invert to teal labels for this reason).
- **Don't** use borders thicker than 1px, `ring-*` utilities, or `shadow-inner`; the only heavy lines are the three prescribed accent underlines.
- **Don't** clip corners, cut diagonals, or use blobs/hexagons; geometry is rectangles, pills, rotated icons and the skewed shine.
- **Don't** scale a container on hover, animate longer than 1000ms, or add bounce/spring easing.
- **Don't** add a third decoration type — shine and sparkle are already the full allowance.
- **Don't** center long paragraphs; center alignment belongs to CTA banners and stat blocks only.
- **Don't** use more than two weights inside one text block, and never 700 against 800.
- **Don't** reach for `silver`, `slate-gray` or `cream`, or hard-code `#406D72` inline — they are either unused tokens or bypasses of `brand-teal`.
- **Don't** copy the known gaps: inert `animate-in`/`fade-in`/`slide-in-from-*` classes, or a font that is downloaded but never mapped.
- **Don't** invent input, table, tooltip or modal styles from scratch; none exist in the product, so a new pattern must first be designed against these tokens and added to this file.
