import { createInterface } from "node:readline/promises";

export const isInteractive = () => Boolean(process.stdin.isTTY && process.stdout.isTTY);

async function ask(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    return (await rl.question(question)).trim();
  } finally {
    rl.close();
  }
}

export async function confirm(question) {
  return /^y(es)?$/i.test(await ask(`${question} [y/N] `));
}

export async function multiSelect(title, items, preselectedIds) {
  const selected = new Set(preselectedIds);
  console.log(title);
  items.forEach((item, index) => {
    console.log(`  ${String(index + 1).padStart(2)}) [${selected.has(item.id) ? "x" : " "}] ${item.name}`);
  });
  const answer = await ask("Numbers separated by commas, Enter to accept the marked ones: ");
  if (answer === "") return [...selected];
  const chosen = answer
    .split(/[\s,]+/)
    .map((token) => items[Number(token) - 1]?.id)
    .filter(Boolean);
  return [...new Set(chosen)];
}
