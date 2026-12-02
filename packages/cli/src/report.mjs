export function printFileTable(entries, { dryRun = false } = {}) {
  if (entries.length === 0) return;
  const width = Math.max(...entries.map((entry) => entry.status.length), 6);
  console.log(dryRun ? "\nFiles (dry run, nothing written):" : "\nFiles:");
  for (const entry of entries) {
    console.log(`  ${entry.status.padEnd(width)}  ${entry.path}`);
  }
}
