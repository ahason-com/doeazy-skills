#!/usr/bin/env node
// Checks every skill against docs/standards.md. No dependencies.
// Usage: node scripts/validate-skills.mjs
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = join(root, "skills");
const errors = [];
const warnings = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warnings.push(`${f}: ${m}`);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === "dist" || name === ".git") continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_-]+):\s*(.*)$/);
    if (kv) fm[kv[1]] = kv[2];
  }
  return fm;
}

const skills = readdirSync(skillsDir).filter((d) => statSync(join(skillsDir, d)).isDirectory());
const descriptions = new Map();

for (const s of skills) {
  const file = join(skillsDir, s, "SKILL.md");
  const rel = `skills/${s}/SKILL.md`;
  if (!existsSync(file)) { err(rel, "missing SKILL.md"); continue; }
  const text = readFileSync(file, "utf8");
  const fm = frontmatter(text);
  if (!fm) { err(rel, "missing frontmatter"); continue; }
  if (fm.name !== s) err(rel, `name "${fm.name}" must equal folder "${s}"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fm.name || "")) err(rel, "name must be lowercase letters, digits, hyphens");
  if ((fm.name || "").length > 64) warn(rel, "name over 64 characters");
  if (!fm.name?.startsWith("doeazy-")) warn(rel, 'name should start with "doeazy-"');
  const d = fm.description || "";
  if (!d) err(rel, "missing description");
  if (d.length > 1024) warn(rel, `description is ${d.length} characters (limit about 1024)`);
  if (!/use (when|for|first)|when the user/i.test(d)) warn(rel, 'description should say when to use it ("Use when ...")');
  descriptions.set(s, d);
  if (!fm.license) warn(rel, "missing license");
  const lines = text.split(/\r?\n/).length;
  if (lines > 260) warn(rel, `body is ${lines} lines, move detail to references/`);
  if (!/^#{1,3} .*safety/im.test(text)) warn(rel, "no Safety section");
  if (s !== "doeazy-design-core" && !text.includes("doeazy-design-core")) warn(rel, "does not link to doeazy-design-core");
}

// Distinct descriptions: flag near-duplicates by shared first 12 words
const seen = new Map();
for (const [s, d] of descriptions) {
  const key = d.toLowerCase().split(/\s+/).slice(0, 12).join(" ");
  if (seen.has(key)) warn(`skills/${s}/SKILL.md`, `description starts like ${seen.get(key)}`);
  else seen.set(key, s);
}

// Links, secrets
const emailRe = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const tokenRe = /(ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----)/;
for (const f of walk(root)) {
  if (!f.endsWith(".md")) continue;
  const rel = f.slice(root.length + 1).replace(/\\/g, "/");
  if (rel.startsWith("examples/") || rel.startsWith("archive/")) continue;
  const text = readFileSync(f, "utf8");
  const fenced = text.replace(/```[\s\S]*?```/g, "");
  for (const m of fenced.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = m[1].split("#")[0];
    if (!target || /^[a-z]+:/i.test(target)) continue;
    if (!existsSync(resolve(dirname(f), target))) err(rel, `broken link ${m[1]}`);
  }
  for (const m of text.matchAll(emailRe)) warn(rel, `email address found: ${m[0]} (confirm it is meant to be public)`);
  if (tokenRe.test(text)) err(rel, "looks like a secret or key");
}

console.log(`Checked ${skills.length} skills.`);
for (const w of warnings) console.log("warn  ", w);
for (const e of errors) console.log("error ", e);
if (errors.length) { console.log(`\n${errors.length} error(s), ${warnings.length} warning(s).`); process.exit(1); }
console.log(`\nOK. ${warnings.length} warning(s).`);
