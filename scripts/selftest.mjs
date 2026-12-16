#!/usr/bin/env node
// One command to check the whole repo: skill format, trigger smoke test, every shipped starter and
// template, and (if Chrome or Edge is found) a real PNG and PDF export.
// Usage: node scripts/selftest.mjs
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const core = join(root, "skills", "doeazy-design-core", "scripts");
const node = process.execPath;
let failed = 0;

const run = (label, args) => {
  const r = spawnSync(node, args, { encoding: "utf8" });
  const last = (r.stdout.trim().split("\n").filter(Boolean).pop() || "").trim();
  console.log(`${r.status === 0 ? "PASS" : "FAIL"}  ${label}  ${last}`);
  if (r.status !== 0) { failed++; console.log(r.stdout.split("\n").filter((l) => /^(error|FAIL|warn)/.test(l)).join("\n")); }
  return r.status === 0;
};

run("skill format and links", [join(root, "scripts", "validate-skills.mjs")]);
run("trigger smoke test", [join(root, "scripts", "check-triggers.mjs")]);
for (const dir of ["skills"]) run(`design check: every asset under ${dir}/`, [join(core, "check-design.mjs"), join(root, dir)]);

// Real exports, only when a browser exists.
const tmp = mkdtempSync(join(tmpdir(), "doeazy-selftest-"));
const jobs = [
  ["poster.svg to PNG", "skills/doeazy-poster-card/assets/poster.svg", "poster.png", ["--size", "1080x1350"], 20000],
  ["component-diagram.svg to PNG", "skills/doeazy-diagram/assets/component-diagram.svg", "diagram.png", ["--size", "960x520"], 5000],
  ["wedding template to PDF", "skills/doeazy-website/assets/templates/wedding.html", "wedding.pdf", [], 5000],
];
for (const [label, input, out, extra, minBytes] of jobs) {
  const r = spawnSync(node, [join(core, "export.mjs"), join(root, input), join(tmp, out), ...extra], { encoding: "utf8" });
  if (r.status !== 0 && /No Chrome/.test(r.stderr)) { console.log(`SKIP  export ${label}  (no Chrome or Edge found)`); continue; }
  const ok = r.status === 0 && existsSync(join(tmp, out)) && statSync(join(tmp, out)).size > minBytes;
  console.log(`${ok ? "PASS" : "FAIL"}  export ${label}`);
  if (!ok) failed++;
}
rmSync(tmp, { recursive: true, force: true });

console.log(failed ? `\n${failed} check(s) failed.` : "\nAll checks passed.");
process.exit(failed ? 1 : 0);
