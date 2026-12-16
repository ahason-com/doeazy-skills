#!/usr/bin/env node
// Checks a finished design (HTML, SVG or a CSS theme file) for problems a user would notice.
// No dependencies. Usage:
//   node check-design.mjs <file-or-folder> [more...] [--final]
// --final: leftover placeholders (EVENT TITLE, lorem ipsum, ...) are errors instead of notes.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const args = process.argv.slice(2);
const final = args.includes("--final");
const targets = args.filter((a) => !a.startsWith("--"));
if (!targets.length) { console.log("Usage: node check-design.mjs <file-or-folder> [--final]"); process.exit(2); }

const files = [];
const walk = (p) => {
  const s = statSync(p);
  if (s.isDirectory()) { for (const n of readdirSync(p)) if (n !== "node_modules") walk(join(p, n)); }
  else if ([".html", ".svg", ".css"].includes(extname(p))) files.push(p);
};
targets.forEach(walk);

const lum = (hex) => {
  let h = hex.replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

let errors = 0, warns = 0, notes = 0;
const out = (lvl, f, m) => { console.log(`${lvl.padEnd(5)} ${f}: ${m}`); if (lvl === "error") errors++; else if (lvl === "warn") warns++; else notes++; };

for (const f of files) {
  const t = readFileSync(f, "utf8");
  const ext = extname(f);
  const kb = Buffer.byteLength(t) / 1024;
  if (kb > 500) out("warn", f, `file is ${kb.toFixed(0)} KB (aim for under 500 KB per page)`);

  // Colour tokens: every block that defines --bg and --ink is a theme to check.
  for (const m of t.matchAll(/\{([^{}]*--bg\s*:[^{}]*)\}/g)) {
    const tok = {};
    for (const d of m[1].matchAll(/--([a-z-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\b/g)) tok[d[1]] = d[2];
    const pairs = [["ink", "bg", 4.5], ["ink", "surface", 4.5], ["muted", "bg", 4.5], ["muted", "surface", 3], ["on-accent", "accent", 4.5], ["accent", "bg", 3]];
    for (const [a, b, min] of pairs) {
      if (!tok[a] || !tok[b]) continue;
      const r = ratio(tok[a], tok[b]);
      if (r < min) out(r < 3 ? "error" : "warn", f, `contrast ${a} on ${b} is ${r.toFixed(2)}:1 (needs ${min}:1)`);
    }
  }
  if (ext === ".css") continue;

  // External assets: designs must work offline.
  for (const m of t.matchAll(/<(?:script|img|link|source|iframe)\b[^>]*?\b(?:src|href)\s*=\s*["'](https?:\/\/[^"']+)["']/gi)) {
    if (/<link[^>]*rel=["']?(?:canonical|alternate)/i.test(m[0])) continue;
    out("error", f, `external asset ${m[1]} (use a local file)`);
  }
  if (/@import\s+url\(\s*["']?https?:/i.test(t)) out("error", f, "CSS @import from the web (use local fonts)");
  if (/url\(\s*["']?https?:/i.test(t)) out("error", f, "CSS url() points to the web (use a local file)");

  if (ext === ".html") {
    if (!/<html[^>]*\blang=/i.test(t)) out("error", f, "missing lang on <html>");
    if (!/<meta[^>]*name=["']viewport["']/i.test(t)) out("error", f, "missing viewport meta (breaks phones)");
    if (!/<title>[^<]+<\/title>/i.test(t)) out("error", f, "missing <title>");
    for (const m of t.matchAll(/<img\b[^>]*>/gi)) if (!/\balt\s*=/.test(m[0])) out("error", f, "image without alt text");
    const htmlTitle = t.match(/<title>([^<]*)<\/title>/i)?.[1]?.replace(/&amp;/g, "&");
    const dataTitle = t.match(/"title":\s*"((?:[^"\\]|\\.)*)"/)?.[1];
    if (htmlTitle && dataTitle && htmlTitle !== dataTitle) out("warn", f, `<title> "${htmlTitle}" differs from the page title "${dataTitle}" (chat link previews use <title>, og:title and the description: update all three)`);
    if (/<h1\b/i.test(t) && (t.match(/<h1\b/gi) || []).length > 1) out("warn", f, "more than one <h1>");
    if (/(animation|transition)\s*:/.test(t) && !/prefers-reduced-motion/.test(t)) out("warn", f, "motion without a prefers-reduced-motion rule");
    if (/<form\b/i.test(t) && /action\s*=\s*["']https?:/i.test(t)) out("warn", f, "form posts to the web (static sites cannot collect submissions)");
    if (/type=["']password["']/i.test(t)) out("error", f, "password field (never build sign-in forms)");
  }
  if (ext === ".svg") {
    if (!/viewBox=/.test(t)) out("error", f, "SVG has no viewBox");
    if (!/<title\b/.test(t)) out("warn", f, "SVG has no <title> (add a text alternative)");
  }

  // Placeholders and invented-looking filler.
  const ph = t.match(/\[[A-Z][a-z][A-Za-z' ,&\/()-]{1,38}\]|lorem ipsum|EVENT TITLE|ORGANISER OR OCCASION|DAY, DATE, TIME|VENUE OR ONLINE|NAME\(S\)|ONE CALL TO ACTION|Your Name Here/i);
  if (final && /"src":\s*""/.test(t)) out("error", f, "empty photo slot left in the gallery (add photos or delete the gallery section)");
  if (final && /hero:\s*\{\s*src:\s*""(?![^}]*hide:\s*true)/.test(t)) out("error", f, "empty hero photo slot (add a photo or set hide: true)");
  if (/lorem ipsum/i.test(t)) out("error", f, "lorem ipsum found");
  else if (ph) out(final ? "error" : "note", f, `placeholder left: "${ph[0]}"${final ? "" : " (fine in a template, fix before delivery)"}`);
  if (/(\d{3}[-\s]?\d{3}[-\s]?\d{4}|555-\d{4})/.test(t.replace(/\d{4}-\d{2}-\d{2}T[\d:]+/g, ""))) out("warn", f, "phone-like number found (is it the user's?)");
}

console.log(`\n${files.length} file(s): ${errors} error(s), ${warns} warning(s), ${notes} note(s).`);
process.exit(errors ? 1 : 0);
