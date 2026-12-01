#!/usr/bin/env node
/**
 * UIFino 05-视频模板 Progress Updater (Category + Track Rollup Only)
 * Note: Intentionally does NOT touch docs/资产扩充/README.md to prevent parallel track conflicts.
 *
 * Usage:
 *   node .agents/skills/uifino-video-crafter/scripts/update-progress.mjs --id kestrel-launch-film --status 进行中
 *   node .agents/skills/uifino-video-crafter/scripts/update-progress.mjs --id kestrel-launch-film --status 已完成
 *   node .agents/skills/uifino-video-crafter/scripts/update-progress.mjs --reconcile
 */

import fs from "node:fs";
import path from "node:path";

const VALID_STATUSES = new Set(["已完成", "进行中", "待生产"]);
const CATEGORIES = [
  {
    file: "新品发布.md",
    title: "**新品发布**（`launch` · 15～30 秒产品大片）",
    flagship: "`kestrel-launch-film`"
  },
  {
    file: "更新日志.md",
    title: "**更新日志**（`changelog` · 10～15 秒发版快报）",
    flagship: "`meridian-v3-changelog`"
  },
  {
    file: "终端实战.md",
    title: "**终端实战**（`cli` · 12～20 秒命令与代码高亮）",
    flagship: "`anvil-cli-workflow`"
  },
  {
    file: "交互特写.md",
    title: "**交互特写**（`spotlight` · 10～18 秒光标点击推镜）",
    flagship: "`atelier-command-spotlight`"
  },
  {
    file: "节奏字效.md",
    title: "**节奏字效**（`typography` · 8～15 秒卡点宣言）",
    flagship: "`monolith-kinetic-manifesto`"
  },
  {
    file: "数据战报.md",
    title: "**数据战报**（`metrics` · 10～15 秒里程碑趋势）",
    flagship: "`solstice-annual-metrics`"
  }
];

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

const trackDir = path.resolve("docs", "资产扩充", "05-视频模板");
const today = new Date().toISOString().slice(0, 10);

let matched = false;
const rollups = [];

for (const cat of CATEGORIES) {
  const fp = path.join(trackDir, cat.file);
  const lines = fs.readFileSync(fp, "utf8").split(/\r?\n/);
  let touched = false;

  const updated = lines.map((line) => {
    if (!line.startsWith("| `")) return line;
    const cols = line
      .split("|")
      .slice(1, -1)
      .map((c) => c.trim());
    const idMatch = cols[0]?.match(/^`([a-z0-9-]+)`$/);
    if (!idMatch) return line;
    const id = idMatch[1];

    // Table columns: | 标识 | 品类 | 视频名称 | 默认皮肤 | 时长 | 状态 | 更新日期 | 分镜脚本... |
    const stIdx = 5;
    const dtIdx = 6;

    if (args.reconcile) {
      if (isVideoCrafted(id) && cols[stIdx] !== "已完成") {
        cols[stIdx] = "已完成";
        cols[dtIdx] = today;
        touched = true;
      }
    } else if (id === args.id) {
      matched = true;
      touched = true;
      if (args.status === "已完成" && !isVideoCrafted(id)) {
        console.error(
          `[FAIL] Cannot mark "${id}" as 已完成: composition.tsx / source.ts / project/DESIGN.md / 4 real covers missing!`
        );
        process.exit(1);
      }
      cols[stIdx] = args.status;
      cols[dtIdx] = args.status === "已完成" || args.status === "进行中" ? today : "-";
    }

    return `| ${cols.join(" | ")} |`;
  });

  let total = 0;
  let done = 0;
  let wip = 0;
  let todo = 0;

  for (const l of updated) {
    if (!l.startsWith("| `")) continue;
    const cols = l
      .split("|")
      .slice(1, -1)
      .map((c) => c.trim());
    if (!/^`[a-z0-9-]+`$/.test(cols[0] || "")) continue;
    total += 1;
    const st = cols[5];
    if (st === "已完成") done += 1;
    else if (st === "进行中") wip += 1;
    else todo += 1;
  }

  const content = updated
    .map((l) => {
      if (l.startsWith("- **分类进度**：")) {
        return `- **分类进度**：已完成 \`${done}\` / \`${total}\` ｜ 进行中 \`${wip}\` ｜ 待生产 \`${todo}\``;
      }
      if (touched && l.startsWith("- **最近更新**：")) {
        return `- **最近更新**：${today}`;
      }
      return l;
    })
    .join("\n");

  fs.writeFileSync(fp, content.endsWith("\n") ? content : `${content}\n`, "utf8");
  rollups.push({ ...cat, total, done, wip, todo });
}

if (!args.reconcile && !matched) {
  console.error(`[FAIL] Video "${args.id}" not found in docs/资产扩充/05-视频模板/`);
  process.exit(1);
}

const g = rollups.reduce(
  (a, c) => ({
    total: a.total + c.total,
    done: a.done + c.done,
    wip: a.wip + c.wip,
    todo: a.todo + c.todo
  }),
  { total: 0, done: 0, wip: 0, todo: 0 }
);

const rows = rollups
  .map(
    (c) =>
      `| ${c.title} | [${c.file}](./${c.file}) | ${c.done} | ${c.wip} | ${c.todo} | ${c.total} | ${c.flagship} |`
  )
  .join("\n");

fs.writeFileSync(
  path.join(trackDir, "_总览.md"),
  `# 05 代码视频扩充总览

- **当前总进度**：已完成 \`${g.done}\` / \`${g.total}\` ｜ 进行中 \`${g.wip}\` ｜ 待生产 \`${g.todo}\`
- **最近更新**：${today}
- **上级大盘**：[全站资产批量扩充总览](../README.md)
- **模块设计**：[代码视频工坊](../../模块设计/代码视频工坊.md)
- **配套执行 Skill**：[uifino-video-crafter](../../../.agents/skills/uifino-video-crafter/SKILL.md)

## 分品类进度索引（一品类一文档）

| 视频品类 | 追踪文档 | 已完成 | 进行中 | 待生产 | 合计 | 首期黄金样板 |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
${rows}
`,
  "utf8"
);

console.log(
  `[progress] Rolled up 05-视频模板: 已完成 ${g.done}/${g.total} | 进行中 ${g.wip} | 待生产 ${g.todo}`
);
