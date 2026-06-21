#!/usr/bin/env node
/**
 * MD Reader — static site builder with SEO + per-note pages.
 *
 * Produces a `docs/` site:
 *   docs/index.html        the viewer (loads the first note)
 *   docs/<slug>.html       one shareable page per note, with full SEO + OG meta
 *   docs/manifest.json     list of notes (sidebar)
 *   docs/content/...        a copy of every markdown file
 *
 * Each per-note page boots the viewer straight to that note and carries
 * <title>, description, Open Graph + Twitter tags, and an OG image URL
 * (rendered by /api/og on Vercel) so links unfurl beautifully.
 *
 * Env: SITE_URL (e.g. https://mysite.vercel.app) for absolute URLs.
 * No dependencies. Run: node build.js  (or npm run build)
 */
import { readdir, readFile, writeFile, mkdir, copyFile, rm } from "node:fs/promises";
import { join, relative, dirname, basename, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = process.cwd();
const SELF = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, "docs");
const CONTENT = join(OUT, "content");

const IGNORE_DIRS = new Set(["node_modules", "docs", "dist", ".git", ".github", "api"]);
const MD_RE = /\.(md|markdown|mdx)$/i;
const SITE_TITLE = process.env.SITE_TITLE || "My Notes";
const SITE_URL = (process.env.SITE_URL || "").replace(/\/$/, "");

async function collect(dir, out) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) { if (!IGNORE_DIRS.has(entry.name)) await collect(full, out); }
    else if (MD_RE.test(entry.name) && entry.name.toLowerCase() !== "readme.md") out.push(full);
  }
}

function parseFrontmatter(text) {
  const m = text.match(/^﻿?---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { fm: {}, body: text };
  const fm = {};
  m[1].split(/\r?\n/).forEach((line) => {
    const mm = line.match(/^\s*([\w-]+)\s*:\s*(.*)$/);
    if (mm) fm[mm[1].toLowerCase()] = mm[2].trim().replace(/^["']|["']$/g, "");
  });
  return { fm, body: text.slice(m[0].length) };
}

function firstHeading(body) {
  const m = body.match(/^\s*#\s+(.+?)\s*$/m);
  return m ? clean(m[1]) : "";
}
function firstParagraph(body) {
  const lines = body.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trim();
    if (!l || /^(#|>|[-*+]\s|\d+\.\s|```|\||<)/.test(l)) continue;
    return clean(l);
  }
  return "";
}
function clean(s) {
  return s.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`#>]/g, "").replace(/\s+/g, " ").trim();
}
function trunc(s, n) { return s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s; }
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function ogImageUrl(meta) {
  const q = new URLSearchParams();
  q.set("title", trunc(meta.title, 100));
  if (meta.brand) q.set("brand", trunc(meta.brand, 40));
  if (meta.description) q.set("desc", trunc(meta.description, 120));
  if (meta.accent) q.set("accent", meta.accent.replace("#", ""));
  if (meta.theme) q.set("theme", meta.theme);
  return (SITE_URL || "") + "/api/og?" + q.toString();
}

function pageHtml(template, meta) {
  const url = SITE_URL ? SITE_URL + "/" + meta.slug : "";
  const ogImg = ogImageUrl(meta);
  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.accent ? `<meta name="theme-color" content="${esc(meta.accent)}" />` : "",
    url ? `<link rel="canonical" href="${esc(url)}" />` : "",
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${esc(ogImg)}" />`,
    url ? `<meta property="og:url" content="${esc(url)}" />` : "",
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${esc(ogImg)}" />`,
    `<script>window.__MD_NOTE=${JSON.stringify(meta.path)};</script>`,
  ].filter(Boolean).join("\n");
  // replace the placeholder <title> and inject meta before </head>
  return template.replace(/<title>[\s\S]*?<\/title>/, "").replace("</head>", head + "\n</head>");
}

async function main() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(CONTENT, { recursive: true });
  const template = await readFile(join(SELF, "index.html"), "utf8");

  const found = [];
  await collect(ROOT, found);
  found.sort((a, b) => a.localeCompare(b));

  const notes = [];
  for (const file of found) {
    const rel = relative(ROOT, file).split(sep).join("/");
    const text = await readFile(file, "utf8");
    const { fm, body } = parseFrontmatter(text);
    const title = fm.title || fm.brand || fm.name || firstHeading(body) || basename(rel);
    const meta = {
      path: rel,
      slug: rel.replace(MD_RE, "").replace(/[\/\\]+/g, "--"),
      title,
      brand: fm.brand || fm.name || "",
      description: trunc(fm.description || firstParagraph(body) || "A page generated from markdown.", 180),
      accent: fm.accent || fm.color || "",
      theme: fm.theme || "",
    };
    // copy source + write per-note page
    const dest = join(CONTENT, rel);
    await mkdir(dirname(dest), { recursive: true });
    await copyFile(file, dest);
    await writeFile(join(OUT, meta.slug + ".html"), pageHtml(template, meta));
    notes.push({ path: rel, name: basename(rel), title, slug: meta.slug });
  }

  await writeFile(join(OUT, "manifest.json"), JSON.stringify({ title: SITE_TITLE, notes }, null, 2));
  await copyFile(join(SELF, "index.html"), join(OUT, "index.html"));
  await writeFile(join(OUT, ".nojekyll"), "");

  console.log(`✓ Built ${notes.length} page(s) into docs/`);
  notes.forEach((n) => console.log(`  • ${n.slug}.html  ←  ${n.path}`));
  if (!SITE_URL) console.log("\n⚠  Set SITE_URL (e.g. https://you.vercel.app) for absolute OG/share URLs.");
  console.log("\nPreview:  npx serve docs      Deploy:  npm run deploy");
}

main().catch((e) => { console.error(e); process.exit(1); });
