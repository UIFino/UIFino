#!/usr/bin/env node
/**
 * Exports the skill and the Claude Code plugin as a small standalone repository.
 *
 *   node scripts/ai/export-agent-kit.mjs [baseUrl] [outDir]
 *   defaults: https://uifino.com  dist/agent-kit
 *
 * The main repository is far too large to serve as a plugin marketplace or as a
 * skills source (installers clone the whole repo), so the kit lives in its own
 * repository. Everything in it is generated from the site's setup manifest:
 * push the output folder as-is, never edit it by hand.
 *
 *   npx skills add <owner>/<repo>
 *   /plugin marketplace add <owner>/<repo>   then   /plugin install uifino@uifino
 */
import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const base = (process.argv[2] ?? "https://uifino.com").replace(/\/$/, "");
const outDir = process.argv[3] ?? "dist/agent-kit";
const PLUGIN_DIR = "plugins/uifino";

async function loadManifest() {
  const response = await fetch(`${base}/ai/setup.json`);
  if (!response.ok) {
    throw new Error(`${base}/ai/setup.json answered ${response.status}`);
  }
  return response.json();
}

function json(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

function buildReadme(manifest) {
  return `# UIFino agent kit

The \`${manifest.skill.name}\` skill and the Claude Code plugin for [UIFino](${manifest.site}): brand DESIGN.md specs, UI styles, React + Tailwind components, page templates and code-video projects for coding agents. Free, no account.

Generated from ${manifest.site}/ai/setup.json. Do not edit by hand.

## Install the skill

\`\`\`bash
npx skills add ${manifest.site}
\`\`\`

## Install the Claude Code plugin (skill + MCP server)

\`\`\`text
/plugin marketplace add UIFino/skills
/plugin install uifino@uifino
\`\`\`

## Any other client

\`\`\`bash
npx uifino@latest init
\`\`\`

Setup page: ${manifest.site}/mcp
`;
}

function buildFiles(manifest) {
  const skillFiles = manifest.skill.files;
  const description =
    "UIFino design assets for coding agents: the uifino skill plus the UIFino MCP server.";
  const files = new Map();

  files.set("README.md", buildReadme(manifest));
  for (const file of skillFiles) {
    files.set(`skills/${manifest.skill.name}/${file.path}`, file.content);
    files.set(`${PLUGIN_DIR}/skills/${manifest.skill.name}/${file.path}`, file.content);
  }
  files.set(
    ".claude-plugin/marketplace.json",
    json({
      name: "uifino",
      description,
      owner: { name: "UIFino", url: manifest.site },
      plugins: [{ name: "uifino", source: `./${PLUGIN_DIR}`, description }]
    })
  );
  files.set(
    `${PLUGIN_DIR}/.claude-plugin/plugin.json`,
    json({
      name: "uifino",
      version: manifest.skill.version,
      description,
      author: { name: "UIFino" },
      homepage: manifest.site,
      license: "MIT"
    })
  );
  files.set(
    `${PLUGIN_DIR}/.mcp.json`,
    json({ mcpServers: { [manifest.mcp.name]: { type: "http", url: manifest.mcp.url } } })
  );
  return files;
}

const manifest = await loadManifest();
const files = buildFiles(manifest);
await rm(outDir, { recursive: true, force: true });
for (const [path, content] of files) {
  const target = join(outDir, path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content, "utf8");
}
console.log(`Wrote ${files.size} files to ${outDir}:`);
for (const path of files.keys()) {
  console.log(`  ${path}`);
}
