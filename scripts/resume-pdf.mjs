#!/usr/bin/env node
/**
 * Regenerates public/resume.pdf from the /resume page's print stylesheet.
 *
 *   npm run build && npx next start -p 3123   (in another terminal)
 *   node scripts/resume-pdf.mjs http://localhost:3123
 *
 * Needs a local Chrome/Chromium. Override the binary with CHROME=/path/to/chrome.
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const base = process.argv[2] ?? "http://localhost:3000";
const out = resolve("public/resume.pdf");
const candidates = [
  process.env.CHROME,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) {
  console.error("No Chrome found. Set CHROME=/path/to/chrome.");
  process.exit(1);
}

execFileSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${out}`,
    `${base}/resume`,
  ],
  { stdio: "inherit" },
);
console.log(`wrote ${out}`);
