import type {
  AssetCard,
  AssetDelivery,
  AssetFile,
  AssetFileRole,
  AssetPreview
} from "@/core/ai-delivery";
import { buildRegistryItemUrl } from "@/core/site";
import {
  BLOCK_ENTRIES,
  blockCoverPath,
  type BlockMeta,
  findBlock,
  LEGACY_COMPONENTS
} from "../blocks";
import { getBlockRegistryItem } from "../blocks/server";
import { buildAiMarkdownPath, buildInstall, buildPreview, bulletList } from "./shared";

/**
 * Components are shadcn blocks. The block pipeline owns their sources and
 * registry items; this adapter only reshapes an item into the delivery form.
 */

function registryName(name: string): string {
  return `blocks/${name}`;
}

function previewsOf(meta: BlockMeta): AssetPreview[] {
  return [
    ...buildPreview("cover", `${meta.title.en}, dark theme`, blockCoverPath(meta.name, "dark"), {
      theme: "dark"
    }),
    ...buildPreview("cover-light", `${meta.title.en}, light theme`, blockCoverPath(meta.name, "light"), {
      theme: "light"
    })
  ];
}

function formerIds(name: string): string[] {
  return Object.entries(LEGACY_COMPONENTS)
    .filter(([, target]) => target.name === name)
    .map(([legacyId]) => legacyId);
}

function toCard(meta: BlockMeta): AssetCard {
  const aliases = formerIds(meta.name);
  return {
    ref: `component/${meta.name}`,
    kind: "component",
    id: meta.name,
    name: meta.title.en,
    nameZh: meta.title.zh,
    summary: meta.description.en,
    summaryZh: meta.description.zh,
    tags: meta.tags,
    facets: { category: meta.category },
    pagePath: `/components/${meta.category}/${meta.name}`,
    markdownPath: buildAiMarkdownPath("components", meta.name),
    registryName: registryName(meta.name),
    previews: previewsOf(meta),
    ...(aliases.length > 0 ? { aliases } : {})
  };
}

function roleOf(path: string): AssetFileRole {
  if (path.endsWith(".md")) return "doc";
  if (path.endsWith(".css")) return "styles";
  if (path.includes("/examples/")) return "demo";
  return "source";
}

export function listBlockCards(): AssetCard[] {
  return BLOCK_ENTRIES.map((entry) => toCard(entry.meta));
}

export function deliverBlock(id: string): AssetDelivery | undefined {
  const entry = findBlock(id);
  const item = entry ? getBlockRegistryItem(id) : undefined;
  if (!entry || !item) {
    return undefined;
  }
  const { meta } = entry;
  const files: AssetFile[] = item.files.map((file) => ({
    path: file.target,
    role: roleOf(file.target),
    content: file.content
  }));
  const uiComponents = item.registryDependencies.map((name) => `\`${name}\``).join(", ");
  const themeUrl = buildRegistryItemUrl(`themes/${meta.defaultSkin ?? "<brand-or-style-id>"}.json`);

  const brief = [
    ...bulletList(
      "shadcn/ui components it builds on",
      uiComponents ? [`${uiComponents}. The shadcn CLI installs them together with the block.`] : []
    ),
    ...bulletList(
      "Layout borrowed from",
      meta.reference
        ? [`${meta.reference.url}${meta.reference.note ? `: ${meta.reference.note}` : ""}`]
        : []
    ),
    "## Theme",
    "",
    "The block reads the project's shadcn theme variables, so it follows whatever DESIGN.md the project uses and needs no options of its own.",
    `To give the project the look of a UIFino brand or style, install its theme: \`npx shadcn@latest add "${themeUrl}"\`.`,
    "",
    "## Usage",
    "",
    "The files under `examples/` show the block wired with content, including its loading, empty and error states where it has them.",
    ""
  ].join("\n");

  return {
    card: toCard(meta),
    appliedOptions: {},
    options: [],
    brief,
    files,
    primaryPaths: files.filter((file) => file.role === "source").map((file) => file.path),
    dependencies: [...item.dependencies],
    install: buildInstall({ kind: "component", id: meta.name, registryName: registryName(meta.name) })
  };
}
