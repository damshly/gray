# MK Reinigung — Gray Prototype Audit & Production Foundation

**Date:** 2026-10-11
**Repo:** `/home/damshly/github/gray` (branch `main`, single commit `9753481`)
**Task:** Trello `[DEV] Audit gray prototype and define the production foundation`
**Scope constraint:** report-only — no product code changed. Permitted paths: `docs/project-audit.md`, `AGENTS.md`.

## 1. Executive summary & readiness assessment

The prototype is a coherent German-language marketing site (Next.js 16.3.3, React 19, Tailwind v4, TypeScript, pnpm) with a consistent glassmorphism/teal (`#406D72`) visual language, full service route tree, per-page metadata, and a passing lint/typecheck/build. It is a **solid visual and structural prototype, not production-ready**: legal pages are placeholders, all contact details are unverified, strong marketing claims are unsupported, SEO fundamentals (metadataBase, sitemap, robots, canonical, structured data) are missing, there is no contact/quote form or submission flow, and the client-document comparison is **BLOCKED** (no Dropbox integration available in this environment). No deployment, commit, or push was performed.

**Verdict: NOT production-ready. Do not publish or present contact/legal content as confirmed.**

## 2. Architecture / file map (actual paths)

- `app/layout.tsx` — root layout (`lang="de"`), global metadata, Navbar + Footer shell.
- `app/page.tsx` — homepage: Hero + Services + WhyUs.
- `app/leistungen/page.tsx` — services overview (3 services, sub-service link lists, CTA banner).
- `app/leistungen/[slug]/page.tsx` — service detail (breadcrumb, hero+image, sub-service grid); `generateStaticParams` from `servicesData`.
- `app/leistungen/[slug]/[subSlug]/page.tsx` — sub-service detail (breadcrumb, features card, related links); `generateStaticParams` flat-maps all sub-services.
- `app/impressum/page.tsx`, `app/datenschutz/page.tsx` — **placeholders** ("Inhalt folgt in Kürze.").
- `config/site.ts` — brand + contact (phone `+491234567890` / `info@mk-reinigung.de` — **unverified**).
- `config/services.ts` — single source of truth: 3 services × 3 sub-services, metadata per page.
- `config/navigation.ts` — main nav (anchor + dropdown generated from `servicesData`), footer links, legal links.
- `config/why-us.tsx` — 4 reasons + stats banner data.
- `components/hero/`, `components/navbar/`, `components/footer/` (contains `#kontakt` CTA + contact cards), `components/services/` (index, service-card, service-features, service-action-link), `components/why-us/`, `components/ui/` (button, badge, glass-card, nav-dropdown, section-header, floating-decorations, shine-effect, sparkle-icon).
- `types/index.ts` — NavLink, ServiceItem, SubService, SiteConfig, ReasonItem/StatItem.
- `app/globals.css` — Tailwind v4 `@theme` tokens (brand-teal `#406D72`, charcoal, slate-gray, silver, cream).
- `public/` — `hero.jpg` (~759 KB), `services-1/2/3.jpg` (~2 MB each), `logo.png`, `logo2.png`, `MK.jpeg` (unused? — no import found outside public).
- `next.config.ts` — `output: standalone`, image formats/device sizes, unsplash remote pattern.
- No `sitemap.ts`, `robots.ts`, `not-found.tsx`, `error.tsx`, `manifest`, tests, or form/API routes. No test/typecheck scripts in `package.json` (scripts: `dev`, `build`, `start`, `lint`).

## 3. Design system — preserve

- Teal `#406D72` + glassmorphism (backdrop-blur, white/10–15 surfaces, `GlassCard`, `ShineEffect`, `FloatingDecorations`).
- Typography: Geist sans/mono, black-weight German headlines, uppercase tracking-widest labels.
- Reusable primitives in `components/ui/` (`Button` variants incl. `glass`/`solid`, `Badge`, `SectionHeader`).
- Alternating image left/right on service cards (`imagePosition`).
- Preserve this direction; fix legibility risks (white-on-glass body copy) via contrast QA, not redesign.

## 4. Route / link inventory (build-verified)

Build output confirms **19 static pages**: `/`, `/datenschutz`, `/impressum`, `/leistungen`, 3× `/leistungen/[slug]`, 9× `/leistungen/[slug]/[subSlug]`, `/_not-found`. Every service URL in `config/services.ts` and every nav/footer/dropdown link resolves against an existing route template — **no dead service links found**. The backlog suspicion of a "deeper URL shape than the visible route tree" is **not confirmed**: `app/leistungen/[slug]/[subSlug]/page.tsx` exists and `generateStaticParams` covers all 9 nested URLs.

Issues found:
- `#kontakt` anchor lives only in `components/footer/index.tsx:21` (rendered on all pages via layout, so CTAs work) but href style is inconsistent: `Hero` and `ServiceActionLink` use bare `#kontakt`, service pages use `/#kontakt` (navigates home instead of scrolling in place). Minor UX inconsistency, not broken.
- `Über MK` (`/#ueber-mk`) targets `WhyUs` section on homepage only (`components/why-us/index.tsx:10`) — from subpages it returns home; acceptable but verify intended behavior.
- `public/MK.jpeg` and `public/logo2.png` have no referencing imports — confirm or remove.
- No custom 404 page; no sitemap/robots.

## 5. Client-document comparison — BLOCKED

Dropbox files `/MK reinigung/STARTSEITE.docx` and `/MK reinigung/الخدمات.docx` could **not** be accessed: no Dropbox integration is available in this environment (tool catalog contains Trello, Supabase, Playwright only; Dropbox search returns nothing). **No page/section-to-source map, no content-mismatch list, and no copy-approval claim is made.** This is the prerequisite for Trello card `[CONTENT] Reconcile website copy…` — that card stays blocked until the documents are provided.

## 6. Verified facts vs. assumptions/risks vs. client confirmations

**Verified facts (code/build):** stack versions above; 19 static routes build cleanly; single content source `config/services.ts`; legal pages are placeholders; no form/API/sitemap/robots/not-found; metadataBase unset (build warns, OG falls back to `http://localhost:3000`); images exist locally with alt text; anchors as inventoried; lint 0 errors/4 warnings; `tsc --noEmit` clean.
**Assumptions/risks (do not treat as approved):** all service copy, area claim "Rottweil und Umgebung", and any quality/coverage implication are prototype text only.
**Unsupported claims needing client proof or removal:** "garantieren … makellose Reinheit" (`config/site.ts:8`, hero), "Streifenfreies Reinigungsergebnis garantiert" (`config/services.ts:109`), "mit zertifizierten Desinfektionsmitteln" (uncertified claim, `config/services.ts:50,59`), "100% Zuverlässigkeit" / "100% Kundenzufriedenheit" / "24/7 Flexibler Service" (`config/why-us.tsx`), "garantierte Pünktlichkeit". **Typos:** "maßgeschneiderten" (site.ts, hero, services), "Baugrobrreinigung" (triple-r, should be Baugrobreinigung), "Boden-Grundrreinigung"/slug `bodengrundrreinigung` (extra r), stray trailing "x" in hero badge (`components/hero/index.tsx:38`), id/slug mismatch `grundreinigung-boeden` vs slug. Arabic-language code comments in `components/services/index.tsx`, `service-card.tsx` (non-user-facing, clean up).
**Client confirmations needed** (see Trello `[CLIENT]` card — authoritative): real phone/email, address vs. service-area wording, legal name + Impressum/Datenschutz content, final service list, approved imagery, primary CTA + quote process.

## 7. Contact / legal / SEO / accessibility / responsive / performance risks

- **Contact/lead flow:** no form, no API route, no tracking — CTAs are `tel:`/`mailto:` to **unverified** placeholders plus anchor scroll. No submission path to test.
- **Legal:** Impressum/Datenschutz are empty shells — launch-blocking; requires legally approved content.
- **SEO:** missing `metadataBase` (verified build warning), no sitemap/robots/canonical/JSON-LD, OG images use relative URLs, single generic root description; per-service titles/descriptions exist and are a good base.
- **Accessibility:** dropdown (`NavDropdown`) has no `aria-expanded`/`aria-haspopup`, no Escape-to-close, click-outside only; mobile menu button has `aria-label` but no `aria-expanded`; breadcrumb `nav` lacks `aria-label`; decorative layers correctly `aria-hidden`; white-on-glass contrast and keyboard/focus-order need manual QA (not run — no browser verification in this task).
- **Responsive:** Tailwind breakpoints used throughout; not visually verified at mobile/tablet/desktop in this audit.
- **Performance:** `services-*.jpg` ~2 MB each and `hero.jpg` ~759 KB are heavy for LCP; `next.config.ts` image optimization is configured (AVIF/WebP) but no lazy-loading strategy review or measurement was done.

## 8. Checks run (exact commands, results)

- `pnpm lint` → **PASS** (0 errors, 4 warnings: unused `_parent` ×2 in `[slug]`/`[subSlug]` metadata fns; unused `ArrowRight` in `leistungen/page.tsx` and `footer/index.tsx`).
- `pnpm exec tsc --noEmit` → **PASS** (exit 0, no output).
- `pnpm build` → **PASS** (exit 0; 19 static pages; one warning: metadataBase unset, OG falls back to `http://localhost:3000`).
- No test runner exists (`package.json` has no `test` script) → tests **BLOCKED / not applicable**.
- Dropbox comparison → **BLOCKED** (no integration available).
- Browser/responsive/a11y manual QA → **not run** (out of report-only scope; no browser session opened).

## 9. Prioritized implementation backlog (small tasks, acceptance criteria)

1. **[CONTENT] Reconcile copy with client documents** (depends on Dropbox access) — files: none until docs provided. AC: section-to-source map + discrepancy list; no invented facts. *Do first — everything else depends on approved copy.*
2. **[CLIENT] Confirm business details + legal content** — AC: each `[CLIENT]`-card item confirmed/NA with source; replaces placeholders in `config/site.ts`, Impressum, Datenschutz.
3. **[DEV] SEO foundation** — `app/layout.tsx` (metadataBase, OG/Twitter, canonical), `app/sitemap.ts`, `app/robots.ts`, JSON-LD. AC: build warning gone, sitemap lists all 16 content URLs, `next build` PASS.
4. **[DEV] Contact/quote flow** — define destination (form vs. phone/email), implement + validate. AC: CTA journey tested end-to-end, no placeholder details.
5. **[DEV] Copy fixes (typos + claim review)** — `config/services.ts`, `config/site.ts`, `components/hero/index.tsx`. AC: typos fixed, unsupported guarantees/certifications removed or client-approved.
6. **[DEV] A11y + responsive QA** — dropdown Escape/`aria-expanded`, mobile menu `aria-expanded`, breadcrumb `aria-label`, contrast, keyboard pass, 360/768/1280 screenshots. AC: documented manual QA results.
7. **[DEV] Performance pass** — compress `hero.jpg`/`services-*.jpg`, confirm `MK.jpeg`/`logo2.png` usage, measure LCP. AC: image weight reduced, no visual regression.
8. **[QA] Launch handoff** — clean install/build, route coverage (all 16 URLs), legal sign-off, deployment/rollback doc. AC: per Trello `[QA]` card checklist all PASS.

## 10. Recommended first task

**`[CONTENT] Reconcile website copy with the two client documents`** — it unblocks copy truth (claims, typos, service list), which gates the SEO, contact, legal, and QA tasks. It requires Dropbox access or the `.docx` files provided locally.
