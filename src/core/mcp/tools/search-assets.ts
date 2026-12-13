import {
  AI_TOOL_NAMES,
  ASSET_KINDS,
  absoluteUrl,
  type AssetCard,
  InvalidSearchCursorError,
  isAssetKind,
  listKind,
  pageUrl,
  renderSearchResult,
  renderShelfList,
  searchAssets,
  SEARCH_DEFAULT_LIMIT,
  SEARCH_MAX_LIMIT
} from "@/core/ai-delivery";
import { errorResult, type JsonObject, type McpToolDefinition, textResult } from "../types";
import { type AiToolContext, READ_ONLY_ANNOTATIONS, readInteger, readString } from "./shared";

/** The full list carries every asset, so its structured twin keeps only what identifies one. */
function toListedItem(card: AssetCard): JsonObject {
  return { ref: card.ref, kind: card.kind, name: card.name };
}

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
  description: `List and find design assets on UIFino: brand DESIGN.md specs measured from real websites and apps (Stripe, Linear, Strava and more), UI styles, React + Tailwind components, page templates and code-video references. Call it with no arguments first: one answer lists every asset as "ref: category, tags", so you can pick the ones that fit yourself. Pass only "kind" to compare one kind with a one-line summary each. "query" is a keyword filter for when you already know a name. Follow up with ${AI_TOOL_NAMES.get} to fetch the spec or code behind a ref.`,
  inputSchema: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description:
          'Keyword filter, English or Chinese, matched against names, tags and summaries, e.g. "stripe" or "pricing". Leave it out to get the full list and choose yourself.'
      },
      kind: {
        type: "string",
        enum: ASSET_KINDS,
        description: "One kind of asset. Without a query, lists every asset of that kind with a one-line summary."
      },
      limit: {
        type: "integer",
        minimum: 1,
        maximum: SEARCH_MAX_LIMIT,
        description: `Results per page with a query (default ${SEARCH_DEFAULT_LIMIT}). A kind list fills each page by size unless you set it.`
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
          required: ["ref", "kind", "name"]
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
      if (!query && !cursor && !kind) {
        return textResult(renderShelfList(catalog.cards), {
          structuredContent: { total: catalog.cards.length, items: catalog.cards.map(toListedItem) }
        });
      }
      if (!query && kind) {
        const page = listKind(catalog.cards, {
          kind,
          ...(cursor ? { cursor } : {}),
          ...(limit !== undefined ? { limit } : {})
        });
        return textResult(page.text, {
          structuredContent: {
            total: page.total,
            items: page.cards.map(toStructuredItem),
            ...(page.nextCursor ? { nextCursor: page.nextCursor } : {})
          }
        });
      }
      const result = searchAssets(catalog.cards, request);
      return textResult(renderSearchResult(result, request), {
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
