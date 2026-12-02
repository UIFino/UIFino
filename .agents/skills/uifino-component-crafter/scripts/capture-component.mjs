#!/usr/bin/env node
/**
 * UIFino v3 Zero-Dependency Headless Visual & Master-Comparison Capturer for Components
 *
 * Launches a single headless Edge/Chrome instance via CDP (Node built-in WebSocket)
 * and captures 10 crisp screenshots covering BOTH 1440px full-bleed master-comparison
 * previews AND multi-skin workbench stress tests, plus automated DOM health audits:
 *
 *   00-master-frameless-light.png  Full-width 1440px full-height chromeless LIGHT shot (for 1:1 master diff)
 *   00-master-frameless-dark.png   Full-width 1440px full-height chromeless DARK shot
 *   01-dark-desktop.png            3-column workbench dark mode
 *   02-light-desktop.png           3-column workbench light mode
 *   03-mobile-390.png              Mobile 390px viewport frame (zero horizontal overflow check)
 *   04-skin-editorial-r16.png      Editorial light skin + 16px max radius + spacious density
 *   05-skin-sharp-compact.png      Hairline dark skin + 0px sharp radius + compact density
 *   06-state-or-compact.png        Block loading/empty/error state view OR section/motion compact view
 *   07-en-bilingual.png            English route (/en/...) + automated Hanzi leak check in stage DOM
 *   08-category-gallery.png        Category gallery wall (/zh/components/<cat>)
 *
 * Usage:
 *   node .agents/skills/uifino-component-crafter/scripts/capture-component.mjs <slug> [--base http://localhost:3000] [--skin vercel] [--out .tmp/component-review/<slug>]
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

function parseArgs(argv) {
  const out = {
    slug: "",
    base: "http://localhost:3000",
    skin: "",
    outDir: ""
  };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--base") out.base = argv[++i];
    else if (a === "--skin") out.skin = argv[++i];
    else if (a === "--out") out.outDir = argv[++i];
    else if (!out.slug && !a.startsWith("-")) out.slug = a;
  }
  if (!out.outDir && out.slug) {
    out.outDir = path.resolve(".tmp", "component-review", out.slug);
  }
  return out;
}

function locateComponent(slug) {
  const compRoot = path.resolve("src", "registry", "components");
  for (const group of ["sections", "blocks", "motion"]) {
    const gDir = path.join(compRoot, group);
    if (!fs.existsSync(gDir)) continue;
    for (const cat of fs.readdirSync(gDir, { withFileTypes: true })) {
      if (!cat.isDirectory()) continue;
      const candidate = path.join(gDir, cat.name, slug);
      if (fs.existsSync(candidate)) {
        const metaPath = path.join(candidate, "meta.ts");
        let defaultSkin = "vercel";
        let defaultMode = "light";
        if (fs.existsSync(metaPath)) {
          const mSrc = fs.readFileSync(metaPath, "utf8");
          const skinMatch = mSrc.match(/defaultSkin\s*:\s*["']([^"']+)["']/);
          const modeMatch = mSrc.match(/defaultStageMode\s*:\s*["'](light|dark)["']/);
          if (skinMatch) defaultSkin = skinMatch[1];
          if (modeMatch) defaultMode = modeMatch[1];
        }
        return { group, category: cat.name, dir: candidate, defaultSkin, defaultMode };
      }
    }
  }
  return null;
}

function resolveBrowserExecutable() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const candidates = [
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser"
  ];
  return candidates.find((p) => fs.existsSync(p));
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function createCdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let nextId = 1;
  const pending = new Map();
  const listeners = new Map();

  await new Promise((resolve, reject) => {
    ws.addEventListener("open", () => resolve(), { once: true });
    ws.addEventListener("error", (err) => reject(err), { once: true });
  });

  ws.addEventListener("message", (evt) => {
    const msg = JSON.parse(String(evt.data));
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
      else resolve(msg.result);
      return;
    }
    if (msg.method && listeners.has(msg.method)) {
      for (const fn of listeners.get(msg.method)) fn(msg.params);
    }
  });

  return {
    send(method, params = {}) {
      const id = nextId++;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    },
    on(method, fn) {
      if (!listeners.has(method)) listeners.set(method, []);
      listeners.get(method).push(fn);
    },
    close() {
      ws.close();
    }
  };
}

const args = parseArgs(process.argv);
if (!args.slug) {
  console.error("Usage: node capture-component.mjs <slug> [--base http://localhost:3000] [--skin vercel] [--out <dir>]");
  process.exit(1);
}

const loc = locateComponent(args.slug);
if (!loc) {
  console.error(`[FAIL] Component "${args.slug}" not found under src/registry/components/`);
  process.exit(1);
}

const browser = resolveBrowserExecutable();
if (!browser) {
  console.error("[FAIL] No Edge or Chrome executable found. Set CHROME_PATH env variable.");
  process.exit(1);
}

const baseUrl = args.base.replace(/\/$/, "");
const primarySkin = args.skin || loc.defaultSkin || "vercel";
const zhPreview = `${baseUrl}/zh/preview/components/${loc.category}/${args.slug}`;
const zhDetail = `${baseUrl}/zh/components/${loc.category}/${args.slug}`;
const enDetail = `${baseUrl}/en/components/${loc.category}/${args.slug}`;
const zhGallery = `${baseUrl}/zh/components/${loc.category}`;

try {
  const res = await fetch(zhDetail);
  if (!res.ok) {
    console.error(`[FAIL] Server responded HTTP ${res.status} for ${zhDetail}. Did you run sync-components-index.mjs?`);
    process.exit(1);
  }
} catch {
  console.error(`[FAIL] Cannot reach ${zhDetail}. Start the local server first (e.g. pnpm dev).`);
  process.exit(1);
}

fs.mkdirSync(args.outDir, { recursive: true });
const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "uifino-comp-shot-"));
const debugPort = 19522 + Math.floor(Math.random() * 1000);

const child = spawn(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profileDir}`,
    "about:blank"
  ],
  { stdio: "ignore" }
);

const runtimeFailures = [];

try {
  let targetWsUrl = "";
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
      if (res.ok) {
        const targets = await res.json();
        const pageTarget = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
        if (pageTarget) {
          targetWsUrl = pageTarget.webSocketDebuggerUrl;
          break;
        }
      }
    } catch {
      // Wait for browser startup
    }
    await sleep(250);
  }

  if (!targetWsUrl) {
    throw new Error("Timed out waiting for headless browser DevTools target.");
  }

  const cdp = await createCdpClient(targetWsUrl);
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");

  let activeShotName = "";
  cdp.on("Runtime.exceptionThrown", (params) => {
    const desc = params?.exceptionDetails?.exception?.description || params?.exceptionDetails?.text || "Uncaught exception";
    runtimeFailures.push(`[${activeShotName}] Page exception: ${desc}`);
  });

  const shots = [
    {
      file: "00-master-frameless-light.png",
      url: `${zhPreview}?mode=light&skin=${encodeURIComponent(primarySkin)}&radius=8&density=default`,
      w: 1440,
      h: 960,
      fullHeight: true,
      checkOverflow: true,
      isFrameless: true
    },
    {
      file: "00-master-frameless-dark.png",
      url: `${zhPreview}?mode=dark&skin=${encodeURIComponent(primarySkin)}&radius=8&density=default`,
      w: 1440,
      h: 960,
      fullHeight: true,
      checkOverflow: true,
      isFrameless: true
    },
    {
      file: "01-dark-desktop.png",
      url: `${zhDetail}?mode=dark&skin=${encodeURIComponent(primarySkin)}&radius=8&density=default`,
      w: 1440,
      h: 980,
      checkOverflow: true
    },
    {
      file: "02-light-desktop.png",
      url: `${zhDetail}?mode=light&skin=${encodeURIComponent(primarySkin)}&radius=8&density=default`,
      w: 1440,
      h: 980,
      checkOverflow: true
    },
    {
      file: "03-mobile-390.png",
      url: `${zhDetail}?mode=${loc.defaultMode}&vp=mobile&skin=${encodeURIComponent(primarySkin)}&radius=8&density=default`,
      w: 1440,
      h: 980,
      checkOverflow: true
    },
    {
      file: "04-skin-editorial-r16.png",
      url: `${zhDetail}?mode=light&skin=editorial-serif&radius=16&density=spacious`,
      w: 1440,
      h: 980,
      checkOverflow: true
    },
    {
      file: "05-skin-sharp-compact.png",
      url: `${zhDetail}?mode=dark&skin=hairline-grid&radius=0&density=compact`,
      w: 1440,
      h: 980,
      checkOverflow: true
    },
    {
      file: "06-state-or-compact.png",
      url:
        loc.group === "blocks"
          ? `${zhDetail}?mode=${loc.defaultMode}&variant=state&skin=${encodeURIComponent(primarySkin)}&radius=8`
          : `${zhDetail}?mode=${loc.defaultMode}&variant=compact&skin=${encodeURIComponent(primarySkin)}&radius=8`,
      w: 1440,
      h: 960,
      checkOverflow: true
    },
    {
      file: "07-en-bilingual.png",
      url: `${enDetail}?mode=${loc.defaultMode}&skin=${encodeURIComponent(primarySkin)}&radius=8&density=default`,
      w: 1440,
      h: 980,
      checkOverflow: true,
      checkNoHanzi: true
    },
    {
      file: "08-category-gallery.png",
      url: zhGallery,
      w: 1440,
      h: 980,
      checkOverflow: false
    }
  ];

  for (const shot of shots) {
    activeShotName = shot.file;
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: shot.w,
      height: shot.h,
      deviceScaleFactor: 1,
      mobile: false
    });
    await cdp.send("Page.navigate", { url: shot.url });

    for (let i = 0; i < 45; i += 1) {
      const state = await cdp.send("Runtime.evaluate", {
        expression: `(() => {
          if (document.readyState !== "complete") return false;
          if (document.styleSheets.length === 0) return false;
          if (document.querySelectorAll("main, section").length === 0) return false;
          const imgs = Array.from(document.images);
          return imgs.every((img) => img.complete && img.naturalWidth > 0);
        })()`,
        returnByValue: true
      });
      if (state?.result?.value === true) break;
      await sleep(250);
    }

    await cdp.send("Runtime.evaluate", {
      expression: "document.fonts ? document.fonts.ready.then(() => true) : true",
      awaitPromise: true,
      returnByValue: true
    });
    await sleep(650);

    // Strip Next.js dev indicator overlay on frameless master shots
    if (shot.isFrameless) {
      await cdp.send("Runtime.evaluate", {
        expression: `document.querySelectorAll("nextjs-portal").forEach((el) => el.remove()); true;`,
        returnByValue: true
      });
    }

    const auditRes = await cdp.send("Runtime.evaluate", {
      expression: `(() => {
        const stage = ${shot.isFrameless ? `document.querySelector("section") || document.body` : `document.querySelector("#wb-stage .preview-viewport-box") || document.querySelector("#wb-stage")`};
        const imgs = Array.from((stage || document).querySelectorAll("img"));
        const brokenImgs = imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src);
        let overflowPx = 0;
        if (stage) {
          overflowPx = Math.max(0, Math.round(stage.scrollWidth - stage.clientWidth));
        }
        const stageText = stage ? (stage.innerText || "") : "";
        const hanziMatches = stageText.match(/[\\u4e00-\\u9fff]+/g) || [];
        const fullH = Math.min(2600, Math.max(820, Math.ceil(document.documentElement.scrollHeight)));
        return { hasStage: Boolean(stage), overflowPx, brokenImgs, hanziSample: hanziMatches.slice(0, 6), fullH };
      })()`,
      returnByValue: true
    });

    const audit = auditRes?.result?.value;
    if (audit) {
      if (audit.brokenImgs?.length) {
        runtimeFailures.push(`[${shot.file}] Broken images: ${audit.brokenImgs.join(", ")}`);
      }
      if (shot.checkOverflow && audit.hasStage && audit.overflowPx > 3) {
        runtimeFailures.push(`[${shot.file}] Horizontal overflow (+${audit.overflowPx}px)`);
      }
      if (shot.checkNoHanzi && audit.hanziSample?.length) {
        runtimeFailures.push(
          `[${shot.file}] Chinese characters leaked into English stage DOM: ${audit.hanziSample.join(", ")}`
        );
      }
      if (shot.fullHeight && audit.fullH) {
        await cdp.send("Emulation.setDeviceMetricsOverride", {
          width: shot.w,
          height: audit.fullH,
          deviceScaleFactor: 1,
          mobile: false
        });
        await sleep(250);
      }
    }

    const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
    const targetPath = path.join(args.outDir, shot.file);
    fs.writeFileSync(targetPath, Buffer.from(data, "base64"));
    console.log(`[CAPTURED] ${targetPath}`);
  }

  cdp.close();

  if (runtimeFailures.length > 0) {
    console.error("\n[DOM GATE FAILURES]");
    for (const f of runtimeFailures) console.error(`  - ${f}`);
    process.exitCode = 1;
  } else {
    console.log(
      `[PASS] Captured ${shots.length} screenshots (incl. 1440px frameless master light+dark) in ${args.outDir} with zero JS errors, zero overflow, and zero EN Hanzi leaks.`
    );
  }
} finally {
  child.kill();
  try {
    fs.rmSync(profileDir, { recursive: true, force: true });
  } catch {
    // Ignore Windows temp profile cleanup race
  }
}
