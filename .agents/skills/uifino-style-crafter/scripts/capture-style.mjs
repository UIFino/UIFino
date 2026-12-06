#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

function parseArgs(argv) {
  const out = { slugs: [], base: "http://localhost:3000", outRoot: "" };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--base") out.base = argv[++i];
    else if (a === "--out") out.outRoot = argv[++i];
    else if (!a.startsWith("-")) out.slugs.push(a);
  }
  return out;
}

function findHeadlessShellInCache() {
  const cacheRoot = path.join(os.homedir(), ".cache", "hyperframes", "chrome", "chrome-headless-shell");
  if (!fs.existsSync(cacheRoot)) return undefined;
  for (const ver of fs.readdirSync(cacheRoot)) {
    const candidate = path.join(cacheRoot, ver, "chrome-headless-shell-linux64", "chrome-headless-shell");
    if (fs.existsSync(candidate)) return candidate;
  }
  return undefined;
}

function resolveBrowserExecutable() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const headlessShell = findHeadlessShellInCache();
  if (headlessShell) return headlessShell;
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
    send(method, params = {}, timeoutMs = 18000) {
      const id = nextId++;
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          if (pending.has(id)) {
            pending.delete(id);
            resolve({});
          }
        }, timeoutMs);
        pending.set(id, {
          resolve: (v) => { clearTimeout(timer); resolve(v); },
          reject: (e) => { clearTimeout(timer); reject(e); }
        });
        ws.send(JSON.stringify({ id, method, params }));
      });
    },
    close() {
      ws.close();
    }
  };
}

const args = parseArgs(process.argv);
if (args.slugs.length === 0) {
  console.error("Usage: node capture-style.mjs <slug> [slug2 ...] [--base http://localhost:3000] [--out <dir>]");
  process.exit(1);
}

const browser = resolveBrowserExecutable();
if (!browser) {
  console.error("[FAIL] No headless Chrome/Edge executable found. Set CHROME_PATH env variable.");
  process.exit(1);
}

const baseUrl = args.base.replace(/\/$/, "");
try {
  const res = await fetch(`${baseUrl}/zh/styles/${args.slugs[0]}`);
  if (!res.ok) {
    console.error(`[FAIL] Server responded HTTP ${res.status} for ${baseUrl}/zh/styles/${args.slugs[0]}`);
    process.exit(1);
  }
} catch {
  console.error(`[FAIL] Cannot reach ${baseUrl}. Start the dev/prod server first.`);
  process.exit(1);
}

const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "uifino-style-shot-"));
const debugPort = 19222 + Math.floor(Math.random() * 1000);

const child = spawn(
  browser,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--disable-breakpad",
    "--disable-crash-reporter",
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
    } catch {}
    await sleep(250);
  }

  if (!targetWsUrl) {
    throw new Error("Timed out waiting for headless browser DevTools target.");
  }

  const cdp = await createCdpClient(targetWsUrl);
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");

  for (const slug of args.slugs) {
    const outDir =
      args.outRoot && args.slugs.length === 1
        ? path.resolve(args.outRoot)
        : path.resolve(args.outRoot || path.join(".tmp", "style-review"), slug);
    fs.mkdirSync(outDir, { recursive: true });

    const zhDetailUrl = `${baseUrl}/zh/styles/${slug}`;
    const enDetailUrl = `${baseUrl}/en/styles/${slug}`;
    const zhListUrl = `${baseUrl}/zh/styles?q=${encodeURIComponent(slug)}`;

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
        scrollStageY: 980,
        scrollWindowY: 980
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

      for (let i = 0; i < 45; i += 1) {
        const state = await cdp.send("Runtime.evaluate", {
          expression: `(() => {
            if (document.readyState !== "complete") return false;
            if (document.styleSheets.length === 0) return false;
            if (document.querySelectorAll("main, aside, header").length === 0) return false;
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
      await sleep(550);

      const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
      const targetPath = path.join(outDir, shot.file);
      fs.writeFileSync(targetPath, Buffer.from(data, "base64"));
      console.log(`[CAPTURED] ${targetPath}`);
    }
    console.log(`[DONE] Inspect all ${shots.length} screenshots in ${outDir}`);
  }

  cdp.close();
} finally {
  child.kill("SIGKILL");
  try {
    fs.rmSync(profileDir, { recursive: true, force: true });
  } catch {}
}
