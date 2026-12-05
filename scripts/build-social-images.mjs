#!/usr/bin/env node
/**
 * Builds the social preview cards and the icon set.
 *
 * OG cards: 1200×630, photo panel on the left, brass logo on the ink panel on
 * the right — one consistent template, so every shared link looks deliberate.
 *
 * Icons: the MK monogram lifted from the client's logo (never redrawn or
 * recoloured, only cropped to a square) on the brand ink ground.
 *
 * Requires ImageMagick. Run manually, commit the output:
 *
 *   node scripts/build-social-images.mjs
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const OG_DIR = path.join(PUBLIC, "img", "og");
const TMP = path.join(ROOT, "node_modules", ".cache", "mk-social");

const INK = "#1D4145";
const CARD_W = 1200;
const CARD_H = 630;
const PHOTO_W = 760;

const magick = (...args) => execFileSync("magick", args, { stdio: "pipe" });

mkdirSync(OG_DIR, { recursive: true });
mkdirSync(TMP, { recursive: true });

const UMLAUTS = { ä: "ae", ö: "oe", ü: "ue", Ä: "Ae", Ö: "Oe", Ü: "Ue", ß: "ss" };
const slugify = (value) =>
  value
    .replace(/[äöüÄÖÜß]/g, (char) => UMLAUTS[char] ?? char)
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();

function buildCard({ name, photo }) {
  const panel = path.join(TMP, `${name}-panel.jpg`);
  const logo = path.join(TMP, "logo.png");
  const out = path.join(OG_DIR, `${name}.jpg`);

  magick(
    path.join(PUBLIC, photo),
    "-auto-orient",
    "-resize",
    `${PHOTO_W}x${CARD_H}^`,
    "-gravity",
    "center",
    "-extent",
    `${PHOTO_W}x${CARD_H}`,
    "-strip",
    "-quality",
    "86",
    panel,
  );

  magick(
    "-size",
    `${CARD_W}x${CARD_H}`,
    `xc:${INK}`,
    panel,
    "-geometry",
    "+0+0",
    "-composite",
    logo,
    "-geometry",
    `+${PHOTO_W + (CARD_W - PHOTO_W - 360) / 2}+${(CARD_H - 154) / 2}`,
    "-composite",
    "-stroke",
    "rgba(255,255,255,0.28)",
    "-strokewidth",
    "1",
    "-draw",
    `line ${PHOTO_W},0 ${PHOTO_W},${CARD_H}`,
    "-strip",
    "-quality",
    "88",
    out,
  );

  return out;
}

// The logo, scaled once for the cards.
magick(
  path.join(PUBLIC, "logo.png"),
  "-resize",
  "360x",
  "-strip",
  path.join(TMP, "logo.png"),
);

// ---------------------------------------------------------------------------
// Social preview cards
// ---------------------------------------------------------------------------
const cards = [
  { name: "default", photo: "hero.jpg" },
  { name: "leistungen", photo: "services/Gewerbe-Objektpflege.jpeg" },
  { name: "ueber-uns", photo: "about-team.jpg" },
  { name: "kontakt", photo: "services/Büro-Praxisreinigung.jpeg" },
];

const cardNames = new Set(cards.map((card) => card.name));

for (const entry of readdirSync(path.join(PUBLIC, "services"))) {
  if (!/\.(jpe?g|png)$/i.test(entry)) continue;
  const name = slugify(entry.replace(/\.[^.]+$/, ""));
  if (cardNames.has(name)) continue;
  cardNames.add(name);
  cards.push({ name, photo: `services/${entry}` });
}

for (const card of cards) buildCard(card);

// ---------------------------------------------------------------------------
// Icons — square crop of the monogram, nothing redrawn
// ---------------------------------------------------------------------------
const monogram = path.join(TMP, "monogram.png");
magick(
  path.join(PUBLIC, "logo.png"),
  "-crop",
  "310x327+0+0",
  "+repage",
  "-trim",
  "+repage",
  "-strip",
  monogram,
);

const squareIcon = (size, out) => {
  magick(
    "-size",
    `${size}x${size}`,
    `xc:${INK}`,
    "(",
    monogram,
    "-resize",
    `${Math.round(size * 0.74)}x${Math.round(size * 0.74)}`,
    ")",
    "-gravity",
    "center",
    "-composite",
    "-strip",
    "-define",
    "png:compression-level=9",
    out,
  );
};

squareIcon(512, path.join(ROOT, "app", "icon.png"));
squareIcon(180, path.join(ROOT, "app", "apple-icon.png"));

// Real multi-resolution ICO, replacing the 764×327 PNG that was misnamed .ico.
magick(
  path.join(ROOT, "app", "icon.png"),
  "-define",
  "icon:auto-resize=48,32,16",
  path.join(PUBLIC, "favicon.ico"),
);

// Open Graph card for the homepage is also the structured-data image.
writeFileSync(
  path.join(TMP, "og-summary.txt"),
  cards.map((card) => `/img/og/${card.name}.jpg`).join("\n") + "\n",
  "utf8",
);

console.log(`Built ${cards.length} social cards in public/img/og/`);
console.log("Built app/icon.png (512), app/apple-icon.png (180), public/favicon.ico");
