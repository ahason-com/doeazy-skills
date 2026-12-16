#!/usr/bin/env node
// Builds every website template from one source: templates-src/base.html (engine) +
// templates-src/templates.json (content) + the themes. Fix the engine once, rebuild, all templates get it.
// Usage: node scripts/build-templates.mjs          write the templates
//        node scripts/build-templates.mjs --check  fail if the committed templates are out of date
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const base = readFileSync(join(root, "templates-src", "base.html"), "utf8");
const { common, templates } = JSON.parse(readFileSync(join(root, "templates-src", "templates.json"), "utf8"));
const themesCss = readFileSync(join(root, "skills", "doeazy-design-core", "assets", "themes.css"), "utf8");
const outDir = join(root, "skills", "doeazy-website", "assets", "templates");

const tokensFor = (name) => {
  for (const m of themesCss.matchAll(/\[data-theme="([a-z-]+)"\]\s*\{([^}]*)\}/g))
    if (m[1] === name) return m[2].replace(/\s+/g, " ").trim().replace(/; /g, ";\n    ");
  throw new Error(`Unknown theme ${name}`);
};

mkdirSync(outDir, { recursive: true });
let stale = 0;
for (const [name, t] of Object.entries(templates)) {
  const L = { ...common, ...t.lang };
  const tokens = tokensFor(t.theme);
  const bg = tokens.match(/--bg:(#[0-9a-fA-F]+)/)[1];
  const langs = "    en: " + JSON.stringify(L, null, 2).replace(/\n/g, "\n    ") + ",";
  const html = base
    .replaceAll("__THEME__", t.theme).replaceAll("__TITLE__", t.lang.title.replace(/&/g, "&amp;"))
    .replaceAll("__DESC__", t.desc).replaceAll("__BG__", bg).replaceAll("__TOKENS__", tokens)
    .replaceAll("__EXTRA_CSS__", t.css || "").replaceAll("__HERO_EXTRA__", t.hero || "")
    .replaceAll("__START__", t.start).replaceAll("__HOURS__", String(t.hours ?? 3)).replaceAll("__FEATURES__", JSON.stringify(t.features ?? {})).replaceAll("__LANGS__", langs);
  const file = join(outDir, `${name}.html`);
  if (check) { if (!existsSync(file) || readFileSync(file, "utf8").replace(/\r\n/g, "\n") !== html) { console.log(`STALE ${name}.html`); stale++; } }
  else { writeFileSync(file, html); console.log(`wrote ${name}.html`); }
}
if (check) { console.log(stale ? `${stale} template(s) out of date: run node scripts/build-templates.mjs` : "Templates are up to date."); process.exit(stale ? 1 : 0); }
