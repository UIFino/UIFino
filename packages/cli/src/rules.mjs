import path from "node:path";
import { readIfExists, resolveInside, writeWithStatus } from "./files.mjs";
import { upsertMarkedSection } from "./merge.mjs";

export async function upsertRulesFile(root, relativePath, rulesSection, { dryRun }) {
  const existing = (await readIfExists(resolveInside(root, relativePath))) ?? "";
  const text = upsertMarkedSection(existing, rulesSection);
  return { path: relativePath, status: await writeWithStatus(root, relativePath, text, { dryRun }) };
}

export async function upsertRulesFiles(root, relativePaths, rulesSection, options) {
  const results = [];
  for (const relativePath of relativePaths) {
    results.push(await upsertRulesFile(root, relativePath, rulesSection, options));
  }
  return results;
}

export async function existingRulesFiles(root, candidates) {
  const present = [];
  for (const candidate of candidates) {
    if ((await readIfExists(path.join(root, candidate))) !== undefined) present.push(candidate);
  }
  return present;
}
