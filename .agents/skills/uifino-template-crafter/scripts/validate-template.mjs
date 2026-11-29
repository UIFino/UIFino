#!/usr/bin/env node
// UIFino Self-Contained Multi-File Template Cartridge Validator
// Usage:
//   node .agents/skills/uifino-template-crafter/scripts/validate-template.mjs <template-slug>

import fs from "node:fs";
import path from "node:path";

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: node validate-template.mjs <template-slug>");
  process.exit(1);
}

const tplDir = path.resolve("src", "registry", "templates", slug);
const metaFile = path.join(tplDir, "meta.ts");
const sandboxFile = path.join(tplDir, "sandbox.tsx");
const thumbFile = path.join(tplDir, "thumbnail.tsx");
const sourceFile = path.join(tplDir, "source.ts");
const projectDir = path.join(tplDir, "project");
const designMdFile = path.join(projectDir, "DESIGN.md");
const tokensCssFile = path.join(projectDir, "src", "styles", "tokens.css");
const projCompDir = path.join(projectDir, "src", "components");
const projAppDir = path.join(projectDir, "src", "app");

const errors = [];

for (const [f, label] of [
  [metaFile, "meta.ts"],
  [sandboxFile, "sandbox.tsx"],
  [thumbFile, "thumbnail.tsx"],
  [sourceFile, "source.ts (run bundle-template.mjs)"],
  [designMdFile, "project/DESIGN.md"],
  [tokensCssFile, "project/src/styles/tokens.css"]
]) {
  if (!fs.existsSync(f)) errors.push(`Missing required file ${label}`);
}

let kind = "starter";
let routePaths = [];

if (fs.existsSync(metaFile)) {
  const mSrc = fs.readFileSync(metaFile, "utf8");
  const kindMatch = mSrc.match(/kind\s*:\s*["'](starter|page)["']/);
  if (kindMatch) kind = kindMatch[1];

  for (const field of [
    "SandboxComponent:",
    "ThumbnailComponent:",
    "filesSource",
    "detailOverride:",
    "routePages:",
    "includedBlocks:"
  ]) {
    if (!mSrc.includes(field)) {
      errors.push(`meta.ts missing required self-contained binding "${field.replace(":", "")}"`);
    }
  }

  // Extract declared route paths inside detailOverride.routePages
  const pathMatches = [...mSrc.matchAll(/path\s*:\s*["'](\/[^"']*)["']/g)];
  routePaths = pathMatches.map((m) => m[1]);

  // Verify all includedBlocks hrefs point to real component directories
  const hrefMatches = [...mSrc.matchAll(/href\s*:\s*["']\/components\/([^/"']+)\/([^/"']+)["']/g)];
  const compRoot = path.resolve("src", "registry", "components");
  for (const hm of hrefMatches) {
    const [, catId, compId] = hm;
    const existsInAnyGroup = ["sections", "blocks", "motion"].some((g) =>
      fs.existsSync(path.join(compRoot, g, catId, compId, "meta.ts"))
    );
    if (!existsInAnyGroup) {
      errors.push(`includedBlocks href "/components/${catId}/${compId}" does not match any registered component`);
    }
  }
}

if (fs.existsSync(designMdFile)) {
  const dLines = fs.readFileSync(designMdFile, "utf8").split("\n").length;
  if (dLines < 25) {
    errors.push(`project/DESIGN.md is too short (${dLines} lines < 25); include tokens, typography, and anti-AI-slop rules`);
  }
}

if (fs.existsSync(projCompDir)) {
  const compFiles = fs.readdirSync(projCompDir).filter((f) => f.endsWith(".tsx"));
  if (kind === "starter" && !compFiles.includes("shell.tsx")) {
    errors.push(`Starter kit must include shared layout shell at project/src/components/shell.tsx`);
  }
  if (compFiles.length < 2) {
    errors.push(`project/src/components/ must split modular sub-components (>= 2 .tsx files, found ${compFiles.length})`);
  }
} else {
  errors.push(`Missing modular components directory project/src/components/`);
}

if (fs.existsSync(projAppDir)) {
  if (kind === "starter" && routePaths.length > 0) {
    for (const rp of routePaths) {
      const relPage =
        rp === "/"
          ? path.join(projAppDir, "page.tsx")
          : path.join(projAppDir, ...rp.replace(/^\//, "").split("/"), "page.tsx");
      if (!fs.existsSync(relPage)) {
        errors.push(`Declared route "${rp}" has no matching real route file at ${path.relative(tplDir, relPage)}`);
      }
    }
  }
} else {
  errors.push(`Missing route directory project/src/app/`);
}

if (fs.existsSync(sandboxFile)) {
  const sSrc = fs.readFileSync(sandboxFile, "utf8");
  if (!sSrc.includes("./project/")) {
    errors.push(`sandbox.tsx must import real page/view components from ./project/ (single source of truth)`);
  }
  if (!sSrc.includes("activePath") || !sSrc.includes("mode")) {
    errors.push(`sandbox.tsx must accept and respond to both "activePath" and "mode" props`);
  }
}

// Check forbidden placeholder copy across project/
function checkForbiddenCopy(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      checkForbiddenCopy(full);
    } else if (entry.name.endsWith(".tsx") || entry.name.endsWith(".md")) {
      const txt = fs.readFileSync(full, "utf8");
      if (/lorem ipsum/i.test(txt)) {
        errors.push(`${path.relative(tplDir, full)} contains forbidden "lorem ipsum" placeholder copy`);
      }
      if (/DESIGN\.MD VERIFIED/i.test(txt)) {
        errors.push(`${path.relative(tplDir, full)} contains forbidden self-promotional badge "DESIGN.MD VERIFIED"`);
      }
    }
  }
}
checkForbiddenCopy(projectDir);

if (errors.length > 0) {
  for (const e of errors) console.error(`[FAIL] template/${slug}: ${e}`);
  process.exit(1);
}

console.log(`[PASS] template/${slug} passed multi-file runnable project & single-source sandbox gates!`);
