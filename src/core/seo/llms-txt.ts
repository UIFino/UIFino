import {
  CLI_COMMANDS,
  SETUP_GUIDE_PATH,
  SKILL_FILE_PATH
} from "@/core/ai-delivery/setup";
import { GUIDE_PATHS } from "@/core/ai-delivery/skill/skill-md";
import { AI_TOOL_NAMES } from "@/core/ai-delivery/tool-names";
import { MCP_ENDPOINT_URL, SHADCN_REGISTRY_INDEX_PATH, SITE_NAME, SITE_ORIGIN } from "@/core/site";
import { getChannelAssets } from "./pages";
import type { SeoAssetEntry, SeoContentIndex, SeoMarkdownDocument } from "./types";
import { buildCanonicalUrl, segmentsToPath, toAbsoluteUrl } from "./urls";

export const LLMS_TXT_PATH = "/llms.txt";
export const LLMS_FULL_TXT_PATH = "/llms-full.txt";

/** llms.txt is written in English, the language most agents are prompted in. */
const LLMS_LOCALE = "en";

function oneLine(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function linkLine(name: string, path: string, note: string, markdownPath?: string): string {
  const markdown = markdownPath ? ` Markdown: ${toAbsoluteUrl(markdownPath)}` : "";
  return `- [${name}](${buildCanonicalUrl(LLMS_LOCALE, path)}): ${oneLine(note)}${markdown}`;
}

function assetLines(channelId: string, assets: readonly SeoAssetEntry[]): string[] {
  return assets.map((asset) =>
    linkLine(
      asset.nameEn,
      segmentsToPath([channelId, asset.id]),
      asset.summaryEn,
      asset.markdownPath
    )
  );
}

/**
 * Builds `/llms.txt` following https://llmstxt.org: an H1 site name, a
 * blockquote summary, then H2 sections of annotated links. Generated from the
 * same index as the sitemap, so every registered asset is listed.
 */
export function buildLlmsTxt(index: SeoContentIndex): string {
  const lines: string[] = [
    `# ${SITE_NAME}`,
    "",
    `> ${oneLine(index.home.aboutEn)}`,
    "",
    `- English pages live under ${SITE_ORIGIN}/en/ and Simplified Chinese pages under ${SITE_ORIGIN}/zh/.`,
    "- Every asset has a plain Markdown twin, linked as `Markdown:` below: the raw DESIGN.md for brands and styles, a brief with source or file manifest for components, templates and videos.",
    `- All DESIGN.md documents are concatenated in ${SITE_ORIGIN}${LLMS_FULL_TXT_PATH}.`,
    "",
    "## Connect AI agents",
    "",
    `- [MCP server](${MCP_ENDPOINT_URL}): Streamable HTTP MCP endpoint, no account or API key. Tools: ${Object.values(AI_TOOL_NAMES).join(", ")}.`,
    `- [Setup guide for agents](${SITE_ORIGIN}${SETUP_GUIDE_PATH}): step-by-step instructions an agent can follow to connect the MCP server, install the skill and add the rules pointer. Shell shortcut: \`${CLI_COMMANDS.init}\`.`,
    `- [Agent skill](${SITE_ORIGIN}${SKILL_FILE_PATH}): SKILL.md with the workflow and the pre-delivery checklist.`,
    `- [Design rules](${SITE_ORIGIN}${GUIDE_PATHS.designRules}): thirteen checks, each with its reason and exception, to run before handing UI work over.`,
    `- [shadcn registry](${SITE_ORIGIN}${SHADCN_REGISTRY_INDEX_PATH}): registry index; install any component, template or video with \`npx shadcn@latest add ${SITE_ORIGIN}/r/<name>.json\`.`
  ];

  const mcpChannel = index.channels.find((channel) => channel.id === "mcp");
  if (mcpChannel) {
    lines.push(linkLine("Setup guide", "/mcp", mcpChannel.descEn));
  }

  for (const channel of index.channels) {
    if (channel.id === "mcp") {
      continue;
    }
    lines.push("", `## ${channel.nameEn}`, "");
    lines.push(linkLine(channel.nameEn, `/${channel.id}`, channel.descEn));

    if (channel.id === "components") {
      for (const category of index.components) {
        lines.push(
          linkLine(category.nameEn, segmentsToPath([channel.id, category.id]), category.summaryEn)
        );
        lines.push(
          ...category.items.map((item) =>
            linkLine(
              `${category.nameEn}: ${item.nameEn}`,
              segmentsToPath([channel.id, category.id, item.id]),
              item.summaryEn,
              item.markdownPath
            )
          )
        );
      }
      continue;
    }
    lines.push(...assetLines(channel.id, getChannelAssets(index, channel.id)));
  }

  lines.push(
    "",
    "## Optional",
    "",
    `- [Full DESIGN.md corpus](${SITE_ORIGIN}${LLMS_FULL_TXT_PATH}): every brand and style DESIGN.md in one file.`,
    `- [简体中文版](${buildCanonicalUrl("zh", "/")}): the same content in Simplified Chinese.`,
    ""
  );
  return lines.join("\n");
}

/** Builds `/llms-full.txt`: every Markdown twin, each prefixed with its source URLs. */
export function buildLlmsFullTxt(
  index: SeoContentIndex,
  documents: readonly SeoMarkdownDocument[]
): string {
  const header = [
    `# ${SITE_NAME} — full DESIGN.md corpus`,
    "",
    `> ${oneLine(index.home.aboutEn)}`,
    "",
    `Index of all pages: ${SITE_ORIGIN}${LLMS_TXT_PATH}`
  ].join("\n");

  const bodies = documents.map((doc) =>
    [
      `# ${doc.title}`,
      "",
      `Source: ${buildCanonicalUrl(LLMS_LOCALE, doc.pagePath)}`,
      `Markdown: ${toAbsoluteUrl(doc.markdownPath)}`,
      "",
      doc.markdown.trim()
    ].join("\n")
  );

  return `${[header, ...bodies].join("\n\n---\n\n")}\n`;
}
