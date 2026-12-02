#!/usr/bin/env node
// UIFino Self-Contained Multi-File Template Cartridge Validator & Standalone Compile Gate (v2.0)
// Usage:
//   node .agents/skills/uifino-template-crafter/scripts/validate-template.mjs <template-slug> [--skip-compile]

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const slug = process.argv[2];
const skipCompile = process.argv.includes("--skip-compile");
if (!slug) {
  console.error("Usage: node validate-template.mjs <template-slug> [--skip-compile]");
  process.exit(1);
}

const tplDir = path.resolve("src", "registry", "templates", slug);
const metaFile = path.join(tplDir, "meta.ts");
const sandboxFile = path.join(tplDir, "sandbox.tsx");
const sourceFile = path.join(tplDir, "source.ts");
const projectDir = path.join(tplDir, "project");
const designMdFile = path.join(projectDir, "DESIGN.md");
const tokensCssFile = path.join(projectDir, "src", "styles", "tokens.css");
const projCompDir = path.join(projectDir, "src", "components");
const projAppDir = path.join(projectDir, "src", "app");
const publicRoot = path.resolve("public");

const errors = [];
const warnings = [];

for (const [f, label] of [
  [metaFile, "meta.ts"],
  [sandboxFile, "sandbox.tsx"],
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
    "filesSource",
    "compatibleSkinIds:",
    "references:",
    "covers:",
    "detailOverride:",
    "routePages:",
    "includedBlocks:"
  ]) {
    if (!mSrc.includes(field)) {
      errors.push(`meta.ts missing required v2.0 binding "${field.replace(":", "")}"`);
    }
  }

  // Check compatibleSkinIds count >= 3
  const compatMatch = mSrc.match(/compatibleSkinIds\s*:\s*\[([^\]]*)\]/);
  const compatIds = compatMatch ? [...compatMatch[1].matchAll(/["']([^"']+)["']/g)] : [];
  if (compatIds.length < 3) {
    errors.push(`meta.ts must declare at least 3 compatibleSkinIds (found ${compatIds.length})`);
  }

  // Check references includes at least 1 real live benchmark URL (v3.0 Pixel-Replication Dead Rule)
  const refMatch = mSrc.match(/references\s*:\s*\[([\s\S]*?)\]/);
  const refs = refMatch ? [...refMatch[1].matchAll(/["']([^"']+)["']/g)].map((m) => m[1]) : [];
  if (refs.length < 1) {
    errors.push(`meta.ts must record the live benchmark URL in references[]`);
  }
  if (!refs.some((r) => /https?:\/\//i.test(r))) {
    errors.push(
      `meta.ts references[] must include the real benchmark website/template URL (https://...) per v3.0 Pixel-Level Replication rule`
    );
  }

  // Verify covers files exist on disk
  const coverPaths = [...mSrc.matchAll(/["'](\/templates\/[^"']+\.(?:jpg|jpeg|png|webp))["']/g)].map(
    (m) => m[1]
  );
  if (coverPaths.length < 4) {
    errors.push(`meta.ts covers must reference real captured 16:10 covers in /templates/${slug}/ (run capture-template.mjs)`);
  }
  for (const webPath of coverPaths) {
    const absImg = path.join(publicRoot, webPath.replace(/^\//, ""));
    if (!fs.existsSync(absImg)) {
      errors.push(`Missing referenced image on disk: public${webPath}`);
    }
  }

  // Extract declared route paths inside detailOverride.routePages
  const routePagesBlock = mSrc.match(/routePages\s*:\s*\[([\s\S]*?)\]\s*,?\s*\n\s*includedBlocks/);
  const blockSrc = routePagesBlock ? routePagesBlock[1] : mSrc;
  const pathMatches = [...blockSrc.matchAll(/path\s*:\s*["'](\/[^"']*)["']/g)];
  routePaths = pathMatches.map((m) => m[1]);

  if (routePaths.length === 0) {
    errors.push(`meta.ts detailOverride.routePages must declare at least 1 route`);
  }
  if (!blockSrc.includes("thumbDark:") || !blockSrc.includes("thumbLight:")) {
    errors.push(`meta.ts routePages entries must bind real captured thumbDark and thumbLight images`);
  }

  // Verify includedBlocks hrefs point to existing component directories
  const hrefMatches = [...mSrc.matchAll(/href\s*:\s*["']\/components\/([^/"']+)\/([^/"']+)["']/g)];
  const compRoot = path.resolve("src", "registry", "components");
  for (const hm of hrefMatches) {
    const [, catId, compId] = hm;
    const existsInAnyGroup = ["sections", "blocks", "motion"].some((g) =>
      fs.existsSync(path.join(compRoot, g, catId, compId, "meta.ts"))
    );
    if (!existsInAnyGroup) {
      errors.push(`includedBlocks href "/components/${catId}/${compId}" does not match any component directory`);
    }
  }
}

// DESIGN.md length & quality gate
if (fs.existsSync(designMdFile)) {
  const dTxt = fs.readFileSync(designMdFile, "utf8");
  const dLines = dTxt.split("\n").length;
  if (dLines < 30) {
    errors.push(`project/DESIGN.md is too short (${dLines} lines < 30); include tokens, typography, layout rhythm, and anti-AI-slop rules`);
  }
  if (!dTxt.includes("--tpl-")) {
    errors.push(`project/DESIGN.md must document the unified --tpl-* semantic token contract`);
  }
  if (!/https?:\/\//i.test(dTxt)) {
    errors.push(`project/DESIGN.md must document the live 1:1 replication benchmark URL (https://...) and measured visual specs`);
  }
}

// Unified --tpl-* token contract gate
if (fs.existsSync(tokensCssFile)) {
  const css = fs.readFileSync(tokensCssFile, "utf8");
  for (const token of [
    "--tpl-canvas",
    "--tpl-surface",
    "--tpl-elevated",
    "--tpl-border",
    "--tpl-ink",
    "--tpl-muted",
    "--tpl-accent",
    "--tpl-accent-fg"
  ]) {
    if (!css.includes(token)) {
      errors.push(`project/src/styles/tokens.css missing mandatory unified semantic token "${token}"`);
    }
  }
  if (!css.includes('[data-theme="light"]') || !css.includes('[data-tpl-mode="light"]')) {
    errors.push(`project/src/styles/tokens.css must support both [data-theme="light"] and [data-tpl-mode="light"]`);
  }
  if (!css.includes('[data-theme="dark"]') || !css.includes('[data-tpl-mode="dark"]')) {
    errors.push(`project/src/styles/tokens.css must support both [data-theme="dark"] and [data-tpl-mode="dark"]`);
  }
  const legacyPrefixMatch = css.match(/--(?:obs|stp)-canvas\s*:/);
  if (legacyPrefixMatch) {
    errors.push(`project/src/styles/tokens.css still uses legacy private prefix (${legacyPrefixMatch[0]}); migrate strictly to --tpl-*`);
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
      if (rp.includes("#")) continue;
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

// Deep scan project/ for anti-AI-slop, alias leaks, legacy prefixes, and broken public image paths
const COPY_FORBIDDEN_PATTERNS = [
  { re: /lorem ipsum/i, msg: 'forbidden "lorem ipsum" placeholder copy' },
  { re: /DESIGN\.MD VERIFIED/i, msg: 'forbidden self-promotional badge "DESIGN.MD VERIFIED"' },
  { re: /\b(?:10,000\+|12,000\+|100,000\+)\s*(?:happy\s+users|teams|developers|工程团队)/i, msg: "forbidden fake vanity metric hype copy" },
  { re: /(?:P99\s+Edge\s+Sync|Multi-Region\s+SLA|Deltas\s*\/\s*Second|sync-worker-tyo)/i, msg: "forbidden cliché fake cloud-telemetry AI trope" },
  { re: /\b(?:0[1-9]\s*\/\/\s*[\u4e00-\u9fffA-Za-z]|SEC\s*·\s*0|TOL\s*·\s*0|FIG\s+1\.0|AXIS\s*·\s*X)/, msg: "forbidden mechanical AI numbering eyebrow" }
];

const CODE_FORBIDDEN_PATTERNS = [
  { re: /from\s+["']@\//, msg: 'forbidden "@/" path alias inside project/ (use clean relative imports)' },
  { re: /var\(--(?:obs|stp)-/, msg: "legacy private CSS variable prefix (--obs-* / --stp-*); use unified --tpl-*" },
  { re: /(?:^|[\s"'`])dark:[a-z0-9-[\]]+/i, msg: 'forbidden Tailwind "dark:" utility class inside project/ (use [data-tpl-mode="dark"] / [data-theme="dark"] --tpl-* vars in tokens.css instead of OS prefers-color-scheme)' }
];

const definedTplVars = new Set([
  "--tpl-canvas",
  "--tpl-surface",
  "--tpl-elevated",
  "--tpl-border",
  "--tpl-ink",
  "--tpl-muted",
  "--tpl-accent",
  "--tpl-accent-fg",
  "--tpl-accent-soft",
  "--tpl-ok",
  "--tpl-warn",
  "--tpl-danger",
  "--tpl-radius",
  "--tpl-font-display",
  "--tpl-font-body",
  "--tpl-font-mono"
]);
if (fs.existsSync(tokensCssFile)) {
  const tokensTxt = fs.readFileSync(tokensCssFile, "utf8");
  for (const m of tokensTxt.matchAll(/(--tpl-[a-z0-9-]+)\s*:/gi)) {
    definedTplVars.add(m[1]);
  }
}

let usesAccentAsText = false;

function scanProjectTree(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanProjectTree(full);
    } else if (/\.(?:tsx?|md|css)$/.test(entry.name)) {
      const rel = path.relative(tplDir, full);
      const txt = fs.readFileSync(full, "utf8");
      const isSourceCode = /\.tsx?$/.test(entry.name);
      if (isSourceCode && /text-\[var\(--tpl-accent\)\]/.test(txt)) {
        usesAccentAsText = true;
      }
      if (isSourceCode) {
        const missingVars = new Set();
        for (const m of txt.matchAll(/var\((--tpl-[a-z0-9-]+)(?:\s*,|\s*\))/gi)) {
          if (!definedTplVars.has(m[1])) missingVars.add(m[1]);
        }
        for (const mv of missingVars) {
          errors.push(`${rel} references undefined CSS variable "${mv}" not declared in project/src/styles/tokens.css`);
        }
      }
      for (const rule of CODE_FORBIDDEN_PATTERNS) {
        if (!isSourceCode && rule.msg.includes('Tailwind "dark:"')) continue;
        if (rule.re.test(txt)) {
          errors.push(`${rel} contains ${rule.msg}`);
        }
      }
      if (isSourceCode) {
        for (const rule of COPY_FORBIDDEN_PATTERNS) {
          if (rule.re.test(txt)) {
            errors.push(`${rel} contains ${rule.msg}`);
          }
        }
      }
      // Verify any /templates/<slug>/... image reference inside TSX exists on disk
      if (entry.name.endsWith(".tsx")) {
        for (const m of txt.matchAll(/["'](\/templates\/[^"']+\.(?:png|jpg|jpeg|webp|svg))["']/g)) {
          const absImg = path.join(publicRoot, m[1].replace(/^\//, ""));
          if (!fs.existsSync(absImg)) {
            errors.push(`${rel} references missing image public${m[1]}`);
          }
        }
      }
    }
  }
}
scanProjectTree(projectDir);

// Automated Compatible Skin Contrast Gate (catches illegible light/dark accent text like #C8F916 on #FFFFFF)
function hexToLuminance(hex) {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => `${c}${c}`).join("") : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  const ch = [0, 2, 4].map((i) => {
    const s = Number.parseInt(full.slice(i, i + 2), 16) / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

function contrastRatio(hexA, hexB) {
  const l1 = hexToLuminance(hexA);
  const l2 = hexToLuminance(hexB);
  if (l1 === null || l2 === null) return null;
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

function readSkinPalettes(skinId) {
  const candidates = [
    path.resolve("src", "registry", "styles", skinId, "index.ts"),
    path.resolve("src", "registry", "catalog", "websites", skinId, "index.ts"),
    path.resolve("src", "registry", "catalog", "apps", skinId, "index.ts")
  ];
  const file = candidates.find((p) => fs.existsSync(p));
  if (!file) return null;
  const txt = fs.readFileSync(file, "utf8");
  const extract = (blockName) => {
    const bm = txt.match(new RegExp(`${blockName}\\s*:\\s*\\{([\\s\\S]*?)\\}`));
    if (!bm) return null;
    const surf = bm[1].match(/surface\s*:\s*["'](#[0-9a-fA-F]{3,6})["']/)?.[1];
    const acc = bm[1].match(/accent\s*:\s*["'](#[0-9a-fA-F]{3,6})["']/)?.[1];
    return surf && acc ? { surface: surf, accent: acc } : null;
  };
  return { dark: extract("dark"), light: extract("light") };
}

function parseTokensCssModeBlocks(css) {
  const results = [];
  const blockRegex = /([^{}]+)\{([^{}]+)\}/g;
  for (const m of css.matchAll(blockRegex)) {
    const selector = m[1].trim();
    const body = m[2];
    const modeLabel =
      selector.includes('data-tpl-mode="dark"') || selector.includes('data-theme="dark"')
        ? "dark"
        : selector.includes('data-tpl-mode="light"') || selector.includes('data-theme="light"')
          ? "light"
          : null;
    if (!modeLabel) continue;
    const getHex = (varName) =>
      body.match(new RegExp(`${varName}\\s*:\\s*(#[0-9a-fA-F]{3,6})`))?.[1] ?? null;
    results.push({
      mode: modeLabel,
      canvas: getHex("--tpl-canvas"),
      surface: getHex("--tpl-surface"),
      ink: getHex("--tpl-ink"),
      muted: getHex("--tpl-muted"),
      accent: getHex("--tpl-accent"),
      accentFg: getHex("--tpl-accent-fg")
    });
  }
  return results;
}

if (fs.existsSync(tokensCssFile)) {
  const css = fs.readFileSync(tokensCssFile, "utf8");
  for (const blk of parseTokensCssModeBlocks(css)) {
    if (blk.ink && blk.canvas) {
      const inkRatio = contrastRatio(blk.ink, blk.canvas);
      if (inkRatio !== null && inkRatio < 4.5) {
        errors.push(
          `tokens.css (${blk.mode}) --tpl-ink (${blk.ink}) on --tpl-canvas (${blk.canvas}) contrast is ${inkRatio.toFixed(2)}:1 (< 4.5:1 AA)`
        );
      }
    }
    if (blk.muted && blk.surface) {
      const mutedRatio = contrastRatio(blk.muted, blk.surface);
      if (mutedRatio !== null && mutedRatio < 4.5) {
        errors.push(
          `tokens.css (${blk.mode}) --tpl-muted (${blk.muted}) on --tpl-surface (${blk.surface}) contrast is ${mutedRatio.toFixed(2)}:1 (< 4.5:1 AA)`
        );
      }
    }
    if (blk.accentFg && blk.accent) {
      const btnRatio = contrastRatio(blk.accentFg, blk.accent);
      if (btnRatio !== null && btnRatio < 4.5) {
        errors.push(
          `tokens.css (${blk.mode}) --tpl-accent-fg (${blk.accentFg}) on --tpl-accent (${blk.accent}) contrast is ${btnRatio.toFixed(2)}:1 (< 4.5:1 AA for primary buttons)`
        );
      }
    }
  }
}

if (usesAccentAsText && fs.existsSync(metaFile)) {
  const mSrc = fs.readFileSync(metaFile, "utf8");
  const compatMatch = mSrc.match(/compatibleSkinIds\s*:\s*\[([^\]]*)\]/);
  const compatIds = compatMatch ? [...compatMatch[1].matchAll(/["']([^"']+)["']/g)].map((m) => m[1]) : [];
  for (const sid of compatIds) {
    const pal = readSkinPalettes(sid);
    if (!pal) continue;
    for (const [modeName, pair] of Object.entries(pal)) {
      if (!pair) continue;
      const ratio = contrastRatio(pair.accent, pair.surface);
      if (ratio !== null && ratio < 3.0) {
        errors.push(
          `compatibleSkinIds includes "${sid}" whose ${modeName} accent (${pair.accent}) on surface (${pair.surface}) has contrast ${ratio.toFixed(2)}:1 (< 3.0:1), illegible with text-[var(--tpl-accent)]. Remove "${sid}" or avoid using --tpl-accent directly as text color.`
        );
      }
    }
  }
}

// Standalone Export Compile Verification Gate
if (!skipCompile && errors.length === 0 && fs.existsSync(sourceFile)) {
  const srcText = fs.readFileSync(sourceFile, "utf8");
  const objStart = srcText.indexOf("{");
  const objEnd = srcText.lastIndexOf("}");
  if (objStart === -1 || objEnd === -1) {
    errors.push("Could not parse filesSource object from source.ts");
  } else {
    let exportedFiles;
    try {
      exportedFiles = JSON.parse(srcText.slice(objStart, objEnd + 1));
    } catch (err) {
      errors.push(`source.ts is not cleanly JSON-parseable (re-run bundle-template.mjs): ${err.message}`);
    }

    if (exportedFiles) {
      const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), `uifino-tpl-build-${slug}-`));
      try {
        for (const [relPath, content] of Object.entries(exportedFiles)) {
          const dest = path.join(tempRoot, relPath);
          fs.mkdirSync(path.dirname(dest), { recursive: true });
          fs.writeFileSync(dest, content, "utf8");
        }

        if (!exportedFiles["tsconfig.json"]) {
          fs.writeFileSync(
            path.join(tempRoot, "tsconfig.json"),
            JSON.stringify(
              {
                compilerOptions: {
                  target: "ES2022",
                  lib: ["dom", "dom.iterable", "esnext"],
                  strict: true,
                  noEmit: true,
                  esModuleInterop: true,
                  module: "esnext",
                  moduleResolution: "bundler",
                  jsx: "react-jsx",
                  skipLibCheck: true
                },
                include: ["**/*.ts", "**/*.tsx"]
              },
              null,
              2
            ),
            "utf8"
          );
        }

        // Link workspace node_modules via junction (Windows) or symlink (POSIX) for zero-latency offline tsc check
        const repoNodeModules = path.resolve("node_modules");
        const tempNodeModules = path.join(tempRoot, "node_modules");
        fs.symlinkSync(repoNodeModules, tempNodeModules, process.platform === "win32" ? "junction" : "dir");

        const tscBin = path.resolve("node_modules", "typescript", "bin", "tsc");
        const res = spawnSync(process.execPath, [tscBin, "--noEmit", "-p", path.join(tempRoot, "tsconfig.json")], {
          cwd: tempRoot,
          encoding: "utf8"
        });

        if (res.status !== 0) {
          errors.push(
            `Standalone exported project failed strict TypeScript check (tsc --noEmit):\n${(res.stdout || res.stderr || "").trim()}`
          );
        } else {
          console.log(`[COMPILE-OK] Standalone unpacked "${slug}" (${Object.keys(exportedFiles).length} files) passed strict tsc --noEmit!`);
        }
      } finally {
        try {
          const tempNm = path.join(tempRoot, "node_modules");
          if (fs.existsSync(tempNm)) fs.rmSync(tempNm, { recursive: true, force: true });
          fs.rmSync(tempRoot, { recursive: true, force: true });
        } catch {
          // Ignore temp cleanup errors
        }
      }
    }
  }
}

for (const w of warnings) console.warn(`[WARN] template/${slug}: ${w}`);

if (errors.length > 0) {
  for (const e of errors) console.error(`[FAIL] template/${slug}: ${e}`);
  process.exit(1);
}

console.log(`[PASS] template/${slug} passed v2.0 multi-file, anti-slop, unified-token, cover & standalone-compile gates!`);
