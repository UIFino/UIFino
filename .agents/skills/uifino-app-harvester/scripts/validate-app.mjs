#!/usr/bin/env node
// Usage: node validate-app.mjs <entry-id> [<entry-id> ...]   e.g. things-3-app
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createJiti } from "jiti";

const SKILL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = path.resolve(SKILL, "../../..");
const jiti = createJiti(`${ROOT}/`);
const SCREEN_TYPES = Object.keys(JSON.parse(readFileSync(path.join(SKILL, "screen-types.json"), "utf8")));
const { CATALOG_DOMAIN_CATEGORIES: DOMAINS } = await jiti.import(path.join(ROOT, "src", "core", "design-md", "types.ts"));
const PALETTE_KEYS = ["canvas", "surface", "elevated", "border", "ink", "muted", "accent", "accentFg"];

function luminance(hex) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex ?? "");
  if (!m) return null;
  const ch = (i) => {
    const v = parseInt(m[1].slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * ch(0) + 0.7152 * ch(2) + 0.0722 * ch(4);
}

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  if (la === null || lb === null) return 0;
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function checkPalette(mode, p, errors) {
  if (!p) return errors.push(`${mode} palette missing`);
  for (const k of PALETTE_KEYS) if (luminance(p[k]) === null) errors.push(`${mode}.${k} must be #RRGGBB (got ${p[k]})`);
  const canvas = luminance(p.canvas) ?? 0;
  if (mode === "light" && canvas <= 0.45) errors.push(`light.canvas ${p.canvas} is too dark`);
  if (mode === "dark" && canvas >= 0.25) errors.push(`dark.canvas ${p.canvas} is too light`);
  const pairs = [
    ["ink", "canvas", 4.5],
    ["ink", "surface", 4.2],
    ["muted", "canvas", 3.0],
    ["accentFg", "accent", 3.0]
  ];
  for (const [a, b, min] of pairs) {
    const r = contrast(p[a], p[b]);
    if (r < min) errors.push(`${mode}: ${a} ${p[a]} vs ${b} ${p[b]} is ${r.toFixed(2)}:1, need ${min}`);
  }
}

function checkShortList(name, list, errors, min = 3, maxLen = 6) {
  if (!Array.isArray(list) || list.length < min) return errors.push(`${name} needs at least ${min} items`);
  for (const s of list) if ([...s].length < 2 || [...s].length > maxLen) errors.push(`${name} item "${s}" must be 2-${maxLen} chars`);
}

async function validate(entryId) {
  const errors = [];
  const dir = path.join(ROOT, "src", "registry", "catalog", "apps", entryId);
  const indexFile = path.join(dir, "index.ts");
  if (!existsSync(indexFile)) return [`missing ${path.relative(ROOT, indexFile)}`];
  const mod = await jiti.import(indexFile);
  const spec = Object.values(mod).find((v) => v && typeof v === "object" && v.kind);
  if (!spec) return ["index.ts exports no CatalogBrandSpec"];

  if (spec.id !== entryId) errors.push(`id "${spec.id}" must equal directory "${entryId}"`);
  if (spec.kind !== "app") errors.push(`kind must be "app"`);
  if (!DOMAINS.includes(spec.category)) errors.push(`category "${spec.category}" must be one of: ${DOMAINS.join(", ")}`);
  if (!["light", "dark"].includes(spec.defaultTheme)) errors.push("defaultTheme must be light or dark");
  if (spec.logoUrl !== `/catalog/apps/${entryId}/icon.png`) errors.push(`logoUrl must be /catalog/apps/${entryId}/icon.png`);
  checkPalette("light", spec.light, errors);
  checkPalette("dark", spec.dark, errors);
  checkShortList("shortTagsZh", spec.shortTagsZh, errors);
  checkShortList("goodForZh", spec.goodForZh, errors);
  checkShortList("notForZh", spec.notForZh, errors);
  for (const key of ["rules", "rulesZh", "antiAiRulesEn", "antiAiRulesZh"]) {
    if (!Array.isArray(spec[key]) || spec[key].length < 4) errors.push(`${key} needs at least 4 rules`);
  }
  if (!spec.summaryZh || !spec.summaryEn) errors.push("summaryZh and summaryEn are required");
  if (!/^[A-Za-z0-9 ]+( \+ [A-Za-z0-9 ]+){1,2}$/.test(spec.openFontAlt ?? "")) {
    errors.push(`openFontAlt must join 2-3 open fonts with " + " (got ${spec.openFontAlt})`);
  }

  const cap = spec.appCapture;
  if (!cap) {
    errors.push("appCapture missing");
    return errors;
  }
  if (cap.screens.length < 5) errors.push("appCapture needs at least 5 screens");
  if (!cap.screens.some((s) => s.id === cap.coverScreenId)) errors.push("coverScreenId is not one of the screens");
  for (const s of cap.screens) {
    if (!SCREEN_TYPES.includes(s.type)) errors.push(`screen ${s.id}: unknown type ${s.type}`);
    if (!existsSync(path.join(ROOT, "public", s.img))) errors.push(`screen ${s.id}: missing file public${s.img}`);
  }
  if (!(cap.ptWidth >= 320 && cap.ptWidth <= 480)) errors.push(`ptWidth ${cap.ptWidth} out of range`);
  const seen = [...new Set(cap.screens.map((s) => s.theme))].sort();
  const claimed = [...(cap.measuredThemes ?? [])].sort();
  if (seen.join() !== claimed.join()) errors.push(`measuredThemes ${claimed.join("+")} must equal the screen themes ${seen.join("+")}`);
  if (cap.measuredColors.length < 5) errors.push("measuredColors needs at least 5 rows");
  if (cap.measuredTypography.length < 3) errors.push("measuredTypography needs at least 3 rows");
  if (cap.measuredGeometry.length < 2) errors.push("measuredGeometry needs at least 2 rows");
  for (const t of cap.measuredTypography) {
    if (!/pt$/.test(t.size)) errors.push(`typography ${t.level}: size must be in pt (got ${t.size})`);
    if (/\//.test(t.freeAlternative)) errors.push(`typography ${t.level}: freeAlternative must be one font`);
  }
  if (!existsSync(path.join(ROOT, "public", "catalog", "apps", entryId, "icon.png"))) errors.push("icon.png missing");
  return errors;
}

const ids = process.argv.slice(2);
if (ids.length === 0) {
  console.error("usage: validate-app.mjs <entry-id> [...]");
  process.exit(2);
}
let failed = false;
for (const id of ids) {
  const errors = await validate(id);
  if (errors.length) {
    failed = true;
    console.log(`${id}: FAIL\n  - ${errors.join("\n  - ")}`);
  } else {
    console.log(`${id}: ok`);
  }
}
process.exit(failed ? 1 : 0);
