#!/usr/bin/env node
// Opens a page in a real headless Chrome or Edge at phone, tablet and laptop widths and reports what
// a visitor would feel: sideways scrolling, tiny tap targets, tiny text, broken images, and whether the
// heading and main button are visible on the first screen. No dependencies, no upload.
// Usage: node check-layout.mjs <page.html>
import { existsSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { tmpdir } from "node:os";

const page = process.argv[2];
if (!page || !existsSync(page)) { console.log("Usage: node check-layout.mjs <page.html>"); process.exit(2); }

const browser = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe", "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge",
].filter(Boolean).find((p) => existsSync(p));
if (!browser) { console.error("No Chrome, Edge or Chromium found (set CHROME_PATH)."); process.exit(3); }

const sizes = [["phone", 360, 740], ["tablet", 768, 1024], ["laptop", 1280, 800]];
const dir = mkdtempSync(join(tmpdir(), "doeazy-layout-"));
const wrapper = `<!DOCTYPE html><html><body style="margin:0">
${sizes.map(([n, w, h]) => `<iframe id="${n}" src="${pathToFileURL(resolve(page)).href}" width="${w}" height="${h}" style="border:0;display:block"></iframe>`).join("\n")}
<pre id="result"></pre>
<script>
const probe = (win, h) => {
  const d = win.document, w = win.innerWidth, out = { overflow: d.documentElement.scrollWidth - w, wide: [], tiny: [], small: 0, broken: 0, h1: false, cta: false };
  for (const el of d.querySelectorAll("body *")) {
    const r = el.getBoundingClientRect(), cs = win.getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || (r.width === 0 && r.height === 0)) continue;
    if (r.right > w + 1 && !el.closest("dialog, .skip") && cs.position !== "fixed" && !/^(float|a|b|c)$/.test(el.className) && out.wide.length < 4) out.wide.push(el.tagName.toLowerCase() + (el.id ? "#" + el.id : ""));
    if (el.matches("a[href], button, summary, input, textarea") && !el.closest("dialog") && cs.position !== "absolute" && (r.height < 43 || r.width < 43) && !(el.matches("a") && el.closest("p, li, small, .card"))) out.tiny.push(el.tagName.toLowerCase() + (el.id ? "#" + el.id : ""));
    if (parseFloat(cs.fontSize) < 12 && el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) out.small++;
    if (el.tagName === "IMG" && el.complete && el.naturalWidth === 0) out.broken++;
  }
  const h1 = d.querySelector("h1"); if (h1) { const r = h1.getBoundingClientRect(); out.h1 = r.top >= 0 && r.bottom <= h; }
  const cta = [...d.querySelectorAll("a.btn, button.btn")].find((b) => b.getBoundingClientRect().top < h && b.getBoundingClientRect().bottom > 0 && win.getComputedStyle(b).display !== "none");
  out.cta = !!cta;
  return out;
};
setTimeout(() => {
  const res = {};
  for (const [n, w, h] of ${JSON.stringify(sizes)}) { try { res[n] = probe(document.getElementById(n).contentWindow, h); } catch (e) { res[n] = { error: String(e) }; } }
  document.getElementById("result").textContent = "RESULT" + JSON.stringify(res) + "END";
}, 1500);
</script></body></html>`;
const wf = join(dir, "wrap.html"); writeFileSync(wf, wrapper);
const r = spawnSync(browser, ["--headless=new", "--disable-gpu", "--allow-file-access-from-files", "--no-first-run", `--user-data-dir=${join(dir, "p")}`, "--virtual-time-budget=6000", "--dump-dom", pathToFileURL(wf).href], { encoding: "utf8", timeout: 60000, maxBuffer: 50e6 });
rmSync(dir, { recursive: true, force: true });
const m = r.stdout?.match(/RESULT(\{.*?\})END/s);
if (!m) { console.error("Could not read results from the browser."); process.exit(3); }
const res = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">"));

let problems = 0;
for (const [name, w] of sizes.map(([n, w]) => [n, w])) {
  const x = res[name];
  if (x.error) { console.log(`error ${name}: ${x.error}`); problems++; continue; }
  const bad = [];
  if (x.overflow > 1) bad.push(`scrolls sideways by ${x.overflow}px${x.wide.length ? " (" + x.wide.join(", ") + ")" : ""}`);
  if (x.tiny.length) bad.push(`tap targets under 44px: ${[...new Set(x.tiny)].join(", ")}`);
  if (x.small) bad.push(`${x.small} text item(s) under 12px`);
  if (x.broken) bad.push(`${x.broken} broken image(s)`);
  if (name === "phone" && !x.h1) bad.push("heading not fully visible on the first screen");
  if (name === "phone" && !x.cta) bad.push("no main button on the first screen");
  console.log(`${bad.length ? "warn " : "ok   "} ${name} ${w}px: ${bad.length ? bad.join("; ") : "fits, readable, first screen has heading and button"}`);
  problems += bad.length;
}
process.exit(problems ? 1 : 0);
