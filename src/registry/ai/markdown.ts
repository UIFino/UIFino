import {
  type AssetKind,
  findAiGuide,
  getAiGuides,
  renderDelivery
} from "@/core/ai-delivery";
import type { SeoMarkdownDocument } from "@/core/seo";
import { getAiAssetCatalog } from "./index";

/**
 * Markdown twins owned by the AI delivery layer. Brand and style twins are the
 * raw DESIGN.md served by the SEO registry; the channels here cover everything
 * else an agent may want to read as plain text.
 */
const CHANNEL_KINDS = {
  components: "component",
  templates: "template",
  videos: "video"
} as const satisfies Record<string, AssetKind>;

type AssetChannel = keyof typeof CHANNEL_KINDS;

export const AI_MARKDOWN_CHANNELS = [...Object.keys(CHANNEL_KINDS), "guides"] as readonly string[];

const GUIDES_PAGE_PATH = "/mcp";

function isAssetChannel(channel: string): channel is AssetChannel {
  return channel in CHANNEL_KINDS;
}

export function isAiMarkdownChannel(channel: string): boolean {
  return AI_MARKDOWN_CHANNELS.includes(channel);
}

export async function findAiMarkdownDocument(
  channel: string,
  id: string
): Promise<SeoMarkdownDocument | undefined> {
  if (channel === "guides") {
    const guide = findAiGuide(id);
    return guide
      ? {
          title: guide.title,
          pagePath: GUIDES_PAGE_PATH,
          markdownPath: guide.path,
          markdown: guide.markdown
        }
      : undefined;
  }
  if (!isAssetChannel(channel)) {
    return undefined;
  }
  const delivery = await getAiAssetCatalog().deliver(CHANNEL_KINDS[channel], id);
  if (!delivery) {
    return undefined;
  }
  return {
    title: delivery.card.name,
    pagePath: delivery.card.pagePath,
    markdownPath: delivery.card.markdownPath,
    markdown: renderDelivery(delivery, { audience: "document" })
  };
}

/** Every `(channel, id)` pair this layer serves, for static generation. */
export function listAiMarkdownTargets(): readonly { channel: string; id: string }[] {
  const channelByKind = new Map<AssetKind, string>(
    Object.entries(CHANNEL_KINDS).map(([channel, kind]) => [kind, channel])
  );
  const { cards, delisted = [] } = getAiAssetCatalog();
  const assets = [...cards, ...delisted].flatMap((card) => {
    const channel = channelByKind.get(card.kind);
    return channel ? [{ channel, id: card.id }] : [];
  });
  return [...assets, ...getAiGuides().map((guide) => ({ channel: "guides", id: guide.id }))];
}
