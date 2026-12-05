#!/usr/bin/env node
/**
 * Post-build SEO gate. Run after `next build`:
 *
 *   node scripts/check-seo.mjs
 *
 * Checks every prerendered page in `out/` for the things a crawler relies on,
 * and fails the process (exit 1) when one of them regresses. It is deliberately
 * dependency-free so it can run anywhere the build runs.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "out");
const BASE = "https://mkreinigungrottweil.de";

/* Arial advance widths per 1000 units — approximates Google's SERP rendering. */
const W = {
  " ": 278, "!": 278, '"': 355, "#": 556, $: 556, "%": 889, "&": 667, "'": 191,
  "(": 333, ")": 333, "*": 389, "+": 584, ",": 278, "-": 333, ".": 278, "/": 278,
  ":": 278, ";": 278, "<": 584, "=": 584, ">": 584, "?": 556, "@": 1015,
  "A": 667, "B": 667, "C": 722, "D": 722, "E": 667, "F": 611, "G": 778, "H": 722,
  "I": 278, "J": 500, "K": 667, "L": 556, "M": 833, "N": 722, "O": 778, "P": 667,
  "Q": 778, "R": 722, "S": 667, "T": 611, "U": 722, "V": 667, "W": 944, "X": 667,
  "Y": 667, "Z": 611, "[": 278, "]": 278, "^": 469, _: 556,
  "a": 556, "b": 556, "c": 500, "d": 556, "e": 556, "f": 278, "g": 556, "h": 556,
  "i": 222, "j": 222, "k": 500, "l": 222, "m": 833, "n": 556, "o": 556, "p": 556,
  "q": 556, "r": 333, "s": 500, "t": 278, "u": 556, "v": 500, "w": 722, "x": 500,
  "y": 500, "z": 500, "{": 334, "|": 260, "}": 334, "~": 584,
  "ä": 556, "ö": 556, "ü": 556, "Ä": 667, "Ö": 778, "Ü": 722, "ß": 611,
  "€": 556, "–": 556, "—": 1000, "’": 191, "„": 333, "“": 333,
};

const pixelWidth = (text) => {
  let units = 0;
  for (const char of text) units += W[char] ?? 556;
  return Math.round((units / 1000) * 20);
};

const decode = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ");

const failures = [];
const fail = (message) => failures.push(message);

/* ------------------------------------------------------------------ */

const pages = [];
(function walk(dir, prefix = "") {
  for (const entry of readdirSync(dir)) {
    if (["_next", "api", "img", "services", "sa"].includes(entry)) continue;
    const absolute = path.join(dir, entry);
    if (statSync(absolute).isDirectory()) {
      walk(absolute, path.join(prefix, entry));
    } else if (entry.endsWith(".html") && !entry.startsWith("__")) {
      pages.push({ rel: path.join(prefix, entry), absolute });
    }
  }
})(OUT);

const is404 = (rel) => rel.startsWith("404") || rel.startsWith("_not-found");
const routeOf = (rel) => {
  const dir = path.dirname(rel);
  return dir === "." ? "/" : `/${dir.split(path.sep).join("/")}/`;
};

const titles = new Map();
let checked = 0;

for (const { rel, absolute } of pages) {
  const html = readFileSync(absolute, "utf8");
  const route = routeOf(rel);
  const label = is404(rel) ? "404" : route;

  const titleTags = [...html.matchAll(/<title[^>]*>(.*?)<\/title>/gs)];
  if (titleTags.length !== 1) {
    fail(`${label}: ${titleTags.length} <title> tags (expected 1)`);
  }
  const title = titleTags[0] ? decode(titleTags[0][1].trim()) : "";
  if (!title) fail(`${label}: empty title`);

  if (!is404(rel)) {
    const width = pixelWidth(title);
    if (width > 600) fail(`${label}: title is ${width}px wide (>600, will truncate)`);
    if (title.length < 30) fail(`${label}: title is only ${title.length} chars`);
    if (titles.has(title)) fail(`${label}: duplicate title also used by ${titles.get(title)}`);
    else titles.set(title, label);
  }

  const description = html.match(/<meta name="description" content="([^"]*)"/);
  const desc = description ? decode(description[1]) : "";
  if (!is404(rel)) {
    if (!desc) fail(`${label}: missing meta description`);
    else if (desc.length < 50 || desc.length > 165) {
      fail(`${label}: meta description is ${desc.length} chars (want 50–165)`);
    }
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!is404(rel)) {
    if (!canonical) fail(`${label}: missing canonical`);
    else if (canonical[1] !== `${BASE}${route}`) {
      fail(`${label}: canonical ${canonical[1]} !== ${BASE}${route}`);
    }
  }

  const og = Object.fromEntries(
    [...html.matchAll(/property="og:([a-z_:]+)" content="([^"]*)"/g)].map((m) => [m[1], m[2]]),
  );
  for (const key of ["title", "description", "url", "type", "site_name", "locale", "image"]) {
    if (!og[key]) fail(`${label}: missing og:${key}`);
  }
  if (og.image && og.image.endsWith("/")) fail(`${label}: og:image ends with a slash`);

  const twitter = Object.fromEntries(
    [...html.matchAll(/name="twitter:([a-z_:]+)" content="([^"]*)"/g)].map((m) => [m[1], m[2]]),
  );
  if (twitter.card !== "summary_large_image") {
    fail(`${label}: twitter:card is ${twitter.card ?? "missing"}`);
  }
  for (const key of ["title", "description", "image"]) {
    if (!twitter[key]) fail(`${label}: missing twitter:${key}`);
  }

  const robots = html.match(/<meta name="robots" content="([^"]*)"/);
  if (is404(rel)) {
    if (!robots || !robots[1].includes("noindex")) fail(`${label}: not noindex`);
  } else if (!robots || !robots[1].includes("index")) {
    fail(`${label}: not indexable`);
  }

  const body = html.split("<body")[1] ?? "";
  const levels = [...body.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  if (!is404(rel) && levels.filter((level) => level === 1).length !== 1) {
    fail(`${label}: ${levels.filter((l) => l === 1).length} h1 elements`);
  }
  for (let i = 1; i < levels.length; i += 1) {
    if (levels[i] > levels[i - 1] + 1) {
      fail(`${label}: heading jumps h${levels[i - 1]} → h${levels[i]}`);
      break;
    }
  }

  for (const tag of body.matchAll(/<img[^>]*>/g)) {
    if (!/alt="[^"]*"/.test(tag[0])) fail(`${label}: <img> without alt`);
  }

  const blocks = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>(.*?)<\/script>/gs)];
  if (blocks.length === 0) fail(`${label}: no JSON-LD`);
  for (const block of blocks) {
    try {
      const parsed = JSON.parse(block[1]);
      if (parsed["@context"] !== "https://schema.org") fail(`${label}: JSON-LD without @context`);
      const nodes = parsed["@graph"] ?? [parsed];
      if (!nodes.every((node) => node["@type"])) fail(`${label}: JSON-LD node without @type`);
    } catch (error) {
      fail(`${label}: invalid JSON-LD (${error.message})`);
    }
  }

  for (const link of body.matchAll(/<a[^>]+href="(\/[^"#?]*)"/g)) {
    const target = decodeURIComponent(link[1]).replace(/^\/+|\/+$/g, "");
    if (!target) continue;
    const candidates = [
      path.join(OUT, target, "index.html"),
      path.join(OUT, `${target}.html`),
    ];
    if (!candidates.some((candidate) => statSync(candidate, { throwIfNoEntry: false }))) {
      fail(`${label}: broken internal link ${link[1]}`);
    }
  }

  checked += 1;
}

/* robots.txt + sitemap.xml ------------------------------------------ */

const robotsTxt = path.join(OUT, "robots.txt");
const sitemapXml = path.join(OUT, "sitemap.xml");

if (!statSync(robotsTxt, { throwIfNoEntry: false })) {
  fail("robots.txt is missing from out/");
} else {
  const robots = readFileSync(robotsTxt, "utf8");
  if (!robots.includes("Sitemap:")) fail("robots.txt does not reference the sitemap");
}

if (!statSync(sitemapXml, { throwIfNoEntry: false })) {
  fail("sitemap.xml is missing from out/");
} else {
  const sitemap = readFileSync(sitemapXml, "utf8");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (urls.length === 0) fail("sitemap.xml contains no URLs");

  for (const url of urls) {
    if (!url.startsWith(`${BASE}/`)) fail(`sitemap URL outside the canonical host: ${url}`);
    if (url !== `${BASE}/` && !url.endsWith("/")) {
      fail(`sitemap URL without a trailing slash would redirect: ${url}`);
    }
    const rel = url.replace(`${BASE}/`, "").replace(/\/$/, "");
    const file = rel === "" ? path.join(OUT, "index.html") : path.join(OUT, rel, "index.html");
    if (!statSync(file, { throwIfNoEntry: false })) {
      fail(`sitemap URL has no built page: ${url}`);
    }
  }
  const expected = pages.filter((page) => !is404(page.rel)).length;
  if (urls.length !== expected) {
    fail(`sitemap has ${urls.length} URLs but there are ${expected} indexable pages`);
  }
}

/* ------------------------------------------------------------------ */

if (failures.length > 0) {
  console.error(`SEO check failed (${failures.length}):`);
  for (const failure of failures) console.error(`  ✗ ${failure}`);
  process.exit(1);
}

console.log(`SEO check passed — ${checked} pages, ${titles.size} unique titles.`);
