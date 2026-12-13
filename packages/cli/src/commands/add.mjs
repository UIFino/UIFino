import { CliError } from "../errors.mjs";
import { writeWithStatus } from "../files.mjs";
import { fetchJson } from "../http.mjs";
import { loadManifest } from "../manifest.mjs";
import { confirm, isInteractive } from "../prompt.mjs";
import { buildQuery, resolveRef } from "../refs.mjs";
import { runAddVideo } from "./add-video.mjs";
import { printFileTable } from "../report.mjs";
import { existingRulesFiles, upsertRulesFiles } from "../rules.mjs";

export async function fetchRegistryItem(origin, name, flags) {
  const url = `${origin}/r/${encodeURIComponent(name)}.json${buildQuery(flags)}`;
  try {
    return await fetchJson(url);
  } catch (error) {
    if (error.status === 404) {
      error.hint = `Nothing named "${name}". Try: uifino search <words>`;
    }
    throw error;
  }
}

export function printInstallHints(item) {
  if (item.dependencies?.length) {
    console.log(`\nInstall the dependencies: npm install ${item.dependencies.join(" ")}`);
  }
  if (item.registryDependencies?.length) {
    console.log(`\nAdd the shadcn pieces it uses: npx shadcn@latest add ${item.registryDependencies.join(" ")}`);
  }
}

function conflictResolver(flags) {
  if (flags.overwrite || flags.yes) return () => true;
  if (!isInteractive()) {
    return (relativePath) => {
      console.log(`${relativePath} differs; skipped. Use --overwrite to replace it.`);
      return false;
    };
  }
  return (relativePath) => confirm(`${relativePath} already exists and differs. Replace it?`);
}

export async function runAdd({ flags, positionals, origin, root }) {
  const [ref] = positionals;
  if (!ref) throw new CliError("Missing asset reference.", { hint: "Usage: uifino add <kind>/<id>, e.g. uifino add brand/stripe" });
  const { name, writesDesign, kind, id } = resolveRef(ref);
  if (kind === "video") {
    await runAddVideo({ origin, id });
    return;
  }
  const item = await fetchRegistryItem(origin, name, flags);
  if (!Array.isArray(item?.files)) throw new CliError(`The registry answer for "${name}" has no files.`);

  const dryRun = Boolean(flags["dry-run"]);
  const resolveConflict = dryRun ? undefined : conflictResolver(flags);
  const entries = [];
  for (const file of item.files) {
    const relativePath = file.target ?? file.path;
    entries.push({
      path: relativePath,
      status: await writeWithStatus(root, relativePath, file.content, { dryRun, resolveConflict })
    });
  }

  if (writesDesign && !flags["no-rules"]) {
    const manifest = await loadManifest(origin);
    const optional = await existingRulesFiles(root, ["CLAUDE.md", "GEMINI.md"]);
    entries.push(...(await upsertRulesFiles(root, ["AGENTS.md", ...optional], manifest.rulesSection, { dryRun })));
  }

  printFileTable(entries, { dryRun });
  printInstallHints(item);
}
