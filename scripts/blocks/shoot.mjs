#!/usr/bin/env node
/**
 * Screenshots every example of the given blocks through /view, in light and dark,
 * at desktop and phone width, and records runtime problems a picture alone hides.
 *
 * Usage: node scripts/blocks/shoot.mjs [name...] [--base http://localhost:3000] [--skin linear]
 *        [--out .tmp/blocks] [--no-impeccable] [--widths 1280,390]
 * Needs Google Chrome (CHROME_PATH overrides the default location) and the dev server running.
 * Writes <out>/<name>/<example>-<mode>-<width>.png, stress-<variant>.png, sheet-states.png,
 * sheet-stress.png and report.json. Stress variants put the default example under other skins,
 * radius and density extremes and Chinese copy, to catch blocks that only work in their own skin.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import puppeteer from "puppeteer-core";
import { listBlocks, ROOT } from "./lib.mjs";
import { buildSheets } from "./sheet.mjs";

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "/usr/bin/google-chrome"
].filter(Boolean);

function parseArgs(argv) {
  const opts = { names: [], base: "http://localhost:3000", skin: "", out: path.join(ROOT, ".tmp/blocks"), impeccable: true, widths: [1280, 390] };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--base") opts.base = argv[++i];
    else if (a === "--skin") opts.skin = argv[++i];
    else if (a === "--out") opts.out = path.resolve(argv[++i]);
    else if (a === "--no-impeccable") opts.impeccable = false;
    else if (a === "--widths") opts.widths = argv[++i].split(",").map(Number);
    else opts.names.push(a);
  }
  return opts;
}

function viewUrl(base, name, params) {
  const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== "" && v !== undefined));
  return `${base}/view/${name}?${q}`;
}

/** Fonts and palettes come from the skin or the user's project; a block can only use tokens (lint enforces it). */
const IGNORED_RULES = new Set(["overused-font", "cream-palette", "ai-color-palette"]);
const IMPECCABLE_DIR = process.env.IMPECCABLE_DIR ?? path.join(ROOT, ".tmp/tools");
const IMPECCABLE_CLI = path.join(IMPECCABLE_DIR, "node_modules/impeccable/cli/bin/cli.js");

/**
 * impeccable's detector (59 anti-pattern rules) against a live URL; [] means clean. Runs the
 * installed CLI with node directly, since spawning npx without a shell fails on Windows.
 * Install once: npm install --prefix .tmp/tools impeccable
 */
function runImpeccable(url, viewport) {
  if (!fs.existsSync(IMPECCABLE_CLI)) return [{ error: `impeccable not installed: npm install --prefix ${path.relative(ROOT, IMPECCABLE_DIR)} impeccable` }];
  try {
    const out = execFileSync(process.execPath, [IMPECCABLE_CLI, "detect", "--json", "--viewport", viewport, url], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 180_000 });
    return JSON.parse(out);
  } catch (error) {
    try {
      return JSON.parse(error.stdout?.toString() ?? "");
    } catch {
      return [{ error: (error.stderr?.toString() || error.message).slice(0, 400) }];
    }
  }
}

/** Default example under conditions the author did not tune for. */
const STRESS_VARIANTS = [
  ["skin-linear-dark", { skin: "linear", mode: "dark" }],
  ["skin-claude-light", { skin: "claude", mode: "light" }],
  ["skin-editorial-serif", { skin: "editorial-serif", mode: "light" }],
  ["radius-0", { radius: 0 }],
  ["radius-16", { radius: 16 }],
  ["density-compact", { density: "compact" }],
  ["density-spacious", { density: "spacious" }],
  ["zh", { lang: "zh" }]
];

async function shootStress(browser, opts, block) {
  const results = [];
  for (const [label, params] of STRESS_VARIANTS) {
    const page = await browser.newPage();
    const problems = [];
    page.on("pageerror", (err) => problems.push(`pageerror: ${err.message}`));
    await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    const url = viewUrl(opts.base, block.name, { lang: "en", ...params });
    await page.goto(url, { waitUntil: "networkidle0", timeout: 60_000 });
    await page.addStyleTag({ content: FREEZE_CSS });
    await page.evaluate(() => document.fonts.ready);
    await new Promise((r) => setTimeout(r, 300));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) problems.push(`horizontal overflow ${overflow}px`);
    const file = path.join(opts.out, block.name, `stress-${label}.png`);
    await page.screenshot({ path: file, fullPage: true, captureBeyondViewport: true });
    results.push({ example: "default", variant: label, url, file: path.relative(opts.out, file), problems });
    await page.close();
  }
  return results;
}

const FREEZE_CSS =
  "nextjs-portal{display:none!important}*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition-duration:0s!important}";

async function shootExample(browser, opts, block, example) {
  const results = [];
  for (const mode of ["light", "dark"]) {
    for (const width of opts.widths) {
      const page = await browser.newPage();
      const problems = [];
      page.on("pageerror", (err) => problems.push(`pageerror: ${err.message}`));
      page.on("console", (msg) => {
        if (msg.type() === "error") problems.push(`console: ${msg.text().slice(0, 200)}`);
      });
      await page.setViewport({ width, height: width < 600 ? 844 : 900, deviceScaleFactor: 2 });
      await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
      const url = viewUrl(opts.base, block.name, { example, mode, skin: opts.skin, lang: "en" });
      const response = await page.goto(url, { waitUntil: "networkidle0", timeout: 60_000 });
      if (!response || !response.ok()) problems.push(`http ${response?.status() ?? "no response"}`);
      await page.addStyleTag({ content: FREEZE_CSS });
      await page.evaluate(() => document.fonts.ready);
      await new Promise((r) => setTimeout(r, 400));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (overflow > 1) problems.push(`horizontal overflow ${overflow}px`);
      const file = path.join(opts.out, block.name, `${example}-${mode}-${width}.png`);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      await page.screenshot({ path: file, fullPage: true, captureBeyondViewport: true });
      results.push({ example, mode, width, url, file: path.relative(opts.out, file), problems });
      await page.close();
    }
  }
  return results;
}

const opts = parseArgs(process.argv.slice(2));
const blocks = listBlocks().filter((b) => opts.names.length === 0 || opts.names.includes(b.name));
const executablePath = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!executablePath) {
  console.error("Chrome not found. Set CHROME_PATH.");
  process.exit(1);
}

const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--hide-scrollbars"] });
const report = [];
try {
  for (const block of blocks) {
    fs.rmSync(path.join(opts.out, block.name), { recursive: true, force: true });
    const shots = [];
    for (const example of block.examples) shots.push(...(await shootExample(browser, opts, block, example)));
    fs.mkdirSync(path.join(opts.out, block.name), { recursive: true });
    shots.push(...(await shootStress(browser, opts, block)));
    await buildSheets(browser, path.join(opts.out, block.name), block, STRESS_VARIANTS.map(([label]) => label));
    const entry = { name: block.name, category: block.category, shots };
    if (opts.impeccable) {
      entry.impeccable = [];
      for (const example of block.examples) {
        for (const [mode, viewport] of [["dark", "1280x800"], ["light", "1280x800"], ["dark", "390x844"]]) {
          const findings = runImpeccable(viewUrl(opts.base, block.name, { example, mode, skin: opts.skin, lang: "en" }), viewport);
          for (const f of findings) {
            if (!IGNORED_RULES.has(f.antipattern ?? f.id)) entry.impeccable.push({ example, mode, viewport, ...f });
          }
        }
      }
    }
    report.push(entry);
    fs.mkdirSync(path.join(opts.out, block.name), { recursive: true });
    fs.writeFileSync(path.join(opts.out, block.name, "report.json"), `${JSON.stringify(entry, null, 2)}\n`);
    const bad = shots.filter((s) => s.problems.length);
    const smells = entry.impeccable ?? [];
    console.log(`${block.name}: ${shots.length} shots${bad.length ? `, ${bad.length} with problems` : ""}, impeccable ${smells.length} findings`);
    for (const f of smells) console.log(`  impeccable ${f.example} ${f.mode} ${f.viewport}: ${f.antipattern ?? f.id ?? ""} ${f.snippet ?? f.description ?? f.error ?? ""}`.slice(0, 220));
    for (const s of bad) console.log(`  ${s.example} ${s.mode} ${s.width}: ${s.problems.join("; ")}`);
  }
} finally {
  await browser.close();
}

console.log(`done: ${report.length} blocks -> ${path.relative(ROOT, opts.out)}/<name>/`);
