# Architecture & Visual-Design Audit — MK Reinigung (gray prototype)

**Date:** 2026-10-11 · **Repo:** `/home/damshly/github/gray` (branch `main`, single commit `9753481`)
**Task:** Trello `[DEV] Audit code architecture and visual design before implementation`
**Related:** `docs/project-audit.md` (production-readiness audit, 2026-10-11)
**Scope constraint:** REPORT ONLY — the sole permitted change is this file. No product code, styles, assets, config, dependencies, existing docs, or `AGENTS.md` were modified. No fixes implemented, no commit/push/deploy.

## 1. Scope and methodology

- Read the full Trello task card and its acceptance criteria first; inspected `git status` before any work.
- Read-only inspection of: route tree (`app/`), all components (`components/`), configs (`config/`, `types/`), styles (`app/globals.css`), `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `public/` assets, git history.
- Ran `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`; recorded real exit codes and output (§8).
- Browser/visual verification: **not performed** — Playwright has no usable browser in this environment (`Chromium distribution 'chrome' is not found at /opt/google/chrome/chrome`). A dev server exists on `:3000`, but per the task spec a running server does not prove visual verification. All visual/responsive findings below are therefore **static-analysis findings** (class/token/markup review), marked with confidence levels. No rendered-page claims are made.
- Every High-severity claim was re-verified against actual code during this session (2026-10-11). Preliminary findings from the earlier read-only pass were not trusted blindly; each was re-grepped before inclusion.

## 2. Architecture, maintainability, duplication, unnecessary complexity

**Overall:** a small, coherent App-Router marketing site. 3 routes + 2 dynamic segments, ~25 components, 4 config modules, 1 shared `types/index.ts`. No state management, no data fetching, no API routes, no forms — all content is static config rendered at build time. Dependencies are minimal and justified (`next`, `react`, `react-dom`, `lucide-react`, `tailwindcss` + Tailwind v4 PostCSS). No `any`, no `console.*`, no TODO/FIXME markers, no unused imports beyond 4 lint warnings (§8). TypeScript is strict with clean prop typing throughout.

**Good architecture to preserve (keep, do not rewrite):**
- `config/services.ts` as the single content model (3 services × 3 sub-services, per-page `metaTitle`/`metaDescription`, image + alt per service).
- `config/navigation.ts` deriving the Leistungen dropdown from `servicesData` — nav cannot drift from content.
- `generateStaticParams` in both dynamic segments deriving paths from the same data — build output proves 19 static pages with zero dead service links.
- Reusable `components/ui/` primitives (`Button`, `Badge`, `GlassCard`, `SectionHeader`) used consistently across pages.

## 3. Data flow and sources of truth

```
config/services.ts (servicesData)
 ├─> config/navigation.ts → Navbar dropdown + footer links
 ├─> app/leistungen/page.tsx (overview + sub-service links)
 ├─> app/leistungen/[slug]/page.tsx (static params, metadata, detail)
 └─> app/leistungen/[slug]/[subSlug]/page.tsx (static params, metadata, detail)
config/site.ts (brand/contact) → layout metadata, Navbar tel:, Hero, Footer
config/why-us.tsx → WhyUs section (homepage only)
```

No competing sources of truth. No CMS/admin needed — the card forbids proposing one without demonstrated need, and there is none: content volume is ~12 pages from one typed file. Risk for structural change: any move away from this file (CMS, CMS-like abstraction) would add failure modes for zero demonstrated benefit. **Recommendation: keep.**

## 4. Visual design, responsive behavior, accessibility, semantic HTML (static review only)

- **Design language:** consistent teal `#406D72` + glassmorphism tokens (`app/globals.css` `@theme`), Geist type, black-weight headlines, uppercase tracking-widest labels, alternating image/text rhythm. Suited to a trustworthy local cleaning business; distinctive enough to preserve.
- **Responsive:** Tailwind breakpoints (`sm`/`md`/`lg`) used throughout; grid collapses (`grid-cols-2 md:grid-cols-4` in `stats-banner.tsx:18`, `lg:grid-cols-12` service layouts). Not visually verified at any width — recorded as limitation.
- **Accessibility (static):** decorative layers correctly `aria-hidden`; all content images carry `alt`; mobile menu button has `aria-label`. Gaps listed as findings F-04/F-05.
- **Semantic HTML:** one `h1` per detail page; `SectionHeader` renders `h2`; breadcrumbs use `<nav>` but without `aria-label`; `GlassCard` exposes an `onClick` prop on a `<div>` with no keyboard affordance (currently unused — latent risk).

## 5. Findings

### F-01 · Dead entrance-animation classes on the nav dropdown
- **Severity:** Low · **Type:** Confirmed defect · **Confidence:** high
- **Evidence:** `components/ui/nav-dropdown.tsx:33-35` uses `animate-in fade-in slide-in-from-top-2 duration-200`. `package.json` has no `tailwindcss-animate`/`tw-animate-css`; `app/globals.css` has no `@plugin`. Re-verified 2026-10-11 via grep: exactly one usage, zero plugin references.
- **Impact:** dropdown appears with no entrance animation; dead classes mislead future maintainers into thinking animation is handled.
- **Recommendation:** fix (install the plugin *or* delete the three dead classes — deletion is the smaller change). **Scope:** 1 file. **AC:** `pnpm build` PASS; dropdown opens/closes identically minus phantom classes; no new dependency unless animation is explicitly wanted.

### F-02 · Unused component API surface (over-abstraction)
- **Severity:** Low · **Type:** Maintainability risk · **Confidence:** high
- **Evidence:** `GlassCard` props `variant`/`rounded`/`onClick` (`components/ui/glass-card.tsx:11-13`) — no call site passes them (all use defaults; verified via grep over `app/` + `components/`). `SectionHeader` props `badgeNode`/`align`/`maxWidth` (`components/ui/section-header.tsx:6-12`) — same, all defaults. `Button` variants `glass-scrolled`/`link-arrow` (`components/ui/button.tsx:43-50`) — unused; `target`/`rel` pass-throughs unused.
- **Impact:** larger API than the codebase needs; invites inconsistent future use; `onClick`-on-`div` is a latent a11y trap.
- **Recommendation:** simplify later (remove or document unused props), not before feature work. **Scope:** `components/ui/` only. **AC:** `tsc` + `lint` PASS; no visual change.

### F-03 · Duplicated breadcrumb markup + inconsistent `#kontakt` hrefs
- **Severity:** Medium · **Type:** Maintainability risk (minor UX inconsistency) · **Confidence:** high
- **Evidence:** hand-written breadcrumb `<nav>` blocks in `app/leistungen/[slug]/page.tsx:51-61` and `app/leistungen/[slug]/[subSlug]/page.tsx:57-74` (copy-paste, no `aria-label`). CTA hrefs: bare `#kontakt` in `components/hero/index.tsx:56` and `components/services/service-action-link.tsx:7` vs `/#kontakt` in `app/leistungen/page.tsx:113`, `[slug]/page.tsx:96`, `[subSlug]/page.tsx:96`. Footer anchor `id="kontakt"` (`components/footer/index.tsx:21`) renders on all pages via layout, so nothing is broken — but subpage CTAs navigate home instead of scrolling in place.
- **Impact:** three copies to keep in sync; surprising navigation from subpages.
- **Recommendation:** fix — extract one `Breadcrumb` component; standardize CTA hrefs. **Scope:** 4–5 files, no visual redesign. **AC:** identical rendered output; keyboard/screen-reader pass on breadcrumbs; `build` PASS.

### F-04 · Dropdown/menu accessibility gaps
- **Severity:** Medium · **Type:** UX-accessibility issue · **Confidence:** high (static; interaction not browser-verified)
- **Evidence:** `components/navbar/index.tsx:61-75` dropdown toggle is a `<button>` with no `aria-expanded`/`aria-haspopup`; `components/ui/nav-dropdown.tsx:18-29` closes on outside-mousedown only, no Escape handling; mobile menu button (`navbar/index.tsx:125-132`) has `aria-label` but no `aria-expanded`.
- **Impact:** screen-reader and keyboard users get no state announcement; keyboard users cannot dismiss the panel with Escape.
- **Recommendation:** fix before further feature work (small, isolated). **Scope:** `navbar/index.tsx`, `nav-dropdown.tsx`. **AC:** `aria-expanded` announced; Escape closes and returns focus; click-outside still works; `lint` PASS.

### F-05 · Unlabeled breadcrumb navigation landmarks
- **Severity:** Low · **Type:** UX-accessibility issue · **Confidence:** high
- **Evidence:** `<nav>` elements cited in F-03 have no `aria-label` (two breadcrumb navs + footer nav regions).
- **Impact:** assistive tech announces generic "navigation" landmarks users cannot distinguish.
- **Recommendation:** fix together with F-03 (one-line addition per nav). **AC:** landmarks uniquely labeled; no visual change.

### F-06 · Sub-service `id`/`slug` mismatch + unreferenced public assets
- **Severity:** Low · **Type:** Maintainability risk · **Confidence:** high
- **Evidence:** `config/services.ts:210-211` — `id: "grundreinigung-boeden"` vs `slug: "bodengrundrreinigung"` (lookup is by slug, so nothing breaks). `public/MK.jpeg` and `public/logo2.png` have no referencing imports (verified via grep; only mention is the prior audit doc).
- **Impact:** confusion during future edits; dead weight in `public/`.
- **Recommendation:** simplify later — align id/slug; confirm asset usage with client, then remove or keep deliberately. **Scope:** 1 config + `public/`. **AC:** all 9 nested URLs still build; no broken image references.

### F-07 · Heavy unoptimized imagery (carried, still unmeasured)
- **Severity:** Medium · **Type:** Maintainability risk (performance) · **Confidence:** medium (weights verified, render impact not measured — no browser)
- **Evidence:** `public/services-1.jpg` (~2.1 MB), `services-2.jpg` (~2.3 MB), `services-3.jpg` (~1.9 MB), `hero.jpg` (~759 KB). `next.config.ts` image optimization is configured but no measurement exists.
- **Impact:** likely LCP penalty on mobile; unverified without browser tooling.
- **Recommendation:** compress/convert to WebP/AVIF at build-asset level later; measure after. **AC:** byte size reduced ≥50% with no visible regression (requires the browser verification currently blocked).

### Subjective notes (explicitly NOT findings — do not act on without client direction)
- Glassmorphism density is high but coherent; do not redesign for novelty.
- Arabic code comments in `components/services/index.tsx:12`, `service-card.tsx:39,42` — cosmetic cleanup only.
- Hero badge trailing-whitespace artifact (`hero/index.tsx:38`) and prototype copy typos belong to the content-reconciliation task, not to architecture work.

## 6. Overall assessment, preserve/fix/simplify, sequence

1. **Overall health:** good foundation for a small marketing site. Static checks green, single source of truth, minimal justified dependencies, consistent design system. **Limitation:** no browser verification was possible, so responsive/rendered-quality claims are excluded.
2. **Preserve as-is:** `config/services.ts` model + derived navigation/static-params; `components/ui/` primitives and the teal/glass visual language; dependency set (no additions without need).
3. **Must fix before further feature work:** F-03 (breadcrumb component + CTA href consistency) and F-04 (dropdown/menu a11y) — both small, isolated, and they gate safe navigation work.
4. **Simplify later:** F-02 (unused props), F-06 (id/slug + dead assets), F-07 (image weights), F-01 (dead animation classes — or fix with plugin if motion is wanted).
5. **Prioritized small-step sequence:** (1) breadcrumb + CTA consistency → (2) dropdown/menu a11y → (3) dead animation classes → (4) unused-prop cleanup → (5) asset/id hygiene → (6) image compression with measurement. **Do NOT:** introduce a CMS/admin, redesign the visual language, add state/data layers, or refactor `servicesData` flow.
6. **Single safest/highest-value first task:** F-03 breadcrumb extraction + CTA href standardization — it removes the only duplicated structural markup, fixes the one surprising navigation behavior, is fully testable via `build` + static inspection, and touches no visual design or content.

## 7. Prioritized remediation plan (with dependencies and acceptance criteria)

| # | Task | Depends on | Files/areas | Acceptance criteria |
|---|------|-----------|-------------|---------------------|
| 1 | Extract shared `Breadcrumb`, standardize `#kontakt` hrefs (F-03 + F-05 labels) | — | new `components/ui/breadcrumb.tsx`, `[slug]/page.tsx`, `[subSlug]/page.tsx`, hero, service-action-link | identical render; labeled landmarks; `build` PASS |
| 2 | Dropdown/menu a11y: `aria-expanded`/`haspopup`, Escape-to-close + focus return (F-04) | — (parallelizable with 1) | `navbar/index.tsx`, `nav-dropdown.tsx` | announced state; Escape works; `lint` PASS |
| 3 | Resolve dead `animate-in` classes (F-01) | 2 (same files) | `nav-dropdown.tsx` (+ manifest only if plugin chosen) | no dead classes; `build` PASS |
| 4 | Remove/document unused component props (F-02) | 1–3 | `components/ui/*` | `tsc` + `lint` PASS; zero visual diff |
| 5 | Align sub-service id/slug; resolve `MK.jpeg`/`logo2.png` (F-06) | content task | `config/services.ts`, `public/` | all nested URLs build; no dangling refs |
| 6 | Compress hero/service images + measure LCP (F-07) | browser tooling | `public/*.jpg`, `next.config.ts` | ≥50% smaller; no visual regression |

## 8. Validation results and limitations

- `pnpm lint` → **PASS** (exit 0; 0 errors, 4 warnings: unused `_parent` ×2 in `[slug]`/`[subSlug]` metadata fns, unused `ArrowRight` in `leistungen/page.tsx` and `footer/index.tsx`).
- `pnpm exec tsc --noEmit` → **PASS** (exit 0, no output). Note: `package.json` defines no `typecheck` script; this is the project's appropriate direct TypeScript check.
- `pnpm build` → **PASS** (exit 0; 19 static pages; known `metadataBase` warning carried from prior audit).
- No test runner exists (`package.json` scripts: `dev`, `build`, `start`, `lint`) → automated tests **not applicable**.
- Browser/responsive/console verification → **BLOCKED**: Playwright reports `Chromium distribution 'chrome' is not found`; installing a browser would modify the environment outside the permitted scope. A dev server on `:3000` exists but was not used as evidence for any rendered claim.
- No secrets, env values, or private client data appear in this report.
