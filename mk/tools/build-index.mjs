#!/usr/bin/env node
/**
 * Builds mk/index.json: a machine-readable outline of every document in mk/docs.
 *
 * Usage:  node mk/tools/build-index.mjs
 *
 * The index is a snapshot of the Google Drive exports (see mk/README.md).
 * Re-run this script after adding/replacing files in mk/docs.
 */
import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const MK_DIR = dirname(HERE);
const DOCS_DIR = join(MK_DIR, "docs");
const INDEX_FILE = join(MK_DIR, "index.json");

const DRIVE_FOLDER = {
  id: "1CI2QHBJW7CLxN--45vsJgIssQesLxwME",
  name: "MK reinigung",
  url: "https://drive.google.com/drive/folders/1CI2QHBJW7CLxN--45vsJgIssQesLxwME",
};

/** Provenance per local file: which Google Doc it came from. */
const SOURCES = {
  "01-unterhalts-gebaeudereinigung.md": {
    driveId: "1N-LdD0A5NrIefL_iQVQb52oSqdEUyb9CkpPAIzD0FQM",
    driveName: "New Service/1",
    driveModified: "2026-10-19T22:04:12.020Z",
    url: "/unterhalts-gebaeudereinigung",
  },
  "02-glas-fassadenreinigung.md": {
    driveId: "1_z_WGIfi7-66e9nfQ1cHhNIS1CqihPG9VXBma67BtTM",
    driveName: "New Service-2",
    driveModified: "2026-10-19T22:07:23.812Z",
    url: "/glas-fassadenreinigung",
  },
  "03-grund-spezialreinigung.md": {
    driveId: "14KpT-NsItqHO-FZzcwL_bVcVS-_qKpD9Ax18Rubyw0M",
    driveName: "New Service-3",
    driveModified: "2026-10-19T22:09:51.867Z",
    url: "/grund-spezialreinigung",
  },
  "04-startseite.md": {
    driveId: "1waHqXkYtDBApLbWGLH_4a8AIsVquR2Bw_srDQNKPigE",
    driveName: "STARTSEITE",
    driveModified: "2026-10-06T09:40:03.282Z",
    url: "/",
  },
  "05-leistungen.md": {
    driveId: "1b82ps8s7aXtIq2YhHfKQhxNcIbDbQJ3cy9InCg20cdI",
    driveName: "الخدمات",
    driveModified: "2026-10-05T20:39:01.723Z",
    url: "/leistungen",
  },
};

/** Strips Google Docs markdown escaping/bold from heading text. */
function cleanHeadingText(raw) {
  return raw
    .replace(/\\/g, "")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Extracts an outline (level, text, line) from a markdown document. */
function outline(markdown) {
  const headings = [];
  markdown.split("\n").forEach((line, i) => {
    const match = /^(#{1,6})\s+(.*\S)\s*$/.exec(line);
    if (!match) return;
    const text = cleanHeadingText(match[2]);
    if (!text) return;
    headings.push({ level: match[1].length, text, line: i + 1 });
  });
  return headings;
}

/** Follows a `URL: /slug` / `/slug` declaration that may precede the page H1. */
function declaredUrls(markdown) {
  const urls = [];
  for (const line of markdown.split("\n")) {
    const match =
      /^\s*`?URL:\s*`?(\/[^`\s]*)`?\s*$/i.exec(line) ||
      /^\s*`(\/[^`\s]*)`\s*$/.exec(line);
    if (match && !urls.includes(match[1])) urls.push(match[1]);
  }
  return urls;
}

async function build() {
  const files = (await readdir(DOCS_DIR))
    .filter((name) => name.endsWith(".md"))
    .sort();

  const documents = [];
  for (const file of files) {
    const path = join(DOCS_DIR, file);
    const markdown = await readFile(path, "utf8");
    const info = await stat(path);
    const headings = outline(markdown);
    const source = SOURCES[file] ?? {};

    documents.push({
      file: relative(MK_DIR, path),
      title: headings[0]?.text ?? file,
      url: source.url ?? null,
      drive: {
        id: source.driveId ?? null,
        name: source.driveName ?? null,
        modified: source.driveModified ?? null,
      },
      stats: {
        // Counted like `wc -l` (newline count) so it matches the tables in INDEX.md.
        lines: (markdown.match(/\n/g) ?? []).length,
        bytes: info.size,
        headings: headings.length,
      },
      urls: declaredUrls(markdown),
      headings,
    });
  }

  const index = {
    site: "MK Reinigung (Rottweil)",
    locale: ["de", "ar"],
    source: { type: "google-drive-export", format: "text/markdown", folder: DRIVE_FOLDER },
    documents,
  };

  await writeFile(INDEX_FILE, `${JSON.stringify(index, null, 2)}\n`, "utf8");
  console.log(`indexed ${documents.length} document(s) -> ${relative(process.cwd(), INDEX_FILE)}`);
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
