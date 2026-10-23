# Content Reconciliation Audit — Website vs. Client Source Documents

**Date:** 2026-10-11 · **Repo:** `/home/damshly/github/gray` (branch `main`, commit `9753481`)
**Task type:** REPORT ONLY — no fixes implemented, no copy rewritten, no files modified except this report.

## 1. Audit scope and methodology

Compared the live implementation (source code, not rendered pages) against the two client documents. Read both Markdown sources completely before evaluating. Inspected: `app/page.tsx`, `app/layout.tsx`, `app/leistungen/page.tsx`, `app/leistungen/[slug]/page.tsx`, `app/leistungen/[slug]/[subSlug]/page.tsx`, `app/impressum/page.tsx`, `app/datenschutz/page.tsx`, `config/site.ts`, `config/services.ts`, `config/navigation.ts`, `config/why-us.tsx`, `components/hero/index.tsx`, `components/navbar/index.tsx`, `components/footer/index.tsx`, `components/services/*`, `components/why-us/*`. Verified presence/absence of key copy via targeted searches (e.g. zero hits for FAQ/Ablauf/town names/`Persönliche Abstimmung` outside prior audit docs). No browser verification performed; all findings are source-level and cited with file:line.

## 2. Source documents reviewed

- `/home/damshly/client-sources/mk-reinigung/STARTSEITE.md` — homepage blueprint: SEO data, header/nav, hero, trust bar, company intro, 3 service cards, Zielgruppen, Warum-MK (6 points), 4-step Ablauf, local-SEO section with town list, 6 FAQs, final CTA, footer structure, Bildplan, page order (§0–§14). Working source; DOCX not parsed per instructions.
- `/home/damshly/client-sources/mk-reinigung/الخدمات.md` — services content: overview, Unterhaltsreinigung + sub-sections (Büro, Praxis/Kanzlei, Gewerbe/Industrie, off-hours, intervals, quality, local close), Glas & Fenster (Fenster, Glas für Unternehmen, Fassaden, Wintergarten/Lichtband, access, local close), Grund/Bau/Sonder (Grund-, Baugrob-, Bauend-, Boden-, Sonderbedarf, Renovierung, Gewerbe/Privat, local close), Zielgruppen, regelmäßig/einmalig, local close, 6 FAQs, final CTA.

## 3. Executive summary

The website and the client documents describe the same company and the same three service pillars, but **the homepage matches the client blueprint in structure only ~30%**: Trust Bar, company intro, Zielgruppen section, Warum-MK points, 4-step Ablauf, local-SEO section with towns, and both FAQ blocks are entirely absent. The implemented H1, SEO title, meta description, hero copy, and most CTAs differ from the client-specified wording — including the legally sensitive switch from client-mandated **"unverbindlich"** to site-invented **"kostenlos"**. Service pages overlap topically but add specific techniques, materials, audiences, and absolute guarantees (certified disinfectants, guaranteed streak-free results, 100%/24/7 claims, eco products, pricing transparency) that appear nowhere in the client documents. Real contact details exist in neither the site (placeholders) nor the documents (marked "echte …" TBD) — they must come from the client directly.

## 4. Overall content-alignment assessment

| Area | Alignment |
|---|---|
| Service pillars (3) and names | Strong — same 3 services, same slugs/routing |
| Homepage section order/coverage (§14) | Weak — 7 of 11 content sections missing |
| H1 / SEO title / meta description | Contradicted (client wording specified, site differs) |
| CTAs | Contradicted ("kostenlos" vs mandated "unverbindlich") |
| Service detail claims | Partial — core topics match, specifics largely invented |
| Target audiences | Partial — generic mention only, no Zielgruppen section |
| Geography | Partial — "Rottweil und Umgebung" matches; town list missing |
| Workflow/process | Missing — no Ablauf section |
| FAQ | Missing — both blocks, no FAQ page/link |
| Contact/legal facts | Unverifiable — placeholders on site, TBD in docs |
| Imagery | Unverifiable statically — client demands real team/object photos |

## 5. Confirmed mismatches

### C-01 · Homepage H1 is not the client H1 — Critical — `/`
- **Implementation:** `components/hero/index.tsx:41-45` renders H1 = tagline `Sauberkeit & Werterhalt` (from `config/site.ts:6`).
- **Source:** STARTSEITE §0 (`H1 der Seite: Reinigung in Rottweil, die zu Ihrem Objekt passt`) and §2 (`## Saubere Räume. Gepflegte Objekte…`).
- **Why it matters:** H1 is the top SEO and messaging signal; client explicitly specified it.
- **Action:** replace with client H1; needs no new approval (client-specified), but confirm no newer wording exists. **Client approval: no (use specified text).**

### C-02 · SEO title and meta description differ from client spec — Critical — `/`
- **Implementation:** `app/layout.tsx:18-21` title `MK Reinigung Rottweil | Professionelle Reinigungsdienste`; description `config/site.ts:7-8` ("Professionelle Reinigungslösungen … garantieren wir makellose Reinheit …").
- **Source:** STARTSEITE §0 — title `Reinigungsfirma Rottweil | MK Reinigung`; meta `MK Reinigung in Rottweil: Unterhalts-, Büro-, Fenster-, Glas-, Grund- und Baureinigung für Gewerbe und Privatkunden. Jetzt unverbindlich anfragen.`
- **Why it matters:** title/meta are specified verbatim; current text also contains an unverified guarantee (see U-01).
- **Action:** adopt client title/meta verbatim. **Client approval: no.**

### C-03 · Hero badge, headline, and paragraph are site-invented — High — `/`
- **Implementation:** badge `MK / Reinigung Rottweil x` incl. stray trailing "x" (`hero/index.tsx:35-39`); paragraph = site.ts guarantee copy (`hero/index.tsx:47-53`); single CTA.
- **Source:** STARTSEITE §2 — badge `Reinigungsservice in Rottweil`; H2 `Saubere Räume. Gepflegte Objekte. Ein Service, der zu Ihnen passt.`; paragraphs §2:65-67 ("Ob Büro, Praxis, Gewerbeobjekt oder private Räume …"); **two** CTAs (`[Unverbindliches Angebot anfragen]`, `[Leistungen ansehen]`).
- **Action:** rebuild hero copy from §2; remove stray "x". **Client approval: no.**

### C-04 · "Kostenlos" CTA wording contradicts mandated "unverbindlich" — High — site-wide
- **Implementation:** `Kostenloses Angebot anfordern` (`hero/index.tsx:57`), `Kostenlos anfragen` (`app/leistungen/page.tsx:114`, `[subSlug]/page.tsx:97`), `Jetzt kostenloses Angebot anfordern!` (`config/services.ts:42,150`).
- **Source:** every client CTA says "unverbindlich" (STARTSEITE §0:19, §2:69, §8:336, §10:403, §11:426; الخدمات:13, 314, 322). "Kostenlos" (free of charge) appears nowhere.
- **Why it matters:** "kostenlos" promises a free service element the client never approved — conversion- and legally sensitive.
- **Action:** replace all "kostenlos" CTA/meta instances with client CTA wording per section. **Client approval: no (mandated term).**

### C-05 · Service-card descriptions and item lists differ from client cards — Medium — `/`, `/leistungen`
- **Implementation:** card descriptions + 4 features each (`config/services.ts:12-17, 87-93, 161-167`); overview page renders them (`app/leistungen/page.tsx:57-98`).
- **Source:** STARTSEITE §5 — different short descriptions and `Unter anderem:` lists, e.g. Card 01 lists `Büroreinigung, Praxis- & Kanzleireinigung, Gewerereinigung, regelmäßige Unterhaltsreinigung`; Card 02 lists `Fensterreinigung, Glasreinigung, Schaufenster, Glasfassaden & größere Glasflächen`; Card 03 lists `Grundreinigung, Baugrobreinigung, Bauendreinigung, Boden-Grundreinigung`.
- **Action:** rewrite card copy/lists from §5. **Client approval: no.**

### C-06 · Spelling deviations from client terms — Medium — `/leistungen/*`, metas
- **Implementation:** `Baugrobrreinigung` (`services.ts:178,188,190`), `Boden-Grundrreinigung` + slug `bodengrundrreinigung` (`services.ts:211-212,222,224`), `maßgeschneiderten` (`site.ts:8`, `hero/index.tsx:52`, `services.ts:12`).
- **Source:** STARTSEITE §5/§14 uses `Baugrobreinigung`, `Boden-Grundreinigung`; standard German is `Baugrobreinigung` / `maßgeschneidert`.
- **Note:** the client doc itself spells `Baugrobreinigung` (nonstandard); do not silently "fix" against the client — confirm standard spelling with client.
- **Action:** adopt standard German spellings; confirm `Baugrob*` with client. **Client approval: yes (orthography).**

### C-07 · Header nav/CTA deviates from client nav — Medium — site-wide header
- **Implementation:** `Start, Leistungen (+mega-dropdown), Über MK, Kontakt` + `Direkt anrufen` (`config/navigation.ts:4-27`, `navbar/index.tsx:119`).
- **Source:** STARTSEITE §1/§14 — `Startseite, Leistungen (3 sub-items only), Über uns, Kontakt` + CTA `[ Angebot anfragen ]`.
- **Action:** rename items, reduce dropdown to 3 service links per spec (deep links stay on pages), replace/extend header CTA. **Client approval: no.**

### C-08 · Footer structure and links deviate; contact is placeholder — Medium — site-wide footer
- **Implementation:** columns Navigation/Leistungen/Kontakt + CTA box (`footer/index.tsx:19-198`); phone `+491234567890`, email `info@mk-reinigung.de` (`site.ts:10-12`).
- **Source:** STARTSEITE §12 — columns LEISTUNGEN / UNTERNEHMEN (`Über MK Reinigung`, `Kontakt`) / SERVICE (`Angebot anfragen`, `FAQ`) / KONTAKT (`echte Telefonnummer, echte E-Mail, echte Geschäftsadresse`) / Rechtliches.
- **Action:** restructure footer per §12; contact rows await Q-01 answers — do not publish placeholders. **Client approval: yes (details).**

### C-09 · Praxis copy makes certification/disinfection claims absent from source — High — `/leistungen/unterhaltsreinigung/praxisreinigung`
- **Implementation:** `mit zertifizierten Desinfektionsmitteln`, `strengen Anforderungen`, `Desinfektion von Kontaktflächen`, `Hygieneabfällen`, `Anwälte und Behörden` (`services.ts:50-59` + meta).
- **Source:** الخدمات:43-49 — gepflegter Eindruck, sensible Bereiche, Abstimmung; no disinfection, certification, waste-disposal, or lawyer/authority wording anywhere in either document.
- **Why it matters:** health-related qualification claims; highest factual risk on the site.
- **Action:** rewrite strictly from الخدمات:43-49; drop all certification/disinfection claims unless proven (Q-06). **Client approval: yes.**

### C-10 · Cleaning intervals reduced vs. source — Medium — `/leistungen/unterhaltsreinigung`
- **Implementation:** `Tägliche oder wöchentliche Reinigungszyklen` (`services.ts:14`).
- **Source:** الخدمات:71-76 — `täglich, mehrmals pro Woche, wöchentlich, nach individuellem Reinigungsplan`.
- **Action:** restore full interval range incl. individual plan. **Client approval: no.**

## 6. Unsupported additions and potentially unverified claims

### U-01 · Absolute guarantees — High — `/`, `/leistungen/glasreinigung/fensterreinigung`
- `Mit MK garantieren wir makellose Reinheit` (`site.ts:8`, `hero/index.tsx:52`); `Streifenfreies Reinigungsergebnis garantiert` (`services.ts:109`). Client tone is `zuverlässig, gründlich, passend` — no guarantees anywhere. **Action:** remove or replace with client tone. **Approval: yes if any guarantee is kept.**

### U-02 · Disinfection complex in Unterhalt copy — High — `/leistungen/unterhaltsreinigung`
- `Hygienische Desinfektion von Kontaktflächen` (`services.ts:15`), meta `Desinfektion und umweltschonende Mittel` (`services.ts:24`). Neither document mentions Desinfektion for maintenance cleaning. **Action:** remove. **Approval: yes if kept.**

### U-03 · Eco-product claims — Medium — `/`, `/leistungen/unterhaltsreinigung`
- `Umweltschonende Reinigungsmittel` (`services.ts:17`); `Ökologische Reinigungsmittel … biologisch abbaubar …` (`why-us.tsx:24-26`). Absent from both documents. **Action:** remove unless proven (Q-06). **Approval: yes.**

### U-04 · Numeric/credibility absolutes — Medium — `/` (WhyUs + stats)
- `100% Zuverlässigkeit`, `garantierte Pünktlichkeit` (`why-us.tsx:16-18`); `100% Kundenzufriedenheit`, `24/7 Flexibler Service`, `Top Preis-Leistungs-Verhältnis` (`why-us.tsx:40-43`); `faire/transparente Preise, keine versteckten Nebenkosten` (`why-us.tsx:30-34`). Client supports only: persönlicher Ansprechpartner/direkte verlässliche Kommunikation (STARTSEITE §7:284-286); intervals "soweit organisatorisch möglich" (الخدمات:63); no numbers, no pricing statements. **Action:** remove numbers/pricing claims; keep Ansprechpartner point reworded from source. **Approval: yes.**

### U-05 · Invented technique/material/audience specifics — Medium — service sub-pages
| Location | Site claim | Source reality |
|---|---|---|
| `services.ts:127-129` (Fassade) | Hubarbeitsbühnen, Spezialtechnik, Wartungsverträge | `örtliche Bedingungen prüfen, Vorgehen abstimmen` (الخدمات:142-146) |
| `services.ts:215-224` (Boden) | Stein/PVC/Parkett/Teppich/Fliesen, Wachs, Versiegelung, Nassextraktion | generic intensive-care wording (الخدمات:200-206) |
| `services.ts:182-187` (Baugrob) | Schutt/Entsorgung/Maschineneinsatz specifics | generic grobe Verschmutzungen entfernen (الخدمات:184-188) |
| `services.ts:199-203` (Bauend) | Kleber-/Farb-/Kalkreste, Bauträger-Übergabe | `Böden, Oberflächen, Fenster und weitere Bereiche` (الخدمات:190-198) |
| `services.ts:68-73` (Gewerbe) | Produktionsanlagen, Öl-/Fettrückstände, laufender Betrieb | `Werkstätten, Lager, Betriebsflächen… Rhythmus besprechen` (الخدمات:51-57) |
| `services.ts:36,38` (Büro) | Verbrauchsmaterial-Auffüllung, Wochenend-Termine | area list only (الخدمات:33-42); off-hours `soweit organisatorisch möglich` (الخدمات:59-65) |
| `services.ts:59` (Praxis meta) | `Anwälte und Behörden` | `Praxen, Kanzleien` only |
**Action:** strip to source wording or prove each via Q-03/Q-06. **Approval: yes.**

### U-06 · Invented service-page SEO titles/metas — Low — `/leistungen/*`
- All `metaTitle`/`metaDescription` in `services.ts` are site-written; client specified only homepage SEO. Reasonable craft, but unapproved. **Action:** keep structure, get client sign-off on wording. **Approval: yes (lightweight).**

### U-07 · Wintergarten specifics (Moos/Algen) — Low — `/leistungen/glasreinigung/wintergartenreinigung`
- `services.ts:141-147` adds moss/algae removal; source (الخدمات:136-140) is generic (`klare Sicht, mehr Licht`). **Action:** trim to source. **Approval: no.**

## 7. Missing content

- **M-01 · Critical — `/`:** Trust Bar (§3), Intro `Reinigung ist mehr als nur Sauberkeit` (§4), Zielgruppen (§6), Warum-MK 6 points (§7), Ablauf 4 Schritte (§8), Local-SEO section + towns (§9), FAQ (§10) — all absent; `app/page.tsx` renders only Hero/Services/WhyUs.
- **M-02 · High — `/leistungen/grundreinigung`:** `Sonderreinigung nach Bedarf`, `Reinigung nach Renovierung/Umbau`, `Regelmäßig oder einmalig` (الخدمات:208-272) — no equivalents.
- **M-03 · High — site-wide:** both FAQ blocks (STARTSEITE §10, الخدمات:286-314); no FAQ section, page, or footer link.
- **M-04 · High — `/`:** town list `Rottweil, Zimmern ob Rottweil, Niedereschach, Wellendingen, Dietingen, Deißlingen` (STARTSEITE:369) — absent; local-SEO gap.
- **M-05 · Medium:** `Über uns` page (`Mehr über MK Reinigung` button §4:114; nav §1) — only `#ueber-mk` anchor exists.
- **M-06 · Medium:** inquiry flow pages/wording (`Jetzt Anfrage senden` §8:336, `Anfrage für Reinigung in Rottweil` الخدمات:284) — only tel/mailto/anchors exist.
- **M-07 · Medium:** second hero CTA `Leistungen ansehen` (§2:71); client card button labels (`Unterhaltsreinigung entdecken`, etc., §5).
- **M-08 · Low:** standalone card items `Schaufenster`, `Glasreinigung` (Card 02), `Grundreinigung` (Card 03) as listed in §5:178-207.

## 8. Page-by-page reconciliation

- **`/` (Hero):** C-01, C-02, C-03, C-04; missing trust bar (M-01), intro (M-01), second CTA (M-07).
- **`/` (Services section):** C-05; shows feature lists where client wants `Unter anderem` item lists; sub-service detail links go beyond client homepage spec (tolerable — matches Leistungen depth) but see Q-03.
- **`/` (WhyUs):** replaces client Warum-MK 6 points (M-01) with 4 invented reasons + stats (U-03, U-04); only Ansprechpartner has partial source support.
- **`/` (missing):** Zielgruppen (M-01), Ablauf (M-01), Local SEO + towns (M-01, M-04), FAQ (M-03), Final CTA per §11 wording (current footer CTA `Bereit für makellose Sauberkeit?` is site-invented).
- **`/leistungen`:** header/meta site-invented (U-06); CTA `Kostenlos anfragen` (C-04); otherwise structurally close to client Leistungen depth.
- **`/leistungen/unterhaltsreinigung` (+3 subs):** C-09, C-10, U-02, U-05 rows; Büro/Praxis/Gewerbe core topics match source sections.
- **`/leistungen/glasreinigung` (+3 subs):** U-01 (Fenster guarantee), U-05 Fassade row, U-07; otherwise closest to source (Rahmen/Falze/Fensterbänke correctly included).
- **`/leistungen/grundreinigung` (+3 subs):** U-05 rows, C-06 typos, M-02 (Sonderbedarf/Renovierung/einmalig absent).
- **`/impressum`, `/datenschutz`:** placeholder shells — not covered by client docs; legal source unknown (Q-08).
- **Nav/footer:** C-07, C-08.

## 9. Potential improvements (NOT defects — do not treat as requirements)

- **I-01:** alt texts are serviceable; align with Bildplan real-photo requirement once assets are confirmed (Q-07).
- **I-02:** technical SEO (metadataBase, sitemap, robots) from prior audits — independent of copy approval.
- **I-03:** breadcrumb/CTA-href consistency — architecture track, no copy impact.
- **I-04:** WhyUs could adopt client H2 `Was Ihnen bei MK Reinigung wichtig sein darf` tone if rebuilt from §7.

## 10. Questions requiring client clarification

- **Q-01 · Critical:** real phone, email, business address (in neither site nor docs; docs say `echte …` TBD, STARTSEITE:460-464).
- **Q-02 · Critical:** are exactly `Zimmern ob Rottweil, Niedereschach, Wellendingen, Dietingen, Deißlingen` the served towns (STARTSEITE:369-371 says list only actually-served cities)?
- **Q-03 · High:** are all 9 sub-services actually offered, incl. standalone Schaufenster/Glasreinigung/Grundreinigung and Sonderreinigung scope? (STARTSEITE:691 gates sub-pages on actual offering.)
- **Q-04 · High:** Besichtigung or only Abstimmung for step 02 (STARTSEITE:314)?
- **Q-05 · Medium:** confirm standard spellings (`Baugrobreinigung`, `Boden-Grundreinigung`, `maßgeschneidert`).
- **Q-06 · Medium:** are eco products, certified disinfection, off-hours/weekend service, 24/7 availability, pricing-transparency statements true — or must they go?
- **Q-07 · Low:** real team/object/Rottweil photos available per Bildplan (§13)?
- **Q-08 · Low:** source for Impressum/Datenschutz content (not in client docs)?

## 11. Prioritized correction plan

1. **Phase 0 — client answers:** Q-01, Q-02, Q-03, Q-04 (blocks contact, local SEO, sub-service scope).
2. **Phase 1 — SEO-critical:** C-01, C-02, C-03 (H1/title/meta/hero from spec, verbatim).
3. **Phase 2 — claims hygiene:** C-04 (`kostenlos`→`unverbindlich` everywhere), U-01, U-02, C-09 (guarantees/disinfection/certification out unless proven).
4. **Phase 3 — missing sections:** M-01 (trust bar, intro, Zielgruppen, Warum-MK, Ablauf, local+towns, FAQ), M-02, M-03, M-04.
5. **Phase 4 — structure/wording:** C-05, C-07, C-08, M-05, M-06, M-07, U-04 (stats/reasons rewrite), U-05 (trim specifics), U-06 sign-off.
6. **Phase 5 — polish:** C-06, C-10, M-08, U-07.

## 12. Acceptance checklist for a future implementation task

- [ ] H1/title/meta on `/` match STARTSEITE §0 verbatim.
- [ ] Zero occurrences of `kostenlos` in CTAs/metas; client CTA labels per section.
- [ ] No guarantee/certification/disinfection/eco/numeric/pricing claim without a cited client source or written approval.
- [ ] All 7 missing homepage sections built from client wording (§3, §4, §6, §7, §8, §9, §10).
- [ ] Town list present exactly as client-confirmed (Q-02).
- [ ] Real contact details live; no placeholder phone/email anywhere (`+491234567890`, `info@mk-reinigung.de` gone).
- [ ] FAQ content live and footer-linked; `Über uns` and inquiry flow resolved per Q-03–Q-05.
- [ ] Standard German spellings throughout; sub-service scope matches Q-03 answers.
- [ ] `pnpm lint` + `tsc --noEmit` + `pnpm build` PASS after edits.

## 13. Limitations and items that could not be verified

- No browser verification performed (report-only task; no rendered-page claims).
- Markdown conversions taken as working sources; DOCX originals not parsed per instructions.
- Image authenticity (real team vs stock) cannot be verified from code; flagged as Q-07, not as confirmed mismatch.
- Whether omitted specifics (U-05) are factually false vs merely unapproved is unknowable from the docs — classified as unsupported, requiring proof or removal.
- Contact, legal, certification, and coverage facts appear in neither source — all flagged unverified (Q-01, Q-08), never assumed.

## Appendix — compact comparison table (headlines)

| Topic | Client source | Current implementation | Finding | Recommended action |
|---|---|---|---|---|
| H1 `/` | `Reinigung in Rottweil, die zu Ihrem Objekt passt` (§0) | `Sauberkeit & Werterhalt` (hero:41-45) | C-01 Critical mismatch | adopt verbatim |
| SEO title/meta | `Reinigungsfirma Rottweil \| MK Reinigung` + §0 meta | site-written title/desc (layout:18-21, site.ts:7-8) | C-02 Critical mismatch | adopt verbatim |
| CTA term | `unverbindlich` throughout | `kostenlos…` (hero:57, services.ts:42,150, …) | C-04 High mismatch | replace everywhere |
| Hero | badge/H2/paragraphs/2 CTAs (§2) | invented badge+copy/1 CTA (hero:35-57) | C-03 High mismatch | rebuild from §2 |
| Praxis claims | gepflegter Eindruck, Abstimmung (S:43-49) | zertifizierte Desinfektion etc. (services.ts:50-59) | C-09 High mismatch | rewrite from source |
| Guarantees/eco/stats | absent (tone: zuverlässig/gründlich/passend) | U-01–U-04 claims site-wide | U High/Med unsupported | remove or prove |
| Homepage sections | 11 ordered sections (§14) | Hero/Services/WhyUs only | M-01 Critical missing | build from wording |
| Towns | 5 named towns (§9:369) | none | M-04 High missing | add after Q-02 |
| FAQ | 12 Q&A (both docs) | none | M-03 High missing | build + footer link |
| Contact facts | `echte …` TBD (§12) | placeholder tel/mail | Q-01 Critical unknown | ask client |
