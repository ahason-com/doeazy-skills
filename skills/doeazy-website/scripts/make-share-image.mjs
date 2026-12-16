#!/usr/bin/env node
// Makes the 1200 x 630 picture that WhatsApp, iMessage and social apps show when the link is shared.
// Reads the title, date and place and the colours from the page itself, so it always matches.
// No dependencies, no upload. Needs Chrome or Edge on the machine (same as export.mjs).
// Usage: node make-share-image.mjs <page.html> [out.png]      default out: share.png next to the page
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";

const [page, outArg] = process.argv.slice(2);
if (!page) { console.log("Usage: node make-share-image.mjs <page.html> [out.png]"); process.exit(2); }
const html = readFileSync(page, "utf8");
const out = resolve(outArg ?? join(dirname(page), "share.png"));

const pick = (key) => html.match(new RegExp(`"${key}":\\s*"((?:[^"\\\\]|\\\\.)*)"`))?.[1]?.replace(/\\"/g, '"') ?? "";
const token = (name, fallback) => html.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{3,6})`))?.[1] ?? fallback;
const xml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const title = pick("title"), kicker = pick("kicker"), when = pick("dateText"), place = pick("placeText");
if (!title) { console.error("No page title found in the data block."); process.exit(1); }
const c = { bg: token("bg", "#0f172a"), ink: token("ink", "#f8fafc"), accent: token("accent", "#22d3ee"), muted: token("muted", "#94a3b8") };

// Fit the title: pick a size by length, wrap on words.
const size = title.length <= 16 ? 120 : title.length <= 30 ? 92 : 70;
const perLine = Math.floor(1040 / (size * 0.56));
const lines = []; let cur = "";
for (const w of title.split(/\s+/)) { if ((cur + " " + w).trim().length > perLine && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }
if (cur) lines.push(cur);
const shown = lines.slice(0, 3);
const y0 = 335 - ((shown.length - 1) * size * 1.08) / 2;
const tspans = shown.map((l, i) => `<text x="80" y="${Math.round(y0 + i * size * 1.08)}" font-size="${size}" font-weight="800" fill="${c.ink}">${xml(l)}</text>`).join("\n  ");
const facts = [when, place].filter(Boolean).join("   ·   ");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" font-family="system-ui, 'Segoe UI', Arial, sans-serif">
  <rect width="1200" height="630" fill="${c.bg}"/>
  <rect x="80" y="70" width="90" height="8" fill="${c.accent}"/>
  <text x="80" y="124" font-size="28" font-weight="700" letter-spacing="4" fill="${c.accent}">${xml(kicker.toUpperCase())}</text>
  ${tspans}
  <text x="80" y="560" font-size="34" font-weight="600" fill="${c.muted}">${xml(facts)}</text>
</svg>`;

const tmp = join(tmpdir(), `doeazy-share-${Date.now()}.svg`);
writeFileSync(tmp, svg);
const exporter = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "doeazy-design-core", "scripts", "export.mjs");
const r = spawnSync(process.execPath, [exporter, tmp, out, "--size", "1200x630"], { encoding: "utf8" });
rmSync(tmp, { force: true });
if (r.status !== 0) { console.error(r.stderr || r.stdout); process.exit(1); }
console.log(`Wrote ${out}\nHosted pages need the full web address in <meta property="og:image">, for example https://your-site/share.png`);
