#!/usr/bin/env node
/**
 * UIFino 05-视频模板 Progress Updater (v3.0 Cinema Studio Dual-Table Ledger)
 * Updates docs/资产扩充/05-视频模板/_总览.md cleanly across both tables:
 *   1) Primitives table (8 motion & camera primitives)
 *   2) Masterpiece Films table (flagship cinema films)
 * Intentionally NEVER touches docs/资产扩充/README.md to prevent parallel track conflicts.
 *
 * Usage:
 *   node .agents/skills/uifino-video-crafter/scripts/update-progress.mjs --id aperture-cinema-launch --status 进行中
 *   node .agents/skills/uifino-video-crafter/scripts/update-progress.mjs --id aperture-cinema-launch --status 已完成
 *   node .agents/skills/uifino-video-crafter/scripts/update-progress.mjs --reconcile
 */

import fs from "node:fs";
import path from "node:path";

const VALID_STATUSES = new Set(["已完成", "进行中", "待生产"]);

function parseArgs(argv) {
  const out = { reconcile: false };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--reconcile") out.reconcile = true;
    else if (a === "--id") out.id = argv[++i];
    else if (a === "--status") out.status = argv[++i];
  }
  return out;
}

function isVideoCrafted(slug) {
  const dir = path.resolve("src", "registry", "videos", slug);
  const pubDir = path.resolve("public", "videos", slug);
  return (
    fs.existsSync(path.join(dir, "meta.ts")) &&
    fs.existsSync(path.join(dir, "composition.tsx")) &&
    fs.existsSync(path.join(dir, "source.ts")) &&
    fs.existsSync(path.join(dir, "project", "DESIGN.md")) &&
    fs.existsSync(path.join(pubDir, "cover-dark.jpg")) &&
    fs.existsSync(path.join(pubDir, "cover-light.jpg")) &&
    fs.existsSync(path.join(pubDir, "cover-en-dark.jpg")) &&
    fs.existsSync(path.join(pubDir, "cover-en-light.jpg"))
  );
}

const args = parseArgs(process.argv);
if (!args.reconcile && (!args.id || !VALID_STATUSES.has(args.status))) {
  console.error(
    "Usage: node update-progress.mjs --id <slug> --status <已完成|进行中|待生产> | --reconcile"
  );
  process.exit(1);
}

const ledgerPath = path.resolve("docs", "资产扩充", "05-视频模板", "_总览.md");
if (!fs.existsSync(ledgerPath)) {
  console.error(`[FAIL] Missing ledger file ${ledgerPath}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const lines = fs.readFileSync(ledgerPath, "utf8").split(/\r?\n/);

let section = "none";
let matched = false;
let primDone = 0;
let primTotal = 0;
let filmDone = 0;
let filmTotal = 0;

const updatedRows = lines.map((line) => {
  if (line.startsWith("## 一、")) {
    section = "primitives";
    return line;
  }
  if (line.startsWith("## 二、")) {
    section = "films";
    return line;
  }

  if (!line.startsWith("| `")) return line;
  const cols = line
    .split("|")
    .slice(1, -1)
    .map((c) => c.trim());
  const idMatch = cols[0]?.match(/^`([a-z0-9-]+)`$/);
  if (!idMatch) return line;
  const id = idMatch[1];

  // Both tables have 7 columns: | 标识 | 分类/风格 | 名称 | 时长 | 核心说明 | 状态 | 更新日期 |
  const stIdx = 5;
  const dtIdx = 6;

  if (args.reconcile) {
    if (isVideoCrafted(id) && cols[stIdx] !== "已完成") {
      cols[stIdx] = "已完成";
      cols[dtIdx] = today;
    }
  } else if (id === args.id) {
    matched = true;
    if (args.status === "已完成" && !isVideoCrafted(id)) {
      console.error(
        `[FAIL] Cannot mark "${id}" as 已完成: composition.tsx / source.ts / project/DESIGN.md / 4 real covers missing!`
      );
      process.exit(1);
    }
    cols[stIdx] = args.status;
    cols[dtIdx] = args.status === "已完成" || args.status === "进行中" ? today : "-";
  }

  if (section === "primitives") {
    primTotal += 1;
    if (cols[stIdx] === "已完成") primDone += 1;
  } else if (section === "films") {
    filmTotal += 1;
    if (cols[stIdx] === "已完成") filmDone += 1;
  }

  return `| ${cols.join(" | ")} |`;
});

if (!args.reconcile && !matched) {
  console.error(`[FAIL] Video asset "${args.id}" not found in ${ledgerPath}`);
  process.exit(1);
}

const finalLines = updatedRows.map((line) => {
  if (line.includes("**动作与运镜原语（Primitives）**：")) {
    return `  - **动作与运镜原语（Primitives）**：已完成 \`${primDone}\` / \`${primTotal}\`${primDone === primTotal ? "（首批王牌原语已全部落盘）" : "（首批 8 大王牌原语精雕中）"}`;
  }
  if (line.includes("**电影级标杆分镜大片（Masterpiece Films）**：")) {
    return `  - **电影级标杆分镜大片（Masterpiece Films）**：已完成 \`${filmDone}\` / \`${filmTotal}\`${filmDone === filmTotal ? "（首条镇馆大片已通过门禁验收）" : "（首条镇馆大片精雕中，待用户亲眼验收质感后再规划下一批）"}`;
  }
  if (line.startsWith("- **最近更新**：")) {
    return `- **最近更新**：${today}`;
  }
  return line;
});

fs.writeFileSync(ledgerPath, `${finalLines.join("\n").replace(/\n+$/, "")}\n`, "utf8");
console.log(
  `[progress] Updated 05-视频模板/_总览.md: Primitives ${primDone}/${primTotal} | Masterpiece Films ${filmDone}/${filmTotal}`
);
