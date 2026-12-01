#!/usr/bin/env node
/**
 * UIFino v3 Reference Site Pixel & CSS Probe for Components
 *
 * Captures crisp 1440px reference screenshots (viewport slices + per-section crops)
 * and extracts computed typography, colors, shadows, radii, CSS transforms, and masks
 * from any live public benchmark URL into `.tmp/component-refs/<name>/`.
 *
 * Usage:
 *   node .agents/skills/uifino-component-crafter/scripts/probe-reference.mjs --name agenforce --url https://agenforce-marketing-template.vercel.app/ [--proxy http://127.0.0.1:7897]
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

function parseArgs(argv) {
  const out = { name: "", url: "", proxy: "" };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--name") out.name = argv[++i];
    else if (a === "--url") out.url = argv[++i];
    else if (a === "--proxy") out.proxy = argv[++i];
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
    "/usr/bin/chromium"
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
if (!args.name || !args.url) {
  console.error("Usage: node probe-reference.mjs --name <ref-name> --url <https://...> [--proxy http://127.0.0.1:7897]");
  process.exit(1);
}

const browser = resolveBrowserExecutable();
if (!browser) {
  console.error("[FAIL] No Edge or Chrome executable found.");
  process.exit(1);
}

const outDir = path.resolve(".tmp", "component-refs", args.name);
fs.mkdirSync(outDir, { recursive: true });
const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "uifino-ref-probe-"));
const debugPort = 19622 + Math.floor(Math.random() * 1000);

const launchArgs = [
  "--headless=new",
  "--disable-gpu",
  "--no-first-run",
  "--no-default-browser-check",
  `--remote-debugging-port=${debugPort}`,
  `--user-data-dir=${profileDir}`
];
if (args.proxy) launchArgs.push(`--proxy-server=${args.proxy}`);
launchArgs.push("about:blank");

const child = spawn(browser, launchArgs, { stdio: "ignore" });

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
      // Wait for browser
    }
    await sleep(250);
  }
  if (!targetWsUrl) throw new Error("Timed out waiting for headless browser DevTools target.");

  const cdp = await createCdpClient(targetWsUrl);
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 960,
    deviceScaleFactor: 1,
    mobile: false
  });

  await cdp.send("Page.navigate", { url: args.url });
  for (let i = 0; i < 60; i += 1) {
    const ready = await cdp.send("Runtime.evaluate", {
      expression: `document.readyState === "complete" && document.body && document.body.innerText.trim().length > 40`,
      returnByValue: true
    });
    if (ready?.result?.value === true) break;
    await sleep(300);
  }
  await cdp.send("Runtime.evaluate", {
    expression: "document.fonts ? document.fonts.ready.then(() => true) : true",
    awaitPromise: true,
    returnByValue: true
  });
  await sleep(1200);

  // Scroll through once to trigger any scroll-reveal animations
  const metricsRes = await cdp.send("Runtime.evaluate", {
    expression: `(async () => {
      const totalH = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      for (let y = 0; y <= totalH; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 140));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 400));

      const bodyStyle = getComputedStyle(document.body);
      const h1 = document.querySelector("h1");
      const h1Style = h1 ? getComputedStyle(h1) : null;
      const h2s = Array.from(document.querySelectorAll("h2")).slice(0, 8).map((el) => {
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return {
          text: el.innerText.trim().slice(0, 80),
          y: Math.round(r.top + window.scrollY),
          fontFamily: s.fontFamily,
          fontSize: s.fontSize,
          fontWeight: s.fontWeight,
          letterSpacing: s.letterSpacing,
          lineHeight: s.lineHeight,
          color: s.color
        };
      });
      const buttons = Array.from(document.querySelectorAll("button, a")).filter((el) => {
        const s = getComputedStyle(el);
        return s.boxShadow !== "none" && el.innerText.trim().length > 0 && el.innerText.trim().length < 40;
      }).slice(0, 8).map((el) => {
        const s = getComputedStyle(el);
        return {
          text: el.innerText.trim(),
          bg: s.backgroundColor,
          color: s.color,
          radius: s.borderRadius,
          padding: s.padding,
          boxShadow: s.boxShadow,
          border: s.border
        };
      });
      const transforms = Array.from(document.querySelectorAll("*")).filter((el) => {
        const s = getComputedStyle(el);
        return (s.transform && s.transform !== "none" && s.transform.includes("matrix3d")) ||
               (s.maskImage && s.maskImage !== "none") ||
               (s.webkitMaskImage && s.webkitMaskImage !== "none");
      }).slice(0, 16).map((el) => {
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return {
          tag: el.tagName,
          cls: String(el.className || "").slice(0, 140),
          y: Math.round(r.top + window.scrollY),
          w: Math.round(r.width),
          h: Math.round(r.height),
          transform: s.transform,
          perspective: s.perspective,
          maskImage: s.maskImage || s.webkitMaskImage
        };
      });
      return {
        url: location.href,
        title: document.title,
        totalHeight: totalH,
        bodyBg: bodyStyle.backgroundColor,
        bodyFont: bodyStyle.fontFamily,
        h1: h1Style ? {
          text: h1.innerText.trim().slice(0, 120),
          fontFamily: h1Style.fontFamily,
          fontSize: h1Style.fontSize,
          fontWeight: h1Style.fontWeight,
          letterSpacing: h1Style.letterSpacing,
          lineHeight: h1Style.lineHeight,
          color: h1Style.color
        } : null,
        h2s,
        shadowedButtons: buttons,
        transformsAndMasks: transforms
      };
    })()`,
    awaitPromise: true,
    returnByValue: true
  });

  const metrics = metricsRes?.result?.value || {};
  fs.writeFileSync(path.join(outDir, "reference-metrics.json"), JSON.stringify(metrics, null, 2), "utf8");
  console.log(`[METRICS] Saved ${path.join(outDir, "reference-metrics.json")} (totalHeight=${metrics.totalHeight}px)`);

  // Capture crisp 1440x960 overlapping slices down the page
  const totalHeight = Math.min(metrics.totalHeight || 4800, 12000);
  const step = 840;
  let idx = 1;
  for (let y = 0; y < totalHeight; y += step) {
    await cdp.send("Runtime.evaluate", {
      expression: `window.scrollTo(0, ${y}); true;`,
      returnByValue: true
    });
    await sleep(450);
    const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
    const file = `ref-${String(idx).padStart(2, "0")}-y${y}.png`;
    fs.writeFileSync(path.join(outDir, file), Buffer.from(data, "base64"));
    console.log(`[REF] ${path.join(outDir, file)}`);
    idx += 1;
    if (idx > 14) break;
  }

  cdp.close();
  console.log(`[DONE] Captured ${idx - 1} reference slices + CSS metrics in ${outDir}`);
} finally {
  child.kill();
  try {
    fs.rmSync(profileDir, { recursive: true, force: true });
  } catch {
    // Ignore cleanup errors
  }
}
