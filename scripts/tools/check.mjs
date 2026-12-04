#!/usr/bin/env node
import { ENGINES_DIR, GENERATORS_DIR, errorMessage, isKebabId, isToolId, loadToolsRegistry } from "./lib.mjs";

const LANGS = ["zh", "en"];
const PLACEHOLDER = /^(?:todo|tbd|placeholder|待补充|待命名|占位)$/i;
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

function paramIssue(def, value) {
  switch (def.kind) {
    case "number":
      if (!Number.isFinite(value)) return "必须是有限数字";
      if (!(value >= def.min && value <= def.max)) return `必须在 ${def.min}–${def.max} 范围内`;
      return;
    case "color":
      if (typeof value !== "string" || !HEX_COLOR.test(value)) return "必须是六位十六进制颜色（如 #1d1d20）";
      return;
    case "select":
      if (typeof value !== "string" || !Array.isArray(def.options) || !def.options.some((option) => option?.value === value)) {
        return "必须是已定义的选项";
      }
      return;
    case "toggle":
      if (typeof value !== "boolean") return "必须是布尔值";
      return;
    case "seed":
      if (!Number.isInteger(value)) return "必须是整数种子";
      return;
    default:
      return `未知参数类型 ${JSON.stringify(def.kind)}`;
  }
}

function localizedText(field, label, reportError) {
  const result = {};
  for (const lang of LANGS) {
    const value = typeof field?.[lang] === "string" ? field[lang].trim() : "";
    if (!value) reportError(`${label}.${lang} 不能为空`);
    else if (PLACEHOLDER.test(value)) reportError(`${label}.${lang} 仍是占位文案`);
    result[lang] = value;
  }
  return result;
}

function checkEngine(engine, reportError) {
  const defs = new Map();
  if (!Array.isArray(engine?.params)) {
    reportError("params 必须是参数定义数组");
    return defs;
  }
  for (const def of engine.params) {
    if (typeof def?.id !== "string" || !def.id.trim()) {
      reportError("参数 ID 不能为空");
      continue;
    }
    if (defs.has(def.id)) reportError(`重复的参数 ID ${JSON.stringify(def.id)}`);
    defs.set(def.id, def);
    const param = `参数 ${JSON.stringify(def.id)}`;
    const issue = paramIssue(def, def.default);
    if (issue) reportError(`${param} 的 default ${issue}`);
    if (def.kind === "number") {
      const validStep = Number.isFinite(def.step) && def.step > 0;
      const validRange = Number.isFinite(def.min) && Number.isFinite(def.max) && def.max >= def.min;
      if (!validStep) reportError(`${param} 的 step 必须是大于 0 的有限数字`);
      if (!validRange) reportError(`${param} 的 min 和 max 必须是有限数字，且 max >= min`);
      if (validStep && validRange && !issue) {
        const steps = (def.default - def.min) / def.step;
        if (!(Math.abs(steps - Math.round(steps)) <= 1e-6)) reportError(`${param} 的 default 必须落在步长网格上`);
      }
    } else if (def.kind === "seed" && !issue && def.default < 0) {
      reportError(`${param} 的 default 必须是非负整数`);
    }
  }
  return defs;
}

function checkPreset(preset, engine, defs, resolveParams, seenStages, reportError) {
  if (!preset.values || typeof preset.values !== "object" || Array.isArray(preset.values)) {
    reportError("values 必须是键值对象");
    return;
  }
  if (!engine) return;
  for (const [key, value] of Object.entries(preset.values)) {
    const def = defs.get(key);
    if (!def) reportError(`values.${key} 不是引擎参数`);
    else {
      const issue = paramIssue(def, value);
      if (issue) reportError(`values.${key} ${issue}`);
    }
  }
  try {
    const { stage } = engine.render(resolveParams(engine.params, preset.values));
    if (!Array.isArray(stage) || stage.length === 0) {
      reportError("渲染结果的 stage 不能为空");
      return;
    }
    const serialized = JSON.stringify(stage);
    if (seenStages.has(serialized)) reportError(`stage 与预设 ${JSON.stringify(seenStages.get(serialized))} 完全相同`);
    else seenStages.set(serialized, preset.id);
  } catch (error) {
    reportError(`渲染失败：${errorMessage(error)}`);
  }
}

async function main() {
  const { GENERATOR_TOOLS, TOOL_ENGINES, TOOL_STUDIO_IDS, TOOL_CATEGORIES, resolveParams } = await loadToolsRegistry();
  const categories = new Set(TOOL_CATEGORIES.map(({ id }) => id));
  const toolIds = new Set(TOOL_STUDIO_IDS);
  const engineDefs = new Map();
  let errors = 0;
  let presetCount = 0;

  function report(file, message, level = "error") {
    if (level === "error") errors += 1;
    console.error(`${file}: ${level}: ${errorMessage(message)}`);
  }

  for (const [id, engine] of Object.entries(TOOL_ENGINES)) {
    const file = `${ENGINES_DIR}/${id}.ts`;
    engineDefs.set(id, checkEngine(engine, (issue) => report(file, issue)));
  }

  for (const tool of GENERATOR_TOOLS) {
    const validId = isToolId(tool.id);
    const file = validId ? `${GENERATORS_DIR}/${tool.id}/index.ts` : `${GENERATORS_DIR}/index.ts`;
    const fail = (issue) => report(file, issue);
    if (!validId) fail(`工具 ID ${JSON.stringify(tool.id)} 必须以小写字母开头，且使用小写短横线格式`);
    if (toolIds.has(tool.id)) fail(`工具 ID ${JSON.stringify(tool.id)} 重复或与工作室冲突`);
    toolIds.add(tool.id);
    if (!categories.has(tool.category)) fail(`分类 ${JSON.stringify(tool.category)} 不存在`);
    const engine = Object.hasOwn(TOOL_ENGINES, tool.engine) ? TOOL_ENGINES[tool.engine] : undefined;
    if (!engine) fail(`引擎 ${JSON.stringify(tool.engine)} 未登记`);

    const name = localizedText(tool.name, "name", fail);
    for (const field of ["summary", "seoTitle"]) {
      const text = localizedText(tool[field], field, fail);
      const placeholders = LANGS.filter((lang) => text[lang] && text[lang] === name[lang]);
      if (placeholders.length) report(file, `${field}（${placeholders.join("、")}）与工具名相同，仍是占位文案`, "warning");
    }
    if (!Array.isArray(tool.presets) || !tool.presets.length) {
      fail("至少需要一个预设");
      continue;
    }
    const presetIds = new Set();
    const seenStages = new Map();
    for (const preset of tool.presets) {
      presetCount += 1;
      const failPreset = (issue) => fail(`预设 ${JSON.stringify(preset.id)}：${issue}`);
      if (!isKebabId(preset.id)) failPreset("ID 必须是小写短横线格式");
      if (presetIds.has(preset.id)) failPreset("ID 重复");
      presetIds.add(preset.id);
      const presetName = localizedText(preset.name, "name", failPreset);
      if ([...presetName.zh].length > 8) failPreset("中文名不能超过 8 个字");
      checkPreset(preset, engine, engineDefs.get(tool.engine), resolveParams, seenStages, failPreset);
    }
  }

  if (errors) process.exitCode = 1;
  else console.log(`${GENERATOR_TOOLS.length} 个工具、${presetCount} 个预设，全部通过`);
}

try {
  await main();
} catch (error) {
  console.error(errorMessage(error));
  process.exitCode = 1;
}
