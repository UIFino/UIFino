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
  renderShelfOverview,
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
  description: `List and find design assets on UIFino: brand DESIGN.md specs measured from real websites and apps (Stripe, Linear, Strava and more), UI styles, React + Tailwind components, page templates and code-video references. Call it with no arguments first: smaller shelves list every asset as "ref: category, tags"; larger shelves give counts by kind (mode "kinds"). Pass "kind" to compare assets of that kind with a one-line summary each, continuing with the returned nextCursor and the same kind. "query" is a keyword filter for when you already know a name. Follow up with ${AI_TOOL_NAMES.get} to fetch the spec or code behind a ref.`,
  inputSchema: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description:
          'Keyword filter, English or Chinese, matched against names, tags and summaries, e.g. "stripe" or "pricing". Leave it out to browse the shelf and choose yourself.'
      },
      kind: {
        type: "string",
        enum: ASSET_KINDS,
        description: "One kind of asset. Without a query, lists that kind with a one-line summary per asset; use the returned nextCursor to continue."
      },
      limit: {
        type: "integer",
        minimum: 1,
        maximum: SEARCH_MAX_LIMIT,
        description: `Results per page for a query or explicit limit-only listing (default ${SEARCH_DEFAULT_LIMIT}). A kind list fills each page by size unless you set it.`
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
      nextCursor: { type: "string" },
      mode: {
        type: "string",
        enum: ["kinds"],
        description:
          "Only present when a large shelf is summarized by kind; items is empty in this mode and total is the actual shelf size."
      },
      kindCounts: {
        type: "object",
        description:
          "Exact numbers of assets per kind when mode is kinds. List each kind and follow its nextCursor to retrieve all refs.",
        properties: Object.fromEntries(ASSET_KINDS.map((kind) => [kind, { type: "integer", minimum: 0 }])),
        required: ASSET_KINDS,
        additionalProperties: false
      }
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
      if (!query && !cursor && !kind && limit === undefined) {
        const overview = renderShelfOverview(catalog.cards);
        return textResult(overview.text, {
          structuredContent:
            overview.mode === "full"
              ? { total: catalog.cards.length, items: catalog.cards.map(toListedItem) }
              : { total: catalog.cards.length, items: [], mode: "kinds", kindCounts: overview.kindCounts }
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
