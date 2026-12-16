#!/usr/bin/env node
// Renders an HTML or SVG file to PNG or PDF with the Chrome or Edge already on the machine.
// No dependencies, no upload. Usage:
//   node export.mjs <input.html|svg> <output.png|pdf> [--size 1080x1350]
// PNG needs --size (the page is rendered at that pixel size). PDF uses the page's own @page size.
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve, extname } from "node:path";
import { pathToFileURL } from "node:url";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [input, output, ...rest] = process.argv.slice(2);
if (!input || !output) { console.log("Usage: node export.mjs <input.html|svg> <output.png|pdf> [--size 1080x1350]"); process.exit(2); }
const si = rest.indexOf("--size");
const size = si >= 0 ? rest[si + 1] : null;

const candidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge",
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) { console.error("No Chrome, Edge or Chromium found. Set CHROME_PATH, or open the file in a browser and use Print to PDF."); process.exit(1); }
if (!existsSync(input)) { console.error(`Input not found: ${input}`); process.exit(1); }

const kind = extname(output).toLowerCase();
const url = pathToFileURL(resolve(input)).href;
const profile = mkdtempSync(join(tmpdir(), "doeazy-export-"));
const flags = ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${profile}`, "--no-first-run"];

if (kind === ".png") {
  if (!size || !/^\d+x\d+$/.test(size)) { console.error("PNG needs --size WIDTHxHEIGHT, for example --size 1080x1350"); process.exit(2); }
  flags.push(`--window-size=${size.replace("x", ",")}`, `--screenshot=${resolve(output)}`);
} else if (kind === ".pdf") {
  flags.push("--no-pdf-header-footer", `--print-to-pdf=${resolve(output)}`);
} else { console.error("Output must end in .png or .pdf"); process.exit(2); }

const r = spawnSync(browser, [...flags, url], { encoding: "utf8", timeout: 60000 });
rmSync(profile, { recursive: true, force: true });
if (!existsSync(output)) { console.error("Export failed.", r.stderr?.slice(0, 400) || ""); process.exit(1); }
console.log(`Wrote ${output}`);
