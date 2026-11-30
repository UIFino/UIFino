#!/usr/bin/env node
/**
 * UIFino Deterministic Website Design Harvester (v2 — Anti-Ghosting, Mobile Lazy Hydration & Modal Shield)
 *
 * Usage:
 *   node .agents/skills/uifino-catalog-harvester/scripts/harvest-site.mjs --id vercel --url https://vercel.com [--proxy http://127.0.0.1:7897] [--pages "/pricing,/docs,/login"]
 *
 * Outputs:
 *   public/catalog/<id>/cover.jpg
 *   public/catalog/<id>/pages/<pageId>-desktop.jpg
 *   public/catalog/<id>/pages/<pageId>-mobile.jpg
 *   public/catalog/<id>/sections/01-header.jpg ...
 *   public/catalog/<id>/raw-probe.json
 */

import crypto from "node:crypto";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

function parseArgs(argv) {
  const out = {};
  for (let i = 2; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--id") out.id = argv[++i];
    else if (arg === "--url") out.url = argv[++i];
    else if (arg === "--proxy") out.proxy = argv[++i];
    else if (arg === "--pages") out.pages = argv[++i];
  }
  return out;
}

function resolveBrowserExecutable() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const candidates = [
    // Windows: Edge preferred per workspace rules, then Chrome
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    // macOS
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    // Linux
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser"
  ];
  return candidates.find((p) => existsSync(p));
}

async function detectPageGateOrCrash(page, expectedPageId = "home") {
  return page.evaluate((pageId) => {
    const title = (document.title || "").toLowerCase();
    const bodyText = (document.body?.innerText || "").slice(0, 1800).toLowerCase();
    const hasTurnstile = Boolean(
      document.querySelector(
        'iframe[src*="challenges.cloudflare.com"], iframe[src*="hcaptcha.com"], iframe[src*="recaptcha"], #challenge-running, #cf-challenge-running'
      )
    );
    const challengeTitle =
      title.includes("just a moment") ||
      title.includes("attention required") ||
      title.includes("access denied") ||
      title.includes("security check");
    const challengeBody =
      bodyText.includes("verify you are human") ||
      bodyText.includes("checking if the site connection is secure") ||
      bodyText.includes("enable javascript and cookies to continue");

    if (hasTurnstile || challengeTitle || challengeBody) {
      return {
        blocked: true,
        kind: "challenge",
        reason: `Challenge detected (title="${document.title}")`
      };
    }

    const clientCrash =
      bodyText.includes("application error: a client-side exception has occurred") ||
      bodyText.includes("500 internal server error") ||
      title.includes("404") ||
      title.includes("page not found") ||
      bodyText.startsWith("404\n") ||
      bodyText.includes("this page could not be found");

    if (clientCrash) {
      return {
        blocked: true,
        kind: "crash_or_404",
        reason: `Crash or 404 page detected (title="${document.title}")`
      };
    }

    if (pageId !== "login") {
      const p = window.location.pathname.toLowerCase();
      if (
        pageId !== "home" &&
        (/^\/(login|signin|sign-in|signup|sign-up|auth|careers|jobs)(\/|$)/.test(p) || p === "/")
      ) {
        return {
          blocked: true,
          kind: "redirect_mismatch",
          reason: `Subpage "${pageId}" redirected to mismatched path "${window.location.pathname}"`
        };
      }
    }

    return { blocked: false, kind: "", reason: "" };
  }, expectedPageId);
}

async function dismissBlockingOverlays(page, isLoginPage = false) {
  await page
    .addStyleTag({
      content: `
        #onetrust-consent-sdk,
        #CybotCookiebotDialog,
        .cky-consent-container,
        .osano-cm-window,
        #usercentrics-root,
        #cookie-notice,
        [id*="cookie-banner" i],
        [class*="cookie-banner" i],
        [id*="cookie-consent" i],
        [class*="cookie-consent" i],
        [aria-label*="cookie" i][role="dialog"],
        #intercom-container,
        .crisp-client,
        #hubspot-messages-iframe-container,
        iframe[title*="chat" i],
        [class*="chat-widget" i] {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
          pointer-events: none !important;
        }
      `
    })
    .catch(() => {});

  // Dismiss blocking modal dialogs (cookie settings, region switchers, sign-in walls on public pages)
  await page
    .evaluate((allowAuthModal) => {
      const dialogs = Array.from(
        document.querySelectorAll('[role="dialog"], [aria-modal="true"], [class*="modal" i], [class*="popup" i]')
      );
      for (const dlg of dialogs) {
        const rect = dlg.getBoundingClientRect();
        if (rect.width < 120 || rect.height < 60) continue;
        const cs = getComputedStyle(dlg);
        if (cs.position !== "fixed" && cs.position !== "sticky" && dlg.getAttribute("aria-modal") !== "true") {
          continue;
        }
        const txt = (dlg.innerText || "").slice(0, 600).toLowerCase();
        const isNoiseModal =
          txt.includes("cookie") ||
          txt.includes("privacy") ||
          txt.includes("consent") ||
          txt.includes("select your country") ||
          txt.includes("choose your country") ||
          txt.includes("region") ||
          txt.includes("newsletter") ||
          (!allowAuthModal && (txt.includes("login or sign up") || txt.includes("sign in to")));
        if (isNoiseModal) {
          dlg.style.setProperty("display", "none", "important");
        }
      }
      // Unlock body scroll if a dismissed modal locked overflow
      document.documentElement.style.removeProperty("overflow");
      document.body.style.removeProperty("overflow");
    }, isLoginPage)
    .catch(() => {});
}

async function triggerLazyAndReturnTop(page) {
  await page
    .evaluate(async () => {
      // Eagerly load lazy images
      for (const img of Array.from(document.querySelectorAll('img[loading="lazy"]'))) {
        img.setAttribute("loading", "eager");
      }
      const total = Math.max(
        document.body?.scrollHeight || 0,
        document.documentElement?.scrollHeight || 0,
        2400
      );
      const maxScroll = Math.min(total, 16000);
      for (let y = 0; y <= maxScroll; y += 640) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      await new Promise((r) => setTimeout(r, 600));
      window.scrollTo(0, 0);
      if (document.fonts?.ready) {
        await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
      }
    })
    .catch(() => {});
  await page.waitForTimeout(1200);
}

/**
 * Prevents Chromium fullPage:true viewport-tiling ghosting (duplicate hero/navbar halfway down)
 * and floating fixed disclaimer/CTA bars slicing across content.
 * Call right before `page.screenshot({ fullPage: true })`.
 */
async function normalizeForFullPageScreenshot(page) {
  await page
    .evaluate(() => {
      window.scrollTo(0, 0);
      document.documentElement.style.setProperty("height", "auto", "important");
      document.documentElement.style.setProperty("max-height", "none", "important");
      document.documentElement.style.setProperty("overflow", "visible", "important");
      document.body.style.setProperty("height", "auto", "important");
      document.body.style.setProperty("max-height", "none", "important");
      document.body.style.setProperty("overflow", "visible", "important");

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const all = Array.from(document.querySelectorAll("*"));

      for (const el of all) {
        const cs = getComputedStyle(el);
        if (cs.position !== "fixed" && cs.position !== "sticky") continue;
        const r = el.getBoundingClientRect();
        const tag = el.tagName.toLowerCase();
        const isTopNav =
          (tag === "header" || tag === "nav" || el.querySelector("nav")) &&
          r.top <= 32 &&
          r.height >= 32 &&
          r.height <= 140;

        if (cs.position === "sticky") {
          // Demote ALL sticky elements (both top navs and scrollytelling sidebars) to relative
          // so tiled/fullPage captures never clone sticky panels multiple times down the page,
          // and collapse artificial 200vh–400vh scrollytelling parent runways!
          el.style.setProperty("position", "relative", "important");
          el.style.setProperty("top", "auto", "important");
          el.style.setProperty("bottom", "auto", "important");
          const parent = el.parentElement;
          if (parent && parent !== document.body && parent !== document.documentElement) {
            const pr = parent.getBoundingClientRect();
            if (pr.height > vh * 1.6 && r.height > 80 && pr.height > r.height * 1.6) {
              parent.style.setProperty("height", "auto", "important");
              parent.style.setProperty("min-height", "0px", "important");
            }
          }
          continue;
        }

        if (isTopNav && cs.position === "fixed") {
          el.style.setProperty("position", "absolute", "important");
          el.style.setProperty("top", "0px", "important");
          el.style.setProperty("left", "0px", "important");
          el.style.setProperty("right", "0px", "important");
          continue;
        }

        if (cs.position === "fixed") {
          const isHiddenOverlay =
            cs.pointerEvents === "none" ||
            cs.opacity === "0" ||
            cs.visibility === "hidden";
          if (isHiddenOverlay && !el.querySelector("h1, main")) {
            el.style.setProperty("display", "none", "important");
          } else if (r.width >= vw * 0.85 && r.height >= vh * 0.75 && r.top <= 10) {
            // Full-viewport decorative backdrop: pin once to top instead of tiling every 900px
            el.style.setProperty("position", "absolute", "important");
            el.style.setProperty("top", "0px", "important");
          } else if (r.top > 130 && r.height < 260) {
            // Floating bottom disclaimer / sticky floating bar / ask-AI pill that covers content
            el.style.setProperty("display", "none", "important");
          }
        }
      }

      // Reveal scroll-fade sections/footers inside main/footer that stayed stuck at opacity: 0
      const revealCandidates = Array.from(
        document.querySelectorAll("main section, main div, footer, footer section, footer div")
      );
      for (const node of revealCandidates) {
        const ncs = getComputedStyle(node);
        if (
          ncs.opacity === "0" &&
          ncs.display !== "none" &&
          ncs.visibility !== "hidden" &&
          ncs.position !== "fixed" &&
          ncs.position !== "absolute" &&
          node.getAttribute("role") !== "dialog" &&
          node.getAttribute("aria-hidden") !== "true"
        ) {
          const nr = node.getBoundingClientRect();
          if (nr.width >= 200 && nr.height >= 40) {
            node.style.setProperty("opacity", "1", "important");
            node.style.setProperty("transform", "none", "important");
          }
        }
      }
    })
    .catch(() => {});
  await page.waitForTimeout(200);
}

async function discoverSubpages(page, baseOrigin, explicitPathsCsv = "") {
  const found = [{ id: "home", path: "/", titleZh: "产品首页", titleEn: "Home" }];

  if (explicitPathsCsv) {
    const labelMap = [
      { id: "pricing", titleZh: "定价方案", titleEn: "Pricing", re: /pricing|plan/i },
      { id: "changelog", titleZh: "更新日志", titleEn: "Changelog", re: /changelog|release|update|whats-new/i },
      { id: "docs", titleZh: "技术文档", titleEn: "Docs", re: /doc|guide|reference/i },
      { id: "login", titleZh: "登录入口", titleEn: "Log in", re: /login|signin|sign-in/i },
      { id: "features", titleZh: "核心特性", titleEn: "Features", re: /feature|product|platform/i }
    ];
    const parts = explicitPathsCsv
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    for (const p of parts) {
      const cleanPath = p.startsWith("/") ? p : `/${p}`;
      if (cleanPath === "/") continue;
      const matched = labelMap.find((m) => m.re.test(cleanPath));
      const fallbackId = cleanPath.replace(/^\/+|\/+$/g, "").split("/")[0] || "subpage";
      found.push({
        id: matched ? matched.id : fallbackId,
        path: cleanPath,
        titleZh: matched ? matched.titleZh : "核心子页",
        titleEn: matched ? matched.titleEn : "Subpage"
      });
    }
    return found.slice(0, 4);
  }

  const discovered = await page.evaluate((origin) => {
    const anchors = Array.from(document.querySelectorAll("a[href]"));
    const rules = [
      { id: "pricing", titleZh: "定价方案", titleEn: "Pricing", re: /^\/(pricing|plans)\/?$/i },
      { id: "changelog", titleZh: "更新日志", titleEn: "Changelog", re: /^\/(changelog|releases|updates|whats-new)\/?$/i },
      { id: "docs", titleZh: "技术文档", titleEn: "Docs", re: /^\/(docs|documentation|guides)\/?$/i },
      { id: "login", titleZh: "登录入口", titleEn: "Log in", re: /^\/(login|signin|sign-in)\/?$/i },
      { id: "features", titleZh: "核心特性", titleEn: "Features", re: /^\/(features|product)\/?$/i }
    ];
    const items = [];

    for (const rule of rules) {
      for (const a of anchors) {
        try {
          const u = new URL(a.getAttribute("href") || "", origin);
          if (u.origin !== origin) continue;
          if (rule.re.test(u.pathname)) {
            items.push({
              id: rule.id,
              path: u.pathname,
              titleZh: rule.titleZh,
              titleEn: rule.titleEn
            });
            break;
          }
        } catch {
          // ignore malformed href
        }
      }
      if (items.length >= 3) break;
    }
    return items;
  }, baseOrigin);

  return [...found, ...discovered].slice(0, 4);
}

async function extractDomDesignTelemetry(page) {
  return page.evaluate(() => {
    const colorProbeCtx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    function rgbToHex(raw) {
      if (!raw || raw === "transparent" || raw === "rgba(0, 0, 0, 0)") return null;
      const m = raw.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,/\s]+([\d.]+))?\)/i);
      if (m) {
        const alpha = m[4] !== undefined ? Number(m[4]) : 1;
        if (alpha < 0.04) return null;
        const toHex = (n) => Number(n).toString(16).padStart(2, "0").toUpperCase();
        return {
          hex: `#${toHex(m[1])}${toHex(m[2])}${toHex(m[3])}`,
          alpha: Number(alpha.toFixed(2)),
          raw
        };
      }
      // Fallback for modern CSS Color 4 formats: oklch(...), lab(...), color(display-p3 ...)
      if (colorProbeCtx) {
        try {
          colorProbeCtx.clearRect(0, 0, 1, 1);
          colorProbeCtx.fillStyle = "rgba(0,0,0,0)";
          colorProbeCtx.fillStyle = raw;
          colorProbeCtx.fillRect(0, 0, 1, 1);
          const [r, g, b, a] = colorProbeCtx.getImageData(0, 0, 1, 1).data;
          const alpha = Number((a / 255).toFixed(2));
          if (alpha < 0.04) return null;
          const toHex = (n) => Number(n).toString(16).padStart(2, "0").toUpperCase();
          return { hex: `#${toHex(r)}${toHex(g)}${toHex(b)}`, alpha, raw };
        } catch {
          return null;
        }
      }
      return null;
    }

    function luminance(hex) {
      const r = parseInt(hex.slice(1, 3), 16) / 255;
      const g = parseInt(hex.slice(3, 5), 16) / 255;
      const b = parseInt(hex.slice(5, 7), 16) / 255;
      const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
      return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    }

    const bodyBg =
      rgbToHex(getComputedStyle(document.body).backgroundColor) ||
      rgbToHex(getComputedStyle(document.documentElement).backgroundColor) || {
        hex: "#FFFFFF",
        alpha: 1,
        raw: "rgb(255,255,255)"
      };
    const defaultTheme = luminance(bodyBg.hex) < 0.35 ? "dark" : "light";

    const bgBuckets = new Map();
    const textBuckets = new Map();
    const borderBuckets = new Map();

    const els = Array.from(
      document.querySelectorAll("body, header, main, section, div, article, footer, button, a, h1, h2, p")
    ).slice(0, 600);
    let totalBgArea = 0;

    for (const el of els) {
      const rect = el.getBoundingClientRect();
      if (rect.width < 8 || rect.height < 8) continue;
      const area = Math.min(rect.width, 1440) * Math.min(rect.height, 2400);
      const cs = getComputedStyle(el);

      const bg = rgbToHex(cs.backgroundColor);
      if (bg && bg.alpha >= 0.4) {
        totalBgArea += area;
        bgBuckets.set(bg.hex, (bgBuckets.get(bg.hex) || 0) + area);
      }

      const fg = rgbToHex(cs.color);
      if (fg && (el.textContent || "").trim().length > 0) {
        textBuckets.set(fg.hex, (textBuckets.get(fg.hex) || 0) + 1);
      }

      if (parseFloat(cs.borderTopWidth) > 0) {
        const bd = rgbToHex(cs.borderTopColor);
        if (bd) {
          const key = bd.alpha < 0.9 ? `${bd.hex} (${Math.round(bd.alpha * 100)}%)` : bd.hex;
          borderBuckets.set(key, (borderBuckets.get(key) || 0) + 1);
        }
      }
    }

    const topBgs = [...bgBuckets.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([hex, area]) => ({
        hex,
        sharePct: totalBgArea > 0 ? `${Math.max(0.5, Number(((area / totalBgArea) * 100).toFixed(1)))}%` : "1%"
      }));

    const topTexts = [...textBuckets.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([hex, count]) => ({ hex, count }));

    const topBorders = [...borderBuckets.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([color, count]) => ({ color, count }));

    function sampleType(selector, level) {
      const el = document.querySelector(selector);
      if (!el) return null;
      const cs = getComputedStyle(el);
      const fam = (cs.fontFamily.split(",")[0] || "Inter").replace(/['"]/g, "").trim();
      return {
        level,
        detectedFamily: fam,
        size: cs.fontSize,
        weight: cs.fontWeight,
        lineHeight: cs.lineHeight,
        tracking: cs.letterSpacing,
        color: rgbToHex(cs.color)?.hex || null,
        sampleText: (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60)
      };
    }

    const typography = [
      sampleType("h1", "H1 Hero"),
      sampleType("main h2, section h2, h2", "H2 Section"),
      sampleType("main h3, section h3, h3", "H3 Card Title"),
      sampleType("main p, section p, p", "Body Copy"),
      sampleType("code, pre, kbd, [class*='mono' i]", "Code & Meta")
    ].filter(Boolean);

    const headerEl = document.querySelector("header");
    const headerCs = headerEl ? getComputedStyle(headerEl) : null;
    const headerRect = headerEl ? headerEl.getBoundingClientRect() : null;

    const ctaCandidates = Array.from(
      document.querySelectorAll("header a, header button, main a, main button")
    ).filter((el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const bg = rgbToHex(cs.backgroundColor);
      return r.width >= 64 && r.height >= 26 && r.height <= 64 && bg && bg.hex !== bodyBg.hex;
    });
    const primaryBtn = ctaCandidates[0] || null;
    const btnCs = primaryBtn ? getComputedStyle(primaryBtn) : null;
    const btnRect = primaryBtn ? primaryBtn.getBoundingClientRect() : null;

    const containerWidths = Array.from(document.querySelectorAll("main > *, section > div, .container"))
      .map((el) => Math.round(el.getBoundingClientRect().width))
      .filter((w) => w >= 900 && w <= 1380);
    const containerMaxWidth = containerWidths.length
      ? `${containerWidths.sort((a, b) => b - a)[0]}px`
      : "1200px";

    let logoSvg = null;
    const headerAnchors = Array.from(document.querySelectorAll("header a, nav a"));
    const brandAnchor = headerAnchors.find((a) => {
      const href = (a.getAttribute("href") || "").toLowerCase();
      if (/github\.com|twitter\.com|x\.com|discord|linkedin\.com|youtube\.com/.test(href)) return false;
      return Boolean(a.querySelector("svg"));
    });
    const headerSvg = brandAnchor ? brandAnchor.querySelector("svg") : null;
    if (headerSvg && headerSvg.outerHTML.length < 5500) {
      logoSvg = headerSvg.outerHTML.replace(/\s+/g, " ").trim();
    }

    return {
      title: document.title,
      metaDescription: document.querySelector('meta[name="description"]')?.getAttribute("content") || "",
      defaultTheme,
      canvasHex: bodyBg.hex,
      containerMaxWidth,
      logoSvg,
      topBgs,
      topTexts,
      topBorders,
      typography,
      geometry: {
        header:
          headerCs && headerRect
            ? {
                height: `${Math.round(headerRect.height)}px`,
                background: headerCs.backgroundColor,
                backdropFilter: headerCs.backdropFilter,
                borderBottom: `${headerCs.borderBottomWidth} ${headerCs.borderBottomStyle} ${headerCs.borderBottomColor}`
              }
            : null,
        primaryButton:
          btnCs && btnRect
            ? {
                label: (primaryBtn.textContent || "").replace(/\s+/g, " ").trim().slice(0, 28),
                height: `${Math.round(btnRect.height)}px`,
                padding: `0 ${btnCs.paddingRight}`,
                radius: btnCs.borderRadius,
                background: rgbToHex(btnCs.backgroundColor)?.hex || btnCs.backgroundColor,
                color: rgbToHex(btnCs.color)?.hex || btnCs.color,
                border: `${btnCs.borderTopWidth} ${btnCs.borderTopStyle} ${btnCs.borderTopColor}`,
                shadow: btnCs.boxShadow,
                transition: btnCs.transition
              }
            : null
      }
    };
  });
}

async function extractContiguousBands(page) {
  return page.evaluate(() => {
    const totalH = Math.max(document.documentElement.scrollHeight, document.body?.scrollHeight || 0, 1);
    const rawBlocks = [];
    const candidates = Array.from(
      document.querySelectorAll("header, main > section, main > div, body > section, article, footer")
    );

    for (const el of candidates) {
      const r = el.getBoundingClientRect();
      const top = Math.max(0, Math.round(r.top + window.scrollY));
      const height = Math.round(r.height);
      if (height < 52 || r.width < 260) continue;
      if (rawBlocks.some((b) => Math.abs(b.top - top) < 48)) continue;
      const heading = el.querySelector("h1, h2, h3");
      rawBlocks.push({
        tag: el.tagName.toLowerCase(),
        heading: heading ? (heading.textContent || "").replace(/\s+/g, " ").trim().slice(0, 64) : "",
        top,
        height
      });
    }

    rawBlocks.sort((a, b) => a.top - b.top);
    const merged = rawBlocks.slice(0, 8);
    if (merged.length === 0) {
      return [
        {
          index: "01",
          tag: "main",
          heading: document.title,
          top: 0,
          height: totalH,
          topPct: 0,
          heightPct: 100
        }
      ];
    }

    return merged.map((blk, i) => {
      const prev = i > 0 ? merged[i - 1] : null;
      const isHeaderBar = i === 0 && (blk.tag === "header" || blk.tag === "nav") && blk.height <= 120;
      const prevWasHeaderBar =
        i === 1 && prev && (prev.tag === "header" || prev.tag === "nav") && prev.height <= 120;

      const startPx = i === 0 ? 0 : prevWasHeaderBar ? prev.top + prev.height : blk.top;
      const endPx = isHeaderBar
        ? blk.top + blk.height
        : i === merged.length - 1
          ? totalH
          : merged[i + 1].top;

      const topPct = Number(((startPx / totalH) * 100).toFixed(2));
      const endPct =
        i === merged.length - 1 && !isHeaderBar ? 100 : Number(((endPx / totalH) * 100).toFixed(2));
      const heightPct = Number(Math.max(0.4, endPct - topPct).toFixed(2));
      return {
        index: String(i + 1).padStart(2, "0"),
        tag: blk.tag,
        heading: blk.heading,
        top: startPx,
        height: Math.max(44, endPx - startPx),
        topPct,
        heightPct
      };
    });
  });
}

async function cropViewportSlice(page, topY, heightPx, outPath, hideHeader = false) {
  await page.evaluate(
    ({ y, hide }) => {
      document.documentElement.style.setProperty("height", "auto", "important");
      document.documentElement.style.setProperty("overflow", "visible", "important");
      document.body.style.setProperty("height", "auto", "important");
      document.body.style.setProperty("overflow", "visible", "important");
      const hdr = document.querySelector("header, nav");
      if (hdr) hdr.style.visibility = hide ? "hidden" : "visible";
      window.scrollTo(0, Math.max(0, y - 12));
    },
    { y: topY, hide: hideHeader }
  );
  await page.waitForTimeout(260);
  const actualY = await page.evaluate(() => window.scrollY);
  const offsetInVp = Math.min(820, Math.max(0, topY - actualY));
  const clipH = Math.max(56, Math.min(Math.max(56, heightPx), 900 - offsetInVp));
  const buf = await page.screenshot({
    clip: { x: 0, y: offsetInVp, width: 1440, height: clipH },
    type: "jpeg",
    quality: 86
  });
  await page.evaluate(() => {
    const hdr = document.querySelector("header");
    if (hdr) hdr.style.visibility = "visible";
  });
  const sha = crypto.createHash("sha256").update(buf).digest("hex");
  await fs.writeFile(outPath, buf);
  return { sha, byteLength: buf.length };
}

async function main() {
  const args = parseArgs(process.argv);
  if (!args.id || !args.url) {
    console.error(
      "Usage: node harvest-site.mjs --id <brand-id> --url <https://example.com> [--proxy <url>] [--pages \"/pricing,/docs\"]"
    );
    process.exit(1);
  }

  const baseUrl = args.url.replace(/\/+$/, "");
  const origin = new URL(baseUrl).origin;
  const proxyServer = args.proxy || process.env.HTTPS_PROXY || process.env.HTTP_PROXY || "";
  const executablePath = resolveBrowserExecutable();

  const launchOpts = {
    headless: true,
    ...(executablePath ? { executablePath } : {}),
    ...(proxyServer ? { proxy: { server: proxyServer } } : {})
  };

  console.log(`[harvest] Launching headless browser (${executablePath || "playwright default"})`);
  const browser = await chromium.launch(launchOpts);

  try {
    const outRoot = path.resolve("public", "catalog", args.id);
    const pagesDir = path.join(outRoot, "pages");
    const sectionsDir = path.join(outRoot, "sections");
    await fs.mkdir(pagesDir, { recursive: true });
    await fs.mkdir(sectionsDir, { recursive: true });

    const deskCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1
    });
    // Use DPR=1 on mobile when pages exceed 7,800px CSS height to prevent Chromium Skia 16,384px texture wrap-around ghosting;
    // default to DPR=1 (390px CSS/bitmap) for rock-solid tall-page captures up to 16,384px.
    const mobCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      isMobile: true
    });

    const homePage = await deskCtx.newPage();
    // Set 1440x1920 (exact 3:4 portrait desktop frame) so cover.jpg captures full 1440px width
    // down through y=1920px without horizontal clipping OR top/bottom letterbox bars!
    await homePage.setViewportSize({ width: 1440, height: 1920 });
    await homePage.goto(`${baseUrl}/`, { waitUntil: "networkidle", timeout: 40000 }).catch(() =>
      homePage.goto(`${baseUrl}/`, { waitUntil: "domcontentloaded", timeout: 35000 })
    );
    await homePage.waitForTimeout(2200);

    const homeGate = await detectPageGateOrCrash(homePage, "home");
    if (homeGate.blocked) {
      console.error(`[BLOCKED_BY_CHALLENGE] ${baseUrl} -> ${homeGate.reason}`);
      process.exit(4);
    }

    await dismissBlockingOverlays(homePage, false);
    await triggerLazyAndReturnTop(homePage);
    await dismissBlockingOverlays(homePage, false);
    await homePage.waitForTimeout(400);

    const rawCoverBuf = await homePage.screenshot({
      clip: { x: 0, y: 0, width: 1440, height: 1920 },
      type: "png"
    });
    const resizedCoverB64 = await homePage.evaluate(async (pngB64) => {
      const img = new Image();
      img.src = `data:image/png;base64,${pngB64}`;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1440;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, 1080, 1440);
      return canvas.toDataURL("image/jpeg", 0.9).split(",")[1];
    }, rawCoverBuf.toString("base64"));
    await fs.writeFile(path.join(outRoot, "cover.jpg"), Buffer.from(resizedCoverB64, "base64"));

    await homePage.setViewportSize({ width: 1440, height: 900 });
    await homePage.waitForTimeout(200);

    const telemetry = await extractDomDesignTelemetry(homePage);
    const targetPages = await discoverSubpages(homePage, origin, args.pages || "");
    await homePage.close();

    const pageCaptures = [];
    const sectionSlices = [];
    const seenSliceHashes = new Set();

    for (const pg of targetPages) {
      const fullUrl = `${origin}${pg.path}`;
      const isLogin = pg.id === "login";
      console.log(`[harvest] Capturing ${pg.id} -> ${fullUrl}`);

      const dPage = await deskCtx.newPage();
      await dPage.goto(fullUrl, { waitUntil: "networkidle", timeout: 40000 }).catch(() =>
        dPage.goto(fullUrl, { waitUntil: "domcontentloaded", timeout: 35000 })
      );
      await dPage.waitForTimeout(2200);

      const subGate = await detectPageGateOrCrash(dPage, pg.id);
      if (subGate.blocked) {
        if (pg.id === "home") {
          console.error(`[BLOCKED_BY_CHALLENGE] ${fullUrl} -> ${subGate.reason}`);
          process.exit(4);
        }
        console.warn(`[skip] Subpage ${fullUrl} skipped: ${subGate.reason}`);
        await dPage.close();
        continue;
      }

      await dismissBlockingOverlays(dPage, isLogin);
      await triggerLazyAndReturnTop(dPage);
      await dismissBlockingOverlays(dPage, isLogin);

      if (pg.id === "changelog") {
        await dPage.evaluate(() => {
          const articles = Array.from(document.querySelectorAll("article"));
          if (articles.length > 4) articles.slice(4).forEach((el) => el.remove());
        });
      }

      const desktopBands = await extractContiguousBands(dPage);

      if (pg.id === "home") {
        const sliceCandidates = desktopBands.slice(0, 6);
        for (let i = 0; i < sliceCandidates.length; i += 1) {
          const b = sliceCandidates[i];
          const code = String(sectionSlices.length + 1).padStart(2, "0");
          const fileName = `${code}-${b.tag}.jpg`;
          const diskOut = path.join(sectionsDir, fileName);
          const { sha, byteLength } = await cropViewportSlice(
            dPage,
            b.top,
            Math.min(b.height, 840),
            diskOut,
            i > 0
          );
          if (seenSliceHashes.has(sha) || byteLength < 4200) {
            await fs.unlink(diskOut).catch(() => {});
            console.warn(`[skip] Dropped duplicate or blank slice at y=${b.top}px`);
            continue;
          }
          seenSliceHashes.add(sha);
          sectionSlices.push({
            index: code,
            selector: `<${b.tag}>`,
            heading: b.heading,
            bbox: `1440 × ${Math.min(b.height, 840)}px (y: ${b.top}px)`,
            img: `/catalog/${args.id}/sections/${fileName}`
          });
        }
      }

      await normalizeForFullPageScreenshot(dPage);
      await dPage.screenshot({
        path: path.join(pagesDir, `${pg.id}-desktop.jpg`),
        fullPage: true,
        type: "jpeg",
        quality: 84
      });
      await dPage.close();

      // Mobile capture with full lazy-hydration, modal shield, and anti-ghosting normalization
      const mPage = await mobCtx.newPage();
      await mPage.goto(fullUrl, { waitUntil: "networkidle", timeout: 40000 }).catch(() =>
        mPage.goto(fullUrl, { waitUntil: "domcontentloaded", timeout: 35000 })
      );
      await mPage.waitForTimeout(2000);

      const mobGate = await detectPageGateOrCrash(mPage, pg.id);
      if (mobGate.blocked) {
        console.warn(`[skip] Mobile subpage ${fullUrl} blocked (${mobGate.reason}); dropping page pair.`);
        await mPage.close();
        await fs.unlink(path.join(pagesDir, `${pg.id}-desktop.jpg`)).catch(() => {});
        continue;
      }

      await dismissBlockingOverlays(mPage, isLogin);
      await triggerLazyAndReturnTop(mPage);
      await dismissBlockingOverlays(mPage, isLogin);

      if (pg.id === "changelog") {
        await mPage.evaluate(() => {
          const articles = Array.from(document.querySelectorAll("article"));
          if (articles.length > 4) articles.slice(4).forEach((el) => el.remove());
        });
      }

      const mobileBands = await extractContiguousBands(mPage);
      await normalizeForFullPageScreenshot(mPage);
      await mPage.screenshot({
        path: path.join(pagesDir, `${pg.id}-mobile.jpg`),
        fullPage: true,
        type: "jpeg",
        quality: 82
      });
      await mPage.close();

      pageCaptures.push({
        id: pg.id,
        titleZh: pg.titleZh,
        titleEn: pg.titleEn,
        path: pg.path,
        url: fullUrl,
        desktopImg: `/catalog/${args.id}/pages/${pg.id}-desktop.jpg`,
        mobileImg: `/catalog/${args.id}/pages/${pg.id}-mobile.jpg`,
        desktopBands,
        mobileBands
      });
    }

    const probeReport = {
      id: args.id,
      baseUrl,
      capturedAt: new Date().toISOString().slice(0, 10),
      coverImg: `/catalog/${args.id}/cover.jpg`,
      telemetry,
      pages: pageCaptures,
      sections: sectionSlices
    };

    const probePath = path.join(outRoot, "raw-probe.json");
    await fs.writeFile(probePath, JSON.stringify(probeReport, null, 2), "utf8");
    console.log(`[done] Harvest complete! Raw probe written to ${probePath}`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("[harvest:error]", err);
  process.exit(1);
});
