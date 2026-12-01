#!/usr/bin/env node
/**
 * UIFino v2 Self-Contained Component Cartridge Validator
 *
 * Enforces v2 clean-delivery, cross-skin token binding, anti-AI-slop,
 * bilingual purity, source freshness, and accessibility guardrails.
 *
 * Usage:
 *   node .agents/skills/uifino-component-crafter/scripts/validate-component.mjs <component-slug> [--allow-legacy]
 */

import fs from "node:fs";
import path from "node:path";

const targetSlug = process.argv.find((a, idx) => idx >= 2 && !a.startsWith("-"));
const allowLegacy = process.argv.includes("--allow-legacy");

if (!targetSlug) {
  console.error("Usage: node validate-component.mjs <component-slug> [--allow-legacy]");
  process.exit(1);
}

const compRoot = path.resolve("src", "registry", "components");
let foundDir = null;
let foundGroup = null;
let foundCategory = null;

for (const group of ["sections", "blocks", "motion"]) {
  const gDir = path.join(compRoot, group);
  if (!fs.existsSync(gDir)) continue;
  for (const cat of fs.readdirSync(gDir, { withFileTypes: true })) {
    if (!cat.isDirectory()) continue;
    const candidate = path.join(gDir, cat.name, targetSlug);
    if (fs.existsSync(candidate)) {
      foundDir = candidate;
      foundGroup = group;
      foundCategory = cat.name;
      break;
    }
  }
}

if (!foundDir) {
  console.error(`[FAIL] Component folder for "${targetSlug}" not found under src/registry/components/`);
  process.exit(1);
}

const pascal = targetSlug
  .split("-")
  .filter(Boolean)
  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
  .join("");

const errors = [];
const warnings = [];

const compFile = path.join(foundDir, "component.tsx");
const usageFile = path.join(foundDir, "usage.tsx");
const demoFile = path.join(foundDir, "demo.tsx");
const sourceFile = path.join(foundDir, "source.ts");
const metaFile = path.join(foundDir, "meta.ts");

const ANTI_SLOP_PATTERNS = [
  { re: /DESIGN\.MD VERIFIED/i, reason: "forbidden self-praise badge copy" },
  { re: /lorem ipsum/i, reason: "forbidden Lorem ipsum placeholder" },
  { re: /["'`]\s*0[1-9]\s*\/\/\s*/, reason: "forbidden mechanical AI section prefix ('01 // ...')" },
  { re: /["'`]\s*(?:TOL|SEC|AXIS|FIG|MAT)\s*[·./]\s*\d/i, reason: "forbidden mechanical AI index label" },
  { re: /from-(?:purple|violet|fuchsia)-\d+\s+to-(?:cyan|blue|pink)-\d+/i, reason: "forbidden generic AI rainbow gradient" },
  { re: /\b(?:Agenforce|Aceternity|Acebuilder)\b/i, reason: "leaked reference template brand name into component/demo copy (must customize with original brand)" }
];

function checkLocalComponentImages(fileLabel, src, targetArr) {
  const matches = [...src.matchAll(/["'](\/components\/[a-z0-9-]+\/[^"']+\.(?:png|jpg|jpeg|webp|svg))["']/gi)];
  for (const m of matches) {
    const rel = m[1];
    const abs = path.resolve("public", rel.replace(/^\//, ""));
    if (!fs.existsSync(abs)) {
      targetArr.push(`${fileLabel}: references missing local asset ${rel} (expected at ${abs})`);
    }
  }
}

const CLOUD_CLICHE_PATTERNS = [
  { re: /\bfra1\b|\biad1\b|\bsin1\b/i, reason: "overused cloud edge region cliché (fra1/iad1/sin1)" },
  { re: /边缘接入节点|全球\s*48\s*个边缘|边缘请求轨迹/, reason: "overused cloud telemetry cliché copy" },
  { re: /Edge PoPs|99\.98%\s*Uptime/i, reason: "overused cloud SLA cliché copy" }
];

function scanPatterns(fileLabel, src, rules, targetArr) {
  for (const rule of rules) {
    if (rule.re.test(src)) {
      targetArr.push(`${fileLabel}: ${rule.reason}`);
    }
  }
}

for (const [f, name] of [
  [compFile, "component.tsx"],
  [demoFile, "demo.tsx"],
  [sourceFile, "source.ts"],
  [metaFile, "meta.ts"]
]) {
  if (!fs.existsSync(f)) errors.push(`Missing required file ${name}`);
}

if (!fs.existsSync(usageFile)) {
  if (allowLegacy) {
    warnings.push("Missing clean usage.tsx (legacy mode allowed)");
  } else {
    errors.push("Missing required clean user example file usage.tsx (v2 requires usage.tsx separated from workbench demo.tsx)");
  }
}

  if (fs.existsSync(usageFile)) {
    const uSrc = fs.readFileSync(usageFile, "utf8");
    checkLocalComponentImages("usage.tsx", uSrc, errors);
  }
  if (fs.existsSync(demoFile)) {
    const dSrc = fs.readFileSync(demoFile, "utf8");
    checkLocalComponentImages("demo.tsx", dSrc, errors);
  }
  if (fs.existsSync(compFile)) {
    const cSrc = fs.readFileSync(compFile, "utf8");
    checkLocalComponentImages("component.tsx", cSrc, errors);
  }

  // 1. Validate pure component.tsx
if (fs.existsSync(compFile)) {
  const cSrc = fs.readFileSync(compFile, "utf8");
  scanPatterns("component.tsx", cSrc, ANTI_SLOP_PATTERNS, errors);
  if (!allowLegacy) {
    scanPatterns("component.tsx", cSrc, CLOUD_CLICHE_PATTERNS, errors);
  }

  for (const leak of ["stateView", "ResolvedWorkbenchTokens", "useLocale", "next-intl"]) {
    if (cSrc.includes(leak)) {
      errors.push(`component.tsx leaks UIFino workbench/site internal "${leak}"`);
    }
  }

  if (/\bdark\?\s*:\s*boolean\b/.test(cSrc)) {
    const msg = "component.tsx declares `dark?: boolean` prop; v2 components must adapt automatically via CSS vars (--ui-shadow-card, --ui-highlight, --ui-surface)";
    if (allowLegacy) warnings.push(msg);
    else errors.push(msg);
  }

  for (const reqVar of ["--ui-canvas", "--ui-surface", "--ui-border", "--ui-ink", "--ui-muted", "--ui-accent"]) {
    if (foundGroup !== "motion" && !cSrc.includes(reqVar)) {
      warnings.push(`component.tsx does not reference semantic CSS variable ${reqVar}`);
    }
  }

  if (!cSrc.includes("--ui-radius-card") && !cSrc.includes("--ui-radius-ctrl")) {
    warnings.push("component.tsx does not bind --ui-radius-card / --ui-radius-ctrl");
  }

  if (foundGroup !== "motion" && !cSrc.includes("--ui-pad-card") && !cSrc.includes("--ui-pad-stage")) {
    const msg = "component.tsx does not bind --ui-pad-stage / --ui-pad-card (density switch will have no effect)";
    if (allowLegacy) warnings.push(msg);
    else errors.push(msg);
  }

  if (/(?:sm|md|lg|xl):grid-cols-/.test(cSrc) && !/@(?:sm|md|lg|xl):/.test(cSrc)) {
    errors.push("component.tsx uses window breakpoints instead of Tailwind @container breakpoints (@sm:/@md:/@lg:)");
  }

  if (/<button\b|<input\b|<a\b/.test(cSrc) && !cSrc.includes("focus-visible")) {
    errors.push("component.tsx contains interactive controls without visible focus-visible styles");
  }

  if (foundGroup === "motion" && !/prefers-reduced-motion|motion-reduce/.test(cSrc)) {
    errors.push("motion component.tsx must respect prefers-reduced-motion / motion-reduce");
  }
}

// 2. Validate clean user usage.tsx
if (fs.existsSync(usageFile)) {
  const uSrc = fs.readFileSync(usageFile, "utf8");
  scanPatterns("usage.tsx", uSrc, ANTI_SLOP_PATTERNS, errors);
  scanPatterns("usage.tsx", uSrc, CLOUD_CLICHE_PATTERNS, errors);

  if (!/from\s+["']\.\/component["']/.test(uSrc)) {
    errors.push(`usage.tsx must import the component from "./component"`);
  }

  for (const forbidden of [
    "tokens?:",
    "tokenStyle",
    "stateView",
    "viewport",
    "ResolvedWorkbenchTokens",
    "useLocale",
    "isZh"
  ]) {
    if (uSrc.includes(forbidden)) {
      errors.push(`usage.tsx leaks UIFino workbench scaffolding ("${forbidden}"); keep usage.tsx purely user-facing`);
    }
  }
}

// 3. Validate workbench demo.tsx
if (fs.existsSync(demoFile)) {
  const dSrc = fs.readFileSync(demoFile, "utf8");
  scanPatterns("demo.tsx", dSrc, ANTI_SLOP_PATTERNS, errors);
  if (!allowLegacy) {
    scanPatterns("demo.tsx", dSrc, CLOUD_CLICHE_PATTERNS, errors);
  }

  if (!dSrc.includes("tokens")) {
    errors.push(`demo.tsx must accept and apply "tokens" for live skin/radius/density switching`);
  }
  if (!dSrc.includes("isZh")) {
    const msg = `demo.tsx must accept "isZh" to render authentic Chinese & English workbench demos`;
    if (allowLegacy) warnings.push(msg);
    else errors.push(msg);
  }
  if (foundGroup === "blocks") {
    if (!dSrc.includes("stateView")) {
      errors.push(`block demo.tsx must handle "stateView" for authentic loading/empty/error state preview`);
    }
    for (const st of ["loading", "empty", "error"]) {
      if (!dSrc.includes(`"${st}"`) && !dSrc.includes(`'${st}'`)) {
        warnings.push(`block demo.tsx may be missing "${st}" state preview option`);
      }
    }
  }

  const enLeakMatches = [...dSrc.matchAll(/\ben\s*:\s*["']([^"'\n]*[\u4e00-\u9fff][^"'\n]*)["']/g)];
  for (const m of enLeakMatches) {
    errors.push(`demo.tsx leaks Chinese characters into English field: en: "${m[1]}"`);
  }
}

// 4. Validate source.ts freshness
if (fs.existsSync(sourceFile) && fs.existsSync(compFile)) {
  const sSrc = fs.readFileSync(sourceFile, "utf8");
  const expectedComp = fs.readFileSync(compFile, "utf8").replace(/\r\n/g, "\n").trim() + "\n";
  const examplePath = fs.existsSync(usageFile) ? usageFile : demoFile;
  const expectedExample =
    fs
      .readFileSync(examplePath, "utf8")
      .replace(/\r\n/g, "\n")
      .trim()
      .replace(/from\s+["']\.\/component["']/g, `from "./${pascal}"`) + "\n";

  if (!sSrc.includes(JSON.stringify(expectedComp))) {
    errors.push("source.ts is out of sync with component.tsx; re-run bundle-source.mjs");
  }
  if (!sSrc.includes(JSON.stringify(expectedExample))) {
    errors.push(
      `source.ts is out of sync with ${fs.existsSync(usageFile) ? "usage.tsx" : "demo.tsx"}; re-run bundle-source.mjs`
    );
  }
}

// 5. Validate meta.ts
if (fs.existsSync(metaFile)) {
  const mSrc = fs.readFileSync(metaFile, "utf8");
  for (const field of [
    "nameZh:",
    "descEn:",
    "descZh:",
    "contract:",
    "contractZh:",
    "DemoComponent:",
    "filesSource:",
    "dependencies:",
    "propsSpec:"
  ]) {
    if (!mSrc.includes(field)) {
      errors.push(`meta.ts missing required self-contained field "${field.replace(":", "")}"`);
    }
  }

  if (!mSrc.includes("references:")) {
    const msg = `meta.ts missing "references" field documenting benchmark inspirations`;
    if (allowLegacy) warnings.push(msg);
    else errors.push(msg);
  }

  const propRows = (mSrc.match(/\bdescZh\s*:/g) || []).length - 1;
  if (propRows < 3) {
    warnings.push(`meta.ts propsSpec looks thin (${Math.max(0, propRows)} documented prop rows)`);
  }
}

for (const w of warnings) {
  console.warn(`[WARN] component/${foundGroup}/${foundCategory}/${targetSlug}: ${w}`);
}

if (errors.length > 0) {
  for (const e of errors) {
    console.error(`[FAIL] component/${foundGroup}/${foundCategory}/${targetSlug}: ${e}`);
  }
  process.exit(1);
}

console.log(
  `[PASS] component/${foundGroup}/${foundCategory}/${targetSlug} passed v2 cartridge, clean-usage, token, i18n & freshness gates!`
);
