import { existsSync, statSync } from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const GENERATORS_DIR = "src/registry/tools/generators";
export const ENGINES_DIR = "src/core/tools/engines";

const SRC = path.join(ROOT, "src");
const CANDIDATE_SUFFIXES = [".ts", ".mts", ".js", "/index.ts"];

function existingFile(base) {
  if (existsSync(base) && statSync(base).isFile()) return base;
  for (const suffix of CANDIDATE_SUFFIXES) {
    if (existsSync(base + suffix)) return base + suffix;
  }
  return undefined;
}

/**
 * Lets Node's built-in TypeScript support load `src/` directly: maps the `@/` alias to `src/` and
 * fills in the extensionless imports the app code uses. No loader package needed.
 */
registerHooks({
  resolve(specifier, context, nextResolve) {
    let base;
    if (specifier.startsWith("@/")) {
      base = path.join(SRC, specifier.slice(2));
    } else if (/^\.\.?\//.test(specifier) && context.parentURL?.startsWith("file:")) {
      const parent = fileURLToPath(context.parentURL);
      if (parent.startsWith(SRC)) base = path.resolve(path.dirname(parent), specifier);
    }
    const file = base && existingFile(base);
    return nextResolve(file ? pathToFileURL(file).href : specifier, context);
  }
});

export function errorMessage(error) {
  return (error instanceof Error ? error.message : String(error)).replace(/\s*\r?\n\s*/g, " ");
}

async function loadSource(file) {
  try {
    return await import(pathToFileURL(path.join(ROOT, file)).href);
  } catch (error) {
    throw new Error(`${file}: ${errorMessage(error)}`);
  }
}

export async function loadToolsRegistry() {
  const { GENERATOR_TOOLS } = await loadSource(`${GENERATORS_DIR}/index.ts`);
  const { TOOL_ENGINES } = await loadSource(`${ENGINES_DIR}/index.ts`);
  const { TOOL_STUDIO_IDS } = await loadSource("src/registry/tools/studios.ts");
  const { TOOL_CATEGORIES } = await loadSource("src/registry/tools/categories.ts");
  const { resolveParams } = await loadSource("src/core/tools/params.ts");
  return { GENERATOR_TOOLS, TOOL_ENGINES, TOOL_STUDIO_IDS, TOOL_CATEGORIES, resolveParams };
}

const HTML_ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ENTITIES[char]);
}

export function isKebabId(value) {
  return typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function isToolId(value) {
  return typeof value === "string" && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(value);
}
