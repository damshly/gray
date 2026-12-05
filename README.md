# MK Reinigung Rottweil — Website

Statische Marketing-Website der MK Reinigung Rottweil, gebaut mit Next.js 16
(App Router), React 19, TypeScript und Tailwind CSS v4. Das Ergebnis ist ein
reiner Static-Export, der auf Hostinger (Apache/LiteSpeed) ausgeliefert wird.

## Entwicklung

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint     # ESLint
pnpm build    # erzeugt out/
```

## Deployment

Der Build schreibt in `out/`. Dieses Verzeichnis wird unverändert in das
Dokumentverzeichnis des Hostings hochgeladen; `public/.htaccess` liegt danach
im Wurzelverzeichnis und steuert Weiterleitungen, Fehlerseiten, Sicherheits-
und Cache-Header.

**Wichtig:** `next.config.ts` setzt `trailingSlash: true`. Jede Route wird als
`route/index.html` ausgegeben. Ohne diese Einstellung liefert der Server auf
`/leistungen/` eine 403-Antwort, weil der Ordner zwar existiert, aber keine
Indexdatei enthält.

Checkliste nach dem Upload:

1. `https://mkreinigungrottweil.de/robots.txt` → 200, `text/plain`
2. `https://mkreinigungrottweil.de/sitemap.xml` → 200, 18 URLs
3. Jede Route ohne und mit Schrägstrich → 200 (`/kontakt`, `/kontakt/`)
4. `https://www.mkreinigungrottweil.de/` → 301 auf die Domain ohne `www`
5. Eine erfundene URL → die deutsche 404-Seite, nicht die Hostinger-Seite

## Umgebungsvariablen

Alle optional; ohne Wert bleibt die jeweilige Funktion deaktiviert.

| Variable | Wirkung |
|---|---|
| `NEXT_PUBLIC_GA_ID` | GA4-Mess-ID (`G-XXXXXXX`). Lädt gtag und die Ereignisse `generate_lead`, `phone_click`, `email_click`. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Inhalt des `google-site-verification`-Meta-Tags. |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Inhalt von `msvalidate.01`. |

Werte werden **zur Build-Zeit** eingebettet, nicht zur Laufzeit:

```bash
NEXT_PUBLIC_GA_ID=G-XXXXXXX pnpm build
```

Siehe `.env.example`.

## Bilder

`next/image` kann im Static-Export nicht skalieren. Deshalb werden die
responsiven WebP-Varianten vorab erzeugt und über ein Manifest ausgeliefert:

```bash
node scripts/build-images.mjs          # public/img/*.webp + lib/image-manifest.json
node scripts/build-social-images.mjs   # public/img/og/*.jpg, Icons, favicon.ico
```

Beide Skripte brauchen ImageMagick (`magick`) und werden **manuell** ausgeführt;
die Ergebnisse sind eingecheckt, damit der Build keine Bildwerkzeuge benötigt.
Nach dem Austausch eines Fotos beide Skripte erneut ausführen.

## SEO

- Canonical, Open Graph und Twitter werden zentral über
  `config/seo.ts → pageMetadata()` gesetzt. Neue Seiten müssen diese Funktion
  verwenden, sonst fehlt der Canonical.
- Strukturierte Daten: `lib/schema.ts` (LocalBusiness, WebSite, BreadcrumbList,
  Service) — gerendert über `components/seo/json-ld.tsx`.
- `app/robots.ts` und `app/sitemap.ts` benötigen
  `export const dynamic = "force-static"`, sonst bricht der Build mit
  `output: "export"` ab.
- Der vollständige Audit liegt in `docs/seo-audit.md`.

## Projektstruktur

```
app/          Routen, Layout, Metadaten, robots/sitemap
components/   Abschnitte und UI-Primitive
config/       Inhalte, Navigation, SEO-Helfer
lib/          Schema.org, Analytics, Bild-Manifest
public/       Statische Dateien inkl. .htaccess
scripts/      Bild-Pipelines
docs/         Audits und Projektberichte
```
