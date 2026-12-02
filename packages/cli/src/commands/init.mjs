import path from "node:path";
import { CliError } from "../errors.mjs";
import { detectClients } from "../detect.mjs";
import { readIfExists, resolveInside, writeWithStatus } from "../files.mjs";
import { loadManifest } from "../manifest.mjs";
import { appendTomlTable, mergeJsonFile } from "../merge.mjs";
import { isInteractive, multiSelect } from "../prompt.mjs";
import { printFileTable } from "../report.mjs";
import { upsertRulesFiles } from "../rules.mjs";

const FALLBACK_CLIENT = "claude-code";

async function chooseClients(manifest, flags, root) {
  const known = manifest.clients.map((client) => client.id);
  if (flags.client?.length) {
    const unknown = flags.client.filter((id) => !known.includes(id));
    if (unknown.length) {
      throw new CliError(`Unknown client ${unknown.join(", ")}.`, { hint: `Valid ids: ${known.join(", ")}` });
    }
    return [...new Set(flags.client)];
  }
  const detected = (await detectClients(root)).filter((id) => known.includes(id));
  if (flags.yes || !isInteractive()) return detected.length ? detected : [FALLBACK_CLIENT];
  const chosen = await multiSelect("Which AI tools do you use in this project?", manifest.clients, detected);
  if (chosen.length === 0) throw new CliError("No client selected.");
  return chosen;
}

async function writeProjectFile(root, client, options) {
  const file = client.projectFile;
  const absolutePath = resolveInside(root, file.path);
  const existing = await readIfExists(absolutePath);
  let text = file.snippet;
  if (existing !== undefined) {
    if (file.lang === "json") {
      const patch = file.jsonMerge ?? JSON.parse(file.snippet);
      const merged = mergeJsonFile(existing, patch);
      if (!merged.ok) {
        console.log(`\n${file.path} could not be parsed, so it was left alone. Add this by hand:\n\n${file.snippet}`);
        return { path: file.path, status: "skipped" };
      }
      text = merged.text;
    } else {
      text = file.tomlTable ? appendTomlTable(existing, file.tomlTable) : existing;
    }
  }
  return { path: file.path, status: await writeWithStatus(root, file.path, text, options) };
}

function printManualSetup(client) {
  console.log(`\n${client.name}: configure it in the app.`);
  if (client.installLink) {
    console.log(`  One-click install: ${client.installLink}`);
  } else if (client.uiSteps?.length) {
    client.uiSteps.forEach((step, index) => console.log(`  ${index + 1}. ${step}`));
  }
  if (client.command) console.log(`  Or run: ${client.command}`);
  console.log(`  Docs: ${client.docsUrl}`);
}

export async function runInit({ flags, origin, root }) {
  const manifest = await loadManifest(origin);
  const clientIds = await chooseClients(manifest, flags, root);
  const clients = clientIds.map((id) => manifest.clients.find((client) => client.id === id));
  const dryRun = Boolean(flags["dry-run"]);
  const entries = [];

  for (const client of clients) {
    if (client.projectFile) {
      entries.push(await writeProjectFile(root, client, { dryRun }));
    } else {
      printManualSetup(client);
    }
  }

  if (!flags["no-skill"]) {
    const skillDirs = [...new Set(clients.map((client) => client.skillDir).filter(Boolean))];
    for (const skillDir of skillDirs) {
      for (const file of manifest.skill.files) {
        const relativePath = path.posix.join(skillDir, manifest.skill.name, file.path);
        entries.push({ path: relativePath, status: await writeWithStatus(root, relativePath, file.content, { dryRun }) });
      }
    }
  }

  if (!flags["no-rules"]) {
    const rulesFiles = [...new Set(clients.map((client) => client.rulesFile).filter(Boolean))];
    entries.push(...(await upsertRulesFiles(root, rulesFiles, manifest.rulesSection, { dryRun })));
  }

  printFileTable(entries, { dryRun });
  console.log(`\nRestart your AI tool, then ask: ${manifest.verifyPrompt}`);
}
