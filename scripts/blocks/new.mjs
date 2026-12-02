#!/usr/bin/env node
/**
 * Scaffolds src/registry/blocks/<category>/<name>/ with the four files every block needs.
 * Usage: node scripts/blocks/new.mjs <category> <name>
 */
import fs from "node:fs";
import path from "node:path";
import { BLOCKS_DIR, listBlocks } from "./lib.mjs";

const [category, name] = process.argv.slice(2);
if (!category || !name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
  console.error("usage: new.mjs <category> <kebab-name>");
  process.exit(1);
}
const categories = fs.readFileSync(path.join(BLOCKS_DIR, "categories.ts"), "utf8");
if (!categories.includes(`id: "${category}"`)) {
  console.error(`Unknown category "${category}". See src/registry/blocks/categories.ts`);
  process.exit(1);
}
if (listBlocks().some((b) => b.name === name)) {
  console.error(`Block "${name}" already exists.`);
  process.exit(1);
}

const pascal = name.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
const dir = path.join(BLOCKS_DIR, category, name);
const files = {
  "meta.ts": `import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "${name}",
  category: "${category}",
  title: { en: "", zh: "" },
  description: { en: "", zh: "" },
  tags: []
};
`,
  [`${name}.tsx`]: `export interface ${pascal}Props {
  readonly title: string;
}

export function ${pascal}({ title }: ${pascal}Props) {
  return <section className="bg-background text-foreground">{title}</section>;
}
`,
  "examples/content.ts": `export const content = {
  en: { title: "" },
  zh: { title: "" }
} as const;
`,
  "examples/default.tsx": `import { ${pascal} } from "../${name}";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  return <${pascal} {...content[lang]} />;
}
`
};

for (const [rel, body] of Object.entries(files)) {
  fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
  fs.writeFileSync(path.join(dir, rel), body);
}
console.log(`created ${path.relative(process.cwd(), dir)}. Next: node scripts/blocks/build-registry.mjs`);
