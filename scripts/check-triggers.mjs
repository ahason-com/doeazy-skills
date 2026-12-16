#!/usr/bin/env node
// Smoke test for skill descriptions. Ranks each skill description against sample user requests
// by shared keywords and checks that the expected skill wins (or that none matches well).
// This is a crude proxy: a real assistant reads meaning, not keywords. A failure here still means
// a description is vague, overlapping or missing the words users actually type.
// Usage: node scripts/check-triggers.mjs
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const stop = new Set("the a an and or of to for in on with my our me i is are it this that from your you can use when make up do we at as be by so if create need want page into have has not no any all one two out about like new".split(" "));
const stem = (w) => w.replace(/(ing|ed|es|s)$/, "");
const toks = (s) => s.toLowerCase().match(/[a-z]{2,}/g)?.filter((w) => !stop.has(w)).map(stem) ?? [];

const skills = readdirSync(join(root, "skills"))
  .filter((n) => n !== "doeazy-design-core")
  .map((n) => {
    const t = readFileSync(join(root, "skills", n, "SKILL.md"), "utf8");
    const d = t.match(/^description:\s*(.*)$/m)?.[1] ?? "";
    return { name: n, words: new Set(toks(d + " " + n.replace(/-/g, " "))) };
  });

const cases = JSON.parse(readFileSync(join(root, "evals", "triggers.json"), "utf8"));
let pass = 0;
for (const c of cases) {
  const q = toks(c.q);
  const ranked = skills.map((s) => ({ name: s.name, score: q.filter((w) => s.words.has(w)).length })).sort((a, b) => b.score - a.score);
  const [top, second] = ranked;
  const ok = c.expect ? top.score > 0 && top.name === c.expect && top.score > second.score : top.score <= 1;
  if (ok) pass++;
  console.log(`${ok ? "ok  " : "FAIL"} ${c.expect ?? "(none)"}  <-  "${c.q}"  [top: ${top.name}=${top.score}, next: ${second.name}=${second.score}]`);
}
console.log(`\n${pass}/${cases.length} as expected.`);
process.exit(pass === cases.length ? 0 : 1);
