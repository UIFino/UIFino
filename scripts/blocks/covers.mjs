#!/usr/bin/env node
/**
 * Gallery covers: the default example of each block at 1280×800, light and dark, with motion
 * reduced so counters and entrances show their final state.
 * Usage: node scripts/blocks/covers.mjs [name...] [--base http://localhost:3000]
 * Writes public/blocks/covers/<name>-<mode>.webp
 */
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { listBlocks, ROOT } from "./lib.mjs";

const args = process.argv.slice(2);
const baseIndex = args.indexOf("--base");
const base = baseIndex >= 0 ? args[baseIndex + 1] : "http://localhost:3000";
const names = args.filter((a, i) => !a.startsWith("--") && (baseIndex < 0 || i !== baseIndex + 1));
const blocks = listBlocks().filter((b) => names.length === 0 || names.includes(b.name));
const outDir = path.join(ROOT, "public/blocks/covers");
fs.mkdirSync(outDir, { recursive: true });

const executablePath = [process.env.CHROME_PATH, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find(
  (p) => p && fs.existsSync(p)
);
const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--hide-scrollbars"] });
try {
  for (const block of blocks) {
    for (const mode of ["light", "dark"]) {
      const page = await browser.newPage();
      await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 });
      await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
      await page.goto(`${base}/view/${block.name}?mode=${mode}&lang=en`, { waitUntil: "networkidle0", timeout: 60_000 });
      await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
      await page.evaluate(() => document.fonts.ready);
      await new Promise((r) => setTimeout(r, 600));
      await page.screenshot({ path: path.join(outDir, `${block.name}-${mode}.webp`), type: "webp", quality: 82 });
      await page.close();
    }
    console.log(`cover: ${block.name}`);
  }
} finally {
  await browser.close();
}
