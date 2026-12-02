#!/usr/bin/env node
/**
 * Captures a reference page (the site a block borrows from) at desktop and phone width.
 * Usage: node scripts/blocks/shoot-ref.mjs <url> <slug> [--out .tmp/refs]
 * Writes <out>/<slug>/{desktop-fold,desktop-full,mobile-fold,mobile-full}.png
 */
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { ROOT } from "./lib.mjs";

const args = process.argv.slice(2);
const outIndex = args.indexOf("--out");
const outRoot = outIndex >= 0 ? path.resolve(args[outIndex + 1]) : path.join(ROOT, ".tmp/refs");
const [url, slug] = args.filter((a, i) => !a.startsWith("--") && (outIndex < 0 || i !== outIndex + 1));
if (!url || !slug) {
  console.error("usage: shoot-ref.mjs <url> <slug>");
  process.exit(1);
}

const executablePath = [process.env.CHROME_PATH, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find(
  (p) => p && fs.existsSync(p)
);
const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--hide-scrollbars", "--lang=en-US"] });
const dir = path.join(outRoot, slug);
fs.mkdirSync(dir, { recursive: true });
try {
  for (const [label, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
    const page = await browser.newPage();
    await page.setExtraHTTPHeaders({ "Accept-Language": "en-US,en;q=0.9" });
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.goto(url, { waitUntil: "networkidle2", timeout: 90_000 });
    await new Promise((r) => setTimeout(r, 2500));
    await page.screenshot({ path: path.join(dir, `${label}-fold.png`) });
    const fullHeight = await page.evaluate(() => Math.min(document.documentElement.scrollHeight, 7000));
    for (let y = 0; y < fullHeight; y += height) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await new Promise((r) => setTimeout(r, 300));
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.setViewport({ width, height: fullHeight, deviceScaleFactor: 1 });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: path.join(dir, `${label}-full.png`) });
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(`reference saved: ${path.relative(ROOT, dir)}`);
