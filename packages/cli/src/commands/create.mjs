import path from "node:path";
import { CliError } from "../errors.mjs";
import { isDirectoryEmpty, writeWithStatus } from "../files.mjs";
import { printFileTable } from "../report.mjs";
import { fetchRegistryItem, printInstallHints } from "./add.mjs";

export async function runCreate({ flags, positionals, origin, root }) {
  const [templateId, directory] = positionals;
  if (!templateId) throw new CliError("Missing template id.", { hint: "Usage: uifino create <template-id> [dir]" });
  const destination = path.resolve(root, directory ?? templateId);
  const dryRun = Boolean(flags["dry-run"]);

  if (!flags.force && !(await isDirectoryEmpty(destination))) {
    throw new CliError(`${destination} is not empty.`, { hint: "Pick another directory or pass --force." });
  }

  const item = await fetchRegistryItem(origin, `tpl-${templateId}`, flags);
  if (!Array.isArray(item?.files)) throw new CliError(`The registry answer for "${templateId}" has no files.`);

  const entries = [];
  for (const file of item.files) {
    const relativePath = file.target ?? file.path;
    entries.push({ path: relativePath, status: await writeWithStatus(destination, relativePath, file.content, { dryRun }) });
  }
  printFileTable(entries, { dryRun });
  printInstallHints(item);

  const shown = path.relative(root, destination) || ".";
  console.log("\nNext steps:");
  if (shown !== ".") console.log(`  cd ${shown}`);
  console.log("  npm install\n  npm run dev");
}
