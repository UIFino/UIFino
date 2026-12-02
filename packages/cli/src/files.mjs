import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { CliError } from "./errors.mjs";

export function resolveInside(root, relativePath) {
  const normalized = String(relativePath).replace(/\\/g, "/");
  if (normalized === "" || normalized.includes("\0") || normalized.startsWith("/") || /^[a-zA-Z]:/.test(normalized)) {
    throw new CliError(`Refusing to write outside the project: "${relativePath}".`);
  }
  const absoluteRoot = path.resolve(root);
  const target = path.resolve(absoluteRoot, normalized);
  const relation = path.relative(absoluteRoot, target);
  if (relation === "" || relation.startsWith("..") || path.isAbsolute(relation)) {
    throw new CliError(`Refusing to write outside the project: "${relativePath}".`);
  }
  return target;
}

export async function readIfExists(absolutePath) {
  try {
    return await readFile(absolutePath, "utf8");
  } catch (error) {
    if (error?.code === "ENOENT") return undefined;
    throw error;
  }
}

export async function writeWithStatus(root, relativePath, content, { dryRun = false, resolveConflict } = {}) {
  const absolutePath = resolveInside(root, relativePath);
  const existing = await readIfExists(absolutePath);
  if (existing === content) return "unchanged";
  if (existing !== undefined && resolveConflict && !(await resolveConflict(relativePath))) return "skipped";
  if (!dryRun) {
    await mkdir(path.dirname(absolutePath), { recursive: true });
    await writeFile(absolutePath, content, "utf8");
  }
  return existing === undefined ? "created" : "updated";
}

export async function isDirectoryEmpty(directory) {
  try {
    return (await readdir(directory)).length === 0;
  } catch (error) {
    if (error?.code === "ENOENT") return true;
    throw error;
  }
}

export async function pathExists(absolutePath) {
  return (await readIfExists(absolutePath).catch(() => "")) !== undefined;
}
