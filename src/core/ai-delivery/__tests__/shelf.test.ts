import { describe, expect, it } from "vitest";
import {
  AI_TOOL_NAMES,
  ASSET_KINDS,
  byteLength,
  KIND_LIST_PAGE_BUDGET,
  listKind,
  renderShelfList,
  SHELF_LIST_BYTE_LIMIT,
  shelfHints
} from "@/core/ai-delivery";
import { type AiToolContext, handleMcpRequest, MCP_SERVER, type McpContentBlock } from "@/core/mcp";
import { getAiAssetCatalog } from "@/registry/ai";

const catalog = getAiAssetCatalog();
const { cards } = catalog;

const context: AiToolContext = { catalog, loadImage: async () => undefined };

interface SearchOutcome {
  readonly text: string;
  readonly isError: boolean;
  readonly total: number;
  readonly refs: readonly string[];
  readonly nextCursor?: string;
}

async function search(args: Record<string, unknown>): Promise<SearchOutcome> {
  const response = await handleMcpRequest(
    {
      method: "POST",
      header: (name) => (name.toLowerCase() === "mcp-protocol-version" ? "2025-11-25" : null),
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name: AI_TOOL_NAMES.search, arguments: args }
      })
    },
    MCP_SERVER,
    context
  );
  const { result } = JSON.parse(response.body ?? "{}") as {
    result: {
      content: McpContentBlock[];
      isError?: boolean;
      structuredContent?: { total: number; items: { ref: string }[]; nextCursor?: string };
    };
  };
  const structured = result.structuredContent;
  return {
    text: result.content.map((block) => (block.type === "text" ? block.text : "")).join("\n"),
    isError: result.isError === true,
    total: structured?.total ?? 0,
    refs: structured?.items.map((item) => item.ref) ?? [],
    ...(structured?.nextCursor ? { nextCursor: structured.nextCursor } : {})
  };
}

describe("full shelf list", () => {
  const list = renderShelfList(cards);

  it("names every asset exactly once", () => {
    for (const card of cards) {
      const occurrences = list.split("\n").filter((line) => line === `- ${card.ref}` || line.startsWith(`- ${card.ref}: `));
      expect(occurrences, card.ref).toHaveLength(1);
    }
  });

  it(`stays under ${SHELF_LIST_BYTE_LIMIT} bytes; past it, list kinds first and page each kind`, () => {
    expect(byteLength(list)).toBeLessThanOrEqual(SHELF_LIST_BYTE_LIMIT);
  });

  it("gives every asset something to choose by", () => {
    const bare = cards.filter((card) => shelfHints(card).length === 0).map((card) => card.ref);
    expect(bare).toEqual([]);
  });

  it("is what search answers without arguments, with every asset in the structured twin", async () => {
    const outcome = await search({});
    expect(outcome.isError).toBe(false);
    expect(outcome.text).toBe(list);
    expect(outcome.total).toBe(cards.length);
    expect(outcome.refs).toEqual(cards.map((card) => card.ref));
  });
});

describe("one kind with summaries", () => {
  it.each(ASSET_KINDS)("pages through every %s once, each page within budget", (kind) => {
    const expected = cards.filter((card) => card.kind === kind).map((card) => card.ref);
    const seen: string[] = [];
    let cursor: string | undefined;
    for (let guard = 0; guard < 50; guard += 1) {
      const page = listKind(cards, { kind, ...(cursor ? { cursor } : {}) });
      expect(byteLength(page.text)).toBeLessThanOrEqual(KIND_LIST_PAGE_BUDGET + 1_000);
      seen.push(...page.cards.map((card) => card.ref));
      cursor = page.nextCursor;
      if (!cursor) break;
    }
    expect(seen).toEqual(expected);
  });

  it("splits a kind into pages when the budget is small, and honours a limit", () => {
    const brands = cards.filter((card) => card.kind === "brand");
    const small = listKind(cards, { kind: "brand", budget: 2_000 });
    expect(small.cards.length).toBeGreaterThan(0);
    expect(small.cards.length).toBeLessThan(brands.length);
    expect(small.nextCursor).toBe(String(small.cards.length));
    expect(small.text).toContain(`cursor "${small.nextCursor}"`);

    expect(listKind(cards, { kind: "brand", limit: 3 }).cards).toHaveLength(3);
  });

  it("is what search answers for a kind alone, and a query still filters", async () => {
    const outcome = await search({ kind: "style" });
    const styles = cards.filter((card) => card.kind === "style").map((card) => card.ref);
    expect(outcome.refs).toEqual(styles);
    expect(outcome.text).toContain("one-line summary");

    const filtered = await search({ query: "stripe" });
    expect(filtered.refs[0]).toBe("brand/stripe");
  });

  it("rejects a malformed cursor with a message the model can act on", async () => {
    const outcome = await search({ kind: "brand", cursor: "abc" });
    expect(outcome.isError).toBe(true);
    expect(outcome.text).toContain("Invalid cursor");
  });
});
