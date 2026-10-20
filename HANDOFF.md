# Handoff — MK Reinigung website

**Status:** start page rebuilt, audited and corrected. Core pages still to build.
**Last update:** 2026-10-20
**Branch:** `cline/eeee1` (worktree `/home/damshly/.cline/worktrees/eeee1/gray`)

---

## 1. What is done and committed

| Commit | Scope |
| --- | --- |
| `e7d6c38` | `DESIGN.md` + `.impeccable/design.json` — the normative Klarheitsglas design system record |
| `0eaeb22` | `mk/` — Drive content snapshot (5 documents) + index tooling |
| `4c1c239` | `feat(home)` — rebuilt start page |
| `313890b` | `docs` — handoff for the remaining core pages |
| *(this commit)* | `fix(home)` — content-reconciliation corrections to the start page |

### Start page (`/`)

Rebuilt from `mk/docs/04-startseite.md` (Drive doc `STARTSEITE`, modified
2026-10-06). Section order follows the document's final page order (section 14
of the source):

```
Hero -> Trust bar -> Intro (About teaser) -> Leistungen (3 cards)
     -> Für wen? (Zielgruppen) -> Warum MK Reinigung? (6 values)
     -> Ablauf (4 steps) -> Local SEO (Rottweil) -> FAQ -> Final CTA
```

A follow-up commit applied the corrections from
`docs/content-reconciliation-audit.md` (critical items C-01…C-04, M-01, M-03,
M-04 and the `kostenlos` wording fix):

- **Hero.** H1 is now `Reinigung in Rottweil, die zu Ihrem Objekt passt`
  (source section 2), the sub-headline and intro paragraph are the source
  sentences, and the CTAs are `Unverbindliches Angebot anfragen` +
  `Leistungen ansehen` (source section 2).
- **Trust bar** (`components/home/trust-bar.tsx`) — the four short points from
  source section 3, directly below the hero.
- **Intro** (`components/home/about-teaser.tsx`) — source section 4, including
  the `Eine Reinigung muss im Alltag funktionieren` line.
- **Leistungen cards** — now carry the source's `Unter anderem` item lists
  (source section 5) instead of the invented feature lists, and the source
  card titles/links.
- **Warum MK Reinigung?** — all six source points (source section 7), replacing
  the four invented reasons and the invented stats.
- **Ablauf** — four steps exactly as in source section 8
  (`Anfrage` → `Bedarf klären` → `Angebot erhalten` → `Reinigung starten`).
  The source explicitly allows `Abstimmung` instead of `Besichtigung` when the
  company does not always inspect the site on site (audit Q-04 still open).
- **Local SEO section** (`components/home/local-area.tsx`) — source section 9.
  The town list (Rottweil, Zimmern ob Rottweil, Niedereschach, Wellendingen,
  Dietingen, Deißlingen) is **not** rendered, because the source says to list
  only the places the company actually serves and that is unconfirmed
  (open question 3 below).
- **`So arbeiten wir` removed.** It duplicated the `Warum MK` points verbatim
  and is not part of the source page order. The now-unused
  `workPrinciplesData` and the `WorkPrinciple` type were deleted with it.
- **`kostenlos` → `unverbindlich`** in the hero and the consultation CTA.
  The source never promises a free service.
- **`metadataBase`** added in `app/layout.tsx`, reading
  `NEXT_PUBLIC_SITE_URL` with a fallback. This removes the build warning and
  fixes absolute OG URLs. The fallback domain `https://www.mk-reinigung.de` is
  a **placeholder** — it is not confirmed in any Drive document and must be
  replaced with the real domain.

Notable decisions:

- **Copy lives in `config/home.ts`**, not in the component files. The shared
  service catalogue stays in `config/services.ts`; only the start-page preview
  text is in `config/home.ts` (`servicePreviewCopy`).
- **All start-page copy is traceable to the Drive document.** Only connective
  wording and section labels were added. Nothing was invented.
- **Sparse decoration density.** `FloatingDecorations` gained a
  `density="sparse"` mode used by the FAQ and the CTA. Full density on tall
  sections, sparse where content would otherwise be overlapped by the floating
  cleaning icons.
- **Hero seam fixed.** The hero photo now fades into the teal section floor
  (`components/hero/index.tsx` + `components/home/services-preview.tsx`) instead
  of ending on a hard edge.
- **No duplicate CTA.** The CTA block was removed from the footer; the closing
  CTA is now its own reusable component (`components/consultation-cta`).
- **Focus treatment.** One global `:focus-visible` rule in `app/globals.css`
  (2px white ring, 2px offset) is the only focus style in the project.
- **Hero CTA** points to `/kontakt` (the page does not exist yet — see section 4).

---

## 2. Verification performed

| Check | Command | Result |
| --- | --- | --- |
| Production build | `pnpm build` | **PASS** — exit 0, 19 routes generated |
| Lint | `pnpm lint` | **PASS** — 0 errors, 3 warnings (pre-existing, in `app/leistungen/*`, untouched by this work) |
| Horizontal overflow | headless Chrome, 390px + 768px | **PASS** — `scrollWidth === clientWidth`, no overflowing elements (verified on the earlier homepage build) |
| Desktop layout | headless screenshot, 1440px | Reviewed section by section |
| Mobile layout | headless screenshot, 390px | Reviewed; the sparse-decoration change fixed the FAQ/CTA overlap |

Screenshots were produced in `/tmp` (`mk-home-*.png`, `mob*.jpg`) and are not
tracked in the repository. They are throwaway artefacts.

**Re-verification after the corrections in this commit:** `pnpm build` and
`pnpm lint` were re-run and both pass (see the commands and outcomes above).
The `metadataBase` build warning is now gone.

> **Not re-verified in this commit:** the responsive overflow checks and the
> visual screenshot review were performed on the earlier homepage build
> (`4c1c239`). The new trust bar and local-SEO section were not re-checked at
> 390px / 768px after the correction commit. Re-run them before shipping.

---

## 3. Content sources (all local, all verified)

`mk/` is a markdown snapshot of the Drive folder **«MK reinigung»**
(`1CI2QHBJW7CLxN--45vsJgIssQesLxwME`). Google Drive is the editing source of
truth; `mk/docs/` is a read-only mirror.

| Local file | Drive doc | Drive ID | Modified | Maps to |
| --- | --- | --- | --- | --- |
| `mk/docs/01-unterhalts-gebaeudereinigung.md` | New Service/1 | `1N-LdD0A5NrIefL_iQVQb52oSqdEUyb9CkpPAIzD0FQM` | 2026-10-19 | `/leistungen/unterhaltsreinigung` + 3 sub-pages |
| `mk/docs/02-glas-fassadenreinigung.md` | New Service-2 | `1_z_WGIfi7-66e9nfQ1cHhNIS1CqihPG9VXBma67BtTM` | 2026-10-19 | `/leistungen/glasreinigung` + 3 sub-pages |
| `mk/docs/03-grund-spezialreinigung.md` | New Service-3 | `14KpT-NsItqHO-FZzcwL_bVcVS-_qKpD9Ax18Rubyw0M` | 2026-10-19 | `/leistungen/grundreinigung` + 3 sub-pages |
| `mk/docs/04-startseite.md` | STARTSEITE | `1waHqXkYtDBApLbWGLH_4a8AIsVquR2Bw_srDQNKPigE` | 2026-10-06 | `/` — **done** |
| `mk/docs/05-leistungen.md` | الخدمات | `1b82ps8s7aXtIq2YhHfKQhxNcIbDbQJ3cy9InCg20cdI` | 2026-10-05 | `/leistungen` |

Regenerate the machine index after any content change:

```bash
node mk/tools/build-index.mjs
```

Note: `mk/README.md` and `mk/INDEX.md` still describe the earlier three-document
snapshot and claim `STARTSEITE` / `الخدمات` are *not* included. **They are now
included — those two documents need their prose updated.**

### Service page copy still not migrated

`config/services.ts` currently holds **older, invented marketing copy**
("Kontinuierliche Sauberkeit und Werterhalt…", "zertifizierte
Desinfektionsmittel"). The real copy for these pages is in `mk/docs/01…03`
(German + Arabic notes). This is the largest remaining content gap and should be
fixed as part of the `/leistungen` work.

---

## 4. Next tasks, in order

### 4.1 `/kontakt` — blocked on client data

The hero CTA, the about teaser and the CTA component already link here, so the
route must exist. Requirements:

- Consultation form (object type, service, message, contact details).
- Server Action or API route; no third-party form service, no new dependency.
- Reuse the existing focus-visible treatment and the glass/teal design tokens.
- The form needs a real delivery target (email). See the data-safety note below.

### 4.2 `/ueber-uns`

No dedicated Drive document exists. The only approved source material is the
introduction section of `mk/docs/04-startseite.md` (section 4, lines 87–121)
plus the values in section 7 (lines 273–316). Anything beyond that must be
asked for — do not invent team history, founding year, staff count or
certifications.

### 4.3 `/leistungen` hub + sub-pages

- Expand `/leistungen` into the real service hub using `mk/docs/05-leistungen.md`.
- Replace the invented copy in `config/services.ts` with the source text.
- The 9 sub-service routes from `mk/docs/01…03` (e.g. `/bueroreinigung`,
  `/fenster-glasreinigung`, `/bauendreinigung`) currently exist only as
  `/leistungen/[slug]/[subSlug]` with different slugs. Decide one strategy —
  either extend the existing nested route or introduce the flat URLs the Drive
  documents declare — and apply it consistently in `config/navigation.ts`.
- The Drive documents list **no SEO title or meta description** for the 9
  sub-pages. They must be written.

### 4.4 Cross-cutting cleanups

- `config/navigation.ts` still points `Über MK` and `Kontakt` at `/#ueber-mk`
  and `/#kontakt`, but the homepage no longer defines those anchors. Update to
  `/ueber-uns` and `/kontakt` once those routes exist.
- `app/leistungen/*` still uses `/#kontakt` for its CTA buttons — same change.
- **Replace the `metadataBase` fallback domain.** `app/layout.tsx` uses
  `https://www.mk-reinigung.de` as a placeholder; no Drive document confirms a
  domain. Set `NEXT_PUBLIC_SITE_URL` in the deployment environment.
- **Add the missing service-card images.** Source section 5 and the image plan
  (section 13) require a photo per Leistung card (Büro / Fenster /
  Bau-Grundreinigung). The homepage cards currently render without an image.
  Real MK photos are not available yet (see open question 6).
- `components/why-us/`, `components/services/`, `config/why-us.tsx` are now
  unused leftovers from the old homepage. Check and remove if truly dead.

---

## 5. Open questions for the client

These are **unverified** and must not be presented as facts on the site:

1. **Phone and email.** `config/site.ts` still carries the placeholder
   `+491234567890` / `info@mk-reinigung.de`. These are unconfirmed and are
   currently rendered in the CTA, the footer and the contact page.
2. **Legal notice data.** `Impressum` and `Datenschutz` need the real company
   name, address, managing director and tax number. See
   `mk/docs/04-startseite.md` section 12 for the placeholder structure.
3. **Service area.** The source names Rottweil, Zimmern ob Rottweil,
   Niedereschach, Wellendingen, Dietingen and Deißlingen — but the document
   explicitly says to list only the places the company actually serves. This
   needs confirmation.
4. **Do the 9 sub-services exist as separate services?** The source document
   closes with: "we can build Büroreinigung, Praxisreinigung, Fensterreinigung,
   Grundreinigung and Bauendreinigung as independent SEO pages **if these
   services are actually offered by MK**." That condition is unconfirmed.
5. **Form delivery.** Where should contact-form submissions go, and is there a
   mailbox that is actually monitored?
6. **Real photography.** The source image plan (section 13) asks for genuine
   photos of the MK team at work, of a modern office, of window cleaning and of
   the Rottweil area. The repository only has generic stock images
   (`hero.jpg`, `services-1..3.jpg`). Until real photos are supplied, the
   placeholders in use may misrepresent the service.

---

## 6. Rules for the next agent

- **Read `DESIGN.md` before writing UI.** New sections must recombine existing
  tokens (brand teal, glass cards, white type, Lucide icons, floating cleaning
  icons). Do not introduce new visual ideas.
- **Do not add dependencies, a CMS, an admin panel or a data layer.** Plain
  Next.js conventions only.
- **Copy comes from `mk/docs/`.** If a sentence is not in a Drive document, it
  must be connective wording only — and if in doubt, ask instead of writing.
- **Never present unconfirmed business data as real** (phone, email, address,
  certifications, guarantees, founding year).
- **Commit each finished page as its own commit.** The homepage is `4c1c239`;
  the next page gets the next commit.
- **Verify before reporting.** Run `pnpm build` and `pnpm lint`, state the exact
  commands and the actual PASS/FAIL outcome, and keep verified facts separate
  from assumptions and open questions.
- This repository has a Trello board (`MK Reinigung — Website`). Post the
  evidence-based result as a comment on the assigned card and keep the status
  factual.
