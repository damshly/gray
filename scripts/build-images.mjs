#!/usr/bin/env node
/**
 * Builds responsive WebP variants for the photography used by the site and
 * writes the manifest that `components/ui/responsive-image.tsx` reads.
 *
 * Static export cannot use the Next.js image optimizer, so every <img> would
 * otherwise ship one oversized original. This pre-generates the widths that
 * the layouts actually ask for.
 *
 * Requires ImageMagick (`magick`). Run manually when source images change:
 *
 *   node scripts/build-images.mjs
 *
 * The generated files are committed, so deploying does not need ImageMagick.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const OUT_DIR = path.join(PUBLIC_DIR, "img");
const MANIFEST_PATH = path.join(ROOT, "lib", "image-manifest.json");

const LOGO_WIDTHS = [220, 440];
const HERO_WIDTHS = [960, 1440, 1920];
const CONTENT_WIDTHS = [480, 768, 1100];
const WIDE_WIDTHS = [640, 960, 1536];

/** ASCII-safe file stem so the deployed URLs never need percent-encoding. */
const UMLAUTS = { ä: "ae", ö: "oe", ü: "ue", Ä: "Ae", Ö: "Oe", Ü: "Ue", ß: "ss" };
const slugify = (value) =>
  value
    .replace(/[äöüÄÖÜß]/g, (char) => UMLAUTS[char] ?? char)
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();

const dimensions = (file) => {
  const [w, h] = execFileSync("magick", ["identify", "-format", "%w %h", file])
    .toString()
    .trim()
    .split(" ")
    .map(Number);
  return { width: w, height: h };
};

const jobs = [];

const add = (src, widths) => {
  const absolute = path.join(PUBLIC_DIR, src.replace(/^\//, ""));
  if (!statSync(absolute, { throwIfNoEntry: false })) {
    throw new Error(`Missing source image: ${src}`);
  }
  jobs.push({ src, absolute, widths });
};

add("/hero.jpg", HERO_WIDTHS);
add("/about-team.jpg", WIDE_WIDTHS);
add("/logo.png", LOGO_WIDTHS);
add("/logo2.png", LOGO_WIDTHS);

for (const file of readdirSync(path.join(PUBLIC_DIR, "services"))) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  add(`/services/${file}`, CONTENT_WIDTHS);
}

mkdirSync(OUT_DIR, { recursive: true });

const manifest = {};
let written = 0;

for (const job of jobs) {
  const { width: sourceWidth, height: sourceHeight } = dimensions(job.absolute);
  const stem = path.basename(job.src).replace(/\.[^.]+$/, "");
  const base = slugify(stem);
  const variants = [];

  for (const targetWidth of job.widths) {
    // Never upscale: skip widths at or above the source.
    if (targetWidth >= sourceWidth) continue;

    const name = `${base}-${targetWidth}.webp`;
    const output = path.join(OUT_DIR, name);

    execFileSync("magick", [
      job.absolute,
      "-auto-orient",
      "-resize",
      `${targetWidth}x>`,
      "-strip",
      "-quality",
      "80",
      "-define",
      "webp:method=6",
      output,
    ]);

    variants.push({
      width: targetWidth,
      height: Math.round((sourceHeight / sourceWidth) * targetWidth),
      url: `/img/${name}`,
    });
    written += 1;
  }

  manifest[job.src] = {
    width: sourceWidth,
    height: sourceHeight,
    variants,
  };
}

mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

const totalBytes = Object.values(manifest)
  .flatMap((entry) => entry.variants)
  .reduce((sum, variant) => sum + statSync(path.join(PUBLIC_DIR, variant.url)).size, 0);

console.log(
  `Generated ${written} WebP variants for ${jobs.length} sources ` +
    `(${(totalBytes / 1024 / 1024).toFixed(2)} MB total).`,
);
console.log(`Manifest: ${path.relative(ROOT, MANIFEST_PATH)}`);
