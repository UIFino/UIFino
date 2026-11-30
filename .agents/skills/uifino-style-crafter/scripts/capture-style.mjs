#!/usr/bin/env node
/**
 * UIFino Zero-Dependency Headless Visual Review Capturer for Styles
 *
 * Launches a single headless Edge/Chrome instance via CDP (using Node built-in WebSocket)
 * and captures 10 crisp standard-height screenshots covering every blind spot:
 *  01. Dark 3-column showcase (top)
 *  02. Light 3-column showcase (top)
 *  03. Dark full-width showcase (top)
 *  04. Light full-width showcase (top)
 *  05. Dark full-width showcase (scrolled lower half)
 *  06. Light 3-column specimen wall (top half: tokens, buttons, forms)
 *  07. Light 3-column specimen wall (scrolled lower half: table, overlays, calendar, alerts)
 *  08. Dark 3-column specimen wall (scrolled lower half: verifies dark contrast & full-height bg)
 *  09. English 3-column showcase + 16px radius stress test (/en?...&r=16)
 *  10. /zh/styles card wall thumbnail check
 *
 * Usage:
 *   node .agents/skills/uifino-style-crafter/scripts/capture-style.mjs <slug> [--base http://localhost:3000] [--out .tmp/style-review/<slug>]
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

function parseArgs(argv) {
  const out = {
    slug: "",
    base: "http://localhost:3000",
    outDir: ""
  };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--base") out.base = argv[++i];
    else if (a === "--out") out.outDir = argv[++i];
    else if (!out.slug && !a.startsWith("-")) out.slug = a;
  }
  if (!out.outDir && out.slug) {
    out.outDir = path.resolve(".tmp", "style-review", out.slug);
  }
  return out;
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
    close() {
      ws.close();
    }
  };
}

const args = parseArgs(process.argv);
if (!args.slug) {
  console.error("Usage: node capture-style.mjs <slug> [--base http://localhost:3000] [--out <dir>]");
  process.exit(1);
}

const browser = resolveBrowserExecutable();
if (!browser) {
  console.error("[FAIL] No Edge or Chrome executable found. Set CHROME_PATH env variable.");
  process.exit(1);
}

const baseUrl = args.base.replace(/\/$/, "");
const zhDetailUrl = `${baseUrl}/zh/styles/${args.slug}`;
const enDetailUrl = `${baseUrl}/en/styles/${args.slug}`;
const zhListUrl = `${baseUrl}/zh/styles?q=${encodeURIComponent(args.slug)}`;

try {
  const res = await fetch(zhDetailUrl);
  if (!res.ok) {
    console.error(`[FAIL] Server responded HTTP ${res.status} for ${zhDetailUrl}`);
    process.exit(1);
  }
} catch {
  console.error(`[FAIL] Cannot reach ${zhDetailUrl}. Start the dev/prod server first (e.g. pnpm dev).`);
  process.exit(1);
}

fs.mkdirSync(args.outDir, { recursive: true });
const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "uifino-style-shot-"));
const debugPort = 19222 + Math.floor(Math.random() * 1000);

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

  const shots = [
    { file: "01-dark-3col.png", url: `${zhDetailUrl}?mode=dark`, w: 1440, h: 920 },
    { file: "02-light-3col.png", url: `${zhDetailUrl}?mode=light`, w: 1440, h: 920 },
    { file: "03-dark-focus.png", url: `${zhDetailUrl}?mode=dark&focus=1`, w: 1440, h: 1180 },
    { file: "04-light-focus.png", url: `${zhDetailUrl}?mode=light&focus=1`, w: 1440, h: 1180 },
    {
      file: "05-showcase-lower.png",
      url: `${zhDetailUrl}?mode=dark&focus=1`,
      w: 1440,
      h: 1180,
      scrollWindowY: 1050
    },
    { file: "06-specimen-light-top.png", url: `${zhDetailUrl}?mode=light&view=specimen`, w: 1440, h: 1150 },
    {
      file: "07-specimen-light-bottom.png",
      url: `${zhDetailUrl}?mode=light&view=specimen`,
      w: 1440,
      h: 1150,
      scrollStageY: 1650
    },
    {
      file: "08-specimen-dark-bottom.png",
      url: `${zhDetailUrl}?mode=dark&view=specimen`,
      w: 1440,
      h: 1150,
      scrollStageBottom: true
    },
    { file: "09-en-radius16.png", url: `${enDetailUrl}?r=16`, w: 1440, h: 960 },
    { file: "10-styles-list.png", url: zhListUrl, w: 1440, h: 1020 }
  ];

  for (const shot of shots) {
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: shot.w,
      height: shot.h,
      deviceScaleFactor: 1,
      mobile: false
    });
    await cdp.send("Page.navigate", { url: shot.url });

    for (let i = 0; i < 40; i += 1) {
      const state = await cdp.send("Runtime.evaluate", {
        expression: `document.readyState === "complete" && document.styleSheets.length > 0 && document.querySelectorAll("main, aside, header").length > 0`,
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
    if (shot.scrollStageBottom) {
      await cdp.send("Runtime.evaluate", {
        expression: `(() => { const el = document.querySelector("[class*='overflow-y-auto']:not(aside)"); if (el) el.scrollTop = el.scrollHeight; return el ? el.scrollTop : -1; })()`,
        returnByValue: true
      });
    } else if (shot.scrollStageY) {
      await cdp.send("Runtime.evaluate", {
        expression: `(() => { const el = document.querySelector("[class*='overflow-y-auto']:not(aside)"); if (el) el.scrollTop = ${shot.scrollStageY}; return el ? el.scrollTop : -1; })()`,
        returnByValue: true
      });
    }
    if (shot.scrollWindowY) {
      await cdp.send("Runtime.evaluate", {
        expression: `window.scrollTo(0, ${shot.scrollWindowY}); window.scrollY;`,
        returnByValue: true
      });
    }
    await sleep(600);

    const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
    const targetPath = path.join(args.outDir, shot.file);
    fs.writeFileSync(targetPath, Buffer.from(data, "base64"));
    console.log(`[CAPTURED] ${targetPath}`);
  }

  cdp.close();
  console.log(`[DONE] Inspect all ${shots.length} screenshots in ${args.outDir} before marking style complete.`);
} finally {
  child.kill();
  try {
    fs.rmSync(profileDir, { recursive: true, force: true });
  } catch {
    // Ignore temp profile cleanup errors on Windows
  }
}
