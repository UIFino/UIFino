import {
  AI_TOOL_NAMES,
  ASSET_KINDS,
  absoluteUrl,
  type AssetCard,
  InvalidSearchCursorError,
  isAssetKind,
  pageUrl,
  renderSearchResult,
  renderShelfOverview,
  searchAssets,
  SEARCH_DEFAULT_LIMIT,
  SEARCH_MAX_LIMIT
} from "@/core/ai-delivery";
import { errorResult, type JsonObject, type McpToolDefinition, textResult } from "../types";
import { type AiToolContext, READ_ONLY_ANNOTATIONS, readInteger, readString } from "./shared";

function toStructuredItem(card: AssetCard): JsonObject {
  return {
    ref: card.ref,
    kind: card.kind,
    name: card.name,
    summary: card.summary,
    tags: card.tags,
    facets: card.facets,
    pageUrl: pageUrl(card),
    markdownUrl: absoluteUrl(card.markdownPath),
    previews: card.previews.map((preview) => preview.id)
  };
}

export const searchAssetsTool: McpToolDefinition<AiToolContext> = {
  name: AI_TOOL_NAMES.search,
  title: "Search UIFino assets",
  description: `Find design assets on UIFino: brand DESIGN.md specs measured from real products (Stripe, Linear, Vercel and more), UI styles, React + Tailwind components, page templates and code-video projects. Returns compact cards, each with a "ref". Call it with no arguments to see what the shelf holds. Follow up with ${AI_TOOL_NAMES.get} to fetch the spec or code behind a ref.`,
  inputSchema: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description:
          'Free text, English or Chinese: a product name, an industry, a mood, a UI part. Examples: "stripe", "dark fintech dashboard", "pricing table", "极简 文档站".'
      },
      kind: {
        type: "string",
        enum: ASSET_KINDS,
        description: "Limit the results to one kind of asset."
      },
      limit: {
        type: "integer",
        minimum: 1,
        maximum: SEARCH_MAX_LIMIT,
        default: SEARCH_DEFAULT_LIMIT,
        description: "Cards per page."
      },
      cursor: {
        type: "string",
        description: "nextCursor from the previous call, to continue the same search."
      }
    },
    additionalProperties: false
  },
  outputSchema: {
    type: "object",
    properties: {
      total: { type: "integer", description: "Number of matching assets across all pages." },
      items: {
        type: "array",
        items: {
          type: "object",
          properties: {
            ref: { type: "string" },
            kind: { type: "string", enum: ASSET_KINDS },
            name: { type: "string" },
            summary: { type: "string" },
            tags: { type: "array", items: { type: "string" } },
            facets: { type: "object" },
            pageUrl: { type: "string" },
            markdownUrl: { type: "string" },
            previews: { type: "array", items: { type: "string" } }
          },
          required: ["ref", "kind", "name", "summary"]
        }
      },
      nextCursor: { type: "string" }
    },
    required: ["total", "items"]
  },
  annotations: READ_ONLY_ANNOTATIONS,
  execute(args, { catalog }) {
    const query = readString(args, "query");
    const kindArg = readString(args, "kind");
    if (kindArg !== undefined && !isAssetKind(kindArg)) {
      return errorResult(`Unknown kind "${kindArg}". Use one of: ${ASSET_KINDS.join(", ")}.`);
    }
    const kind = isAssetKind(kindArg) ? kindArg : undefined;
    const limit = readInteger(args, "limit");
    const cursor = readString(args, "cursor");
    const request = {
      ...(query ? { query } : {}),
      ...(kind ? { kind } : {}),
      ...(limit !== undefined ? { limit } : {}),
      ...(cursor ? { cursor } : {})
    };

    try {
      const result = searchAssets(catalog.cards, request);
      const isOverview = !query && !kind && !cursor;
      const text = isOverview
        ? renderShelfOverview(catalog.cards)
        : renderSearchResult(result, request);
      return textResult(text, {
        structuredContent: {
          total: result.total,
          items: result.hits.map((hit) => toStructuredItem(hit.card)),
          ...(result.nextCursor ? { nextCursor: result.nextCursor } : {})
        }
      });
    } catch (error) {
      if (error instanceof InvalidSearchCursorError) {
        return errorResult(error.message);
      }
      throw error;
    }
  }
};
