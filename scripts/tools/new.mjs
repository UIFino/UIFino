#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import ts from "typescript";
import { ENGINES_DIR, GENERATORS_DIR, ROOT, errorMessage, isKebabId, isToolId, loadToolsRegistry } from "./lib.mjs";

const USAGE = "用法：node scripts/tools/new.mjs <tool-id> --engine <engine-id> --category <分类> [--zh 名字] [--en Name]";

function camelCase(id) {
  return id.replace(/-([a-z0-9])/g, (_, char) => char.toUpperCase());
}

function toolSource(id, { engine, category, zh, en }) {
  const name = `{ zh: ${JSON.stringify(zh)}, en: ${JSON.stringify(en)} }`;
  return `import type { GeneratorToolSpec } from "../../types";

export const tool: GeneratorToolSpec = {
  kind: "generator",
  id: "${id}",
  engine: "${engine}",
  category: "${category}",
  name: ${name},
  summary: ${name},
  seoTitle: ${name},
  keywords: [],
  previewAspect: "4/3",
  presets: [{ id: "default", name: { zh: "默认", en: "Default" }, values: {} }]
};
`;
}

function engineSource(id, name) {
  return `import type { ToolEngine } from "../types";

export const ${name}: ToolEngine = {
  id: "${id}",
  params: [],
  render: () => ({ stage: [["background-color", "#1d1d20"]], tone: "dark" })
};
`;
}

function availableBinding(imports, preferred) {
  const used = new Set(["arguments", "eval"]);
  for (const { importClause } of imports) {
    if (!importClause) continue;
    if (importClause.name) used.add(importClause.name.text);
    const bindings = importClause.namedBindings;
    if (bindings && ts.isNamespaceImport(bindings)) used.add(bindings.name.text);
    else for (const binding of bindings?.elements ?? []) used.add(binding.name.text);
  }
  const scanner = ts.createScanner(ts.ScriptTarget.Latest, true, ts.LanguageVariant.Standard, preferred);
  if (scanner.scan() === ts.SyntaxKind.Identifier && !used.has(preferred)) return preferred;
  const base = `tool${preferred[0].toUpperCase()}${preferred.slice(1)}`;
  let name = base;
  for (let suffix = 2; used.has(name); suffix += 1) name = `${base}${suffix}`;
  return name;
}

function planRegistration(dir, registryName, id, exported, preferred, formatEntry) {
  const rel = `${dir}/index.ts`;
  const file = path.join(ROOT, rel);
  const text = fs.readFileSync(file, "utf8");
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest);
  const imports = source.statements.filter(ts.isImportDeclaration);
  const lastImport = imports.at(-1);
  const registry = source.statements.filter(ts.isVariableStatement)
    .flatMap((statement) => [...statement.declarationList.declarations])
    .find((declaration) => ts.isIdentifier(declaration.name) && declaration.name.text === registryName);
  const initializer = registry?.initializer;
  const entries = initializer && (ts.isArrayLiteralExpression(initializer) ? initializer.elements
    : ts.isObjectLiteralExpression(initializer) ? initializer.properties : undefined);
  if (source.parseDiagnostics.length || !lastImport || !entries) {
    throw new Error(`${rel}: 无法定位 ${registryName}，未修改注册表`);
  }
  if (imports.some(({ moduleSpecifier }) => ts.isStringLiteral(moduleSpecifier) && moduleSpecifier.text === `./${id}`)) {
    throw new Error(`${rel}: 已导入 ./${id}`);
  }

  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const binding = availableBinding(imports, preferred);
  const specifier = exported === binding ? exported : `${exported} as ${binding}`;
  const entry = formatEntry(binding) + (entries.hasTrailingComma ? "," : "");
  const lastEntry = entries.at(-1);
  const close = initializer.getEnd() - 1;
  const closeLine = text.lastIndexOf("\n", close - 1) + 1;
  const multiline = closeLine > initializer.getStart(source) && !text.slice(closeLine, close).trim();
  const importEnd = lastImport.getEnd();
  const afterImport = text.indexOf("\n", importEnd);
  const edits = [
    [multiline ? closeLine : close, multiline ? `  ${entry}${eol}` : `${lastEntry ? " " : ""}${entry}`],
    [afterImport < 0 ? importEnd : afterImport + 1,
      afterImport < 0 ? `${eol}import { ${specifier} } from "./${id}";${eol}`
        : `import { ${specifier} } from "./${id}";${eol}`]
  ];
  if (lastEntry && !entries.hasTrailingComma) edits.push([lastEntry.getEnd(), ","]);
  const updated = edits.sort(([a], [b]) => b - a).reduce(
    (body, [offset, insert]) => body.slice(0, offset) + insert + body.slice(offset), text
  );
  return { file, text, updated };
}

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { engine: { type: "string" }, category: { type: "string" }, zh: { type: "string" }, en: { type: "string" } }
  });
  const [id] = positionals;
  const { engine, category } = values;
  if (positionals.length !== 1 || !isToolId(id) || !isKebabId(engine) || !category) throw new Error(USAGE);

  const toolDir = path.join(ROOT, GENERATORS_DIR, id);
  if (fs.existsSync(toolDir)) throw new Error(`${GENERATORS_DIR}/${id}: 工具目录已存在`);
  const { GENERATOR_TOOLS, TOOL_ENGINES, TOOL_STUDIO_IDS, TOOL_CATEGORIES } = await loadToolsRegistry();
  if (!TOOL_CATEGORIES.some((entry) => entry.id === category)) {
    throw new Error(`src/registry/tools/categories.ts: 未知分类 ${JSON.stringify(category)}`);
  }
  if (TOOL_STUDIO_IDS.includes(id) || GENERATOR_TOOLS.some((tool) => tool.id === id)) {
    throw new Error(`${GENERATORS_DIR}/index.ts: 工具 ID ${id} 已被使用`);
  }
  const zh = (values.zh ?? id).trim();
  const en = (values.en ?? id.replace(/(^|-)([a-z0-9])/g, (_, prefix, char) => `${prefix ? " " : ""}${char.toUpperCase()}`)).trim();
  if (!zh || !en) throw new Error("工具的中英文名不能留空。");

  const engineRel = `${ENGINES_DIR}/${engine}.ts`;
  const engineFile = path.join(ROOT, engineRel);
  const createEngine = !fs.existsSync(engineFile);
  const engineName = `${camelCase(engine)}Engine`;
  const registrations = [planRegistration(GENERATORS_DIR, "GENERATOR_TOOLS", id, "tool", camelCase(id), (name) => name)];
  if (createEngine) {
    if (!/^[a-z]/.test(engineName)) throw new Error("新引擎 ID 须以字母开头，以生成合法的 TypeScript 导出名。");
    if (Object.hasOwn(TOOL_ENGINES, engine)) throw new Error(`${engineRel}: 引擎已登记，但文件不存在`);
    registrations.push(planRegistration(ENGINES_DIR, "TOOL_ENGINES", engine, engineName, engineName, (name) => `[${name}.id]: ${name}`));
  } else if (!Object.hasOwn(TOOL_ENGINES, engine)) {
    throw new Error(`${engineRel}: 文件已存在，但未登记到 TOOL_ENGINES；请先登记引擎`);
  }
  for (const { file, text } of registrations) {
    if (fs.readFileSync(file, "utf8") !== text) throw new Error(`${path.relative(ROOT, file)}: 注册表已改变，请重试`);
  }

  fs.mkdirSync(toolDir);
  fs.writeFileSync(path.join(toolDir, "index.ts"), toolSource(id, { engine, category, zh, en }), { flag: "wx" });
  if (createEngine) fs.writeFileSync(engineFile, engineSource(engine, engineName), { flag: "wx" });
  for (const { file, updated } of registrations) fs.writeFileSync(file, updated);

  console.log(`已创建 ${GENERATORS_DIR}/${id}/index.ts${createEngine ? ` 和 ${engineRel}` : ""}。`);
  console.log("下一步：完善名称、SEO 文案、引擎参数和预设。");
  console.log(`检查并预览：node scripts/tools/check.mjs；node scripts/tools/sheet.mjs ${id}`);
}

try {
  await main();
} catch (error) {
  console.error(errorMessage(error));
  process.exitCode = 1;
}
