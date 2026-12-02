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
    "- Every catalog brand and UI style has a raw Markdown DESIGN.md twin, linked as `Markdown:` below.",
    `- All DESIGN.md documents are concatenated in ${SITE_ORIGIN}${LLMS_FULL_TXT_PATH}.`,
    "",
    "## Connect AI agents",
    "",
    `- [MCP server](${MCP_ENDPOINT_URL}): Streamable HTTP MCP endpoint, no API key. Tools: search_catalog, match_ui_style, get_component_code, scaffold_template, search_videos, get_video, compute_surface_tokens.`,
    `- [shadcn registry](${SITE_ORIGIN}${SHADCN_REGISTRY_INDEX_PATH}): registry index; install any component or template with \`npx shadcn@latest add ${SITE_ORIGIN}/r/<name>.json\`.`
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
              item.summaryEn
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
