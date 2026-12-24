import { describe, expect, it } from "vitest";
import {
  AI_TOOL_NAMES,
  ASSET_KINDS,
  type AssetCard,
  type AssetKind,
  byteLength,
  countShelf,
  KIND_LIST_PAGE_BUDGET,
  listKind,
  renderShelfList,
  renderShelfOverview,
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
  readonly mode?: string;
  readonly kindCounts?: Readonly<Record<AssetKind, number>>;
}

async function search(args: Record<string, unknown>, visibleCards = cards): Promise<SearchOutcome> {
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
    { ...context, catalog: { ...context.catalog, cards: visibleCards } }
  );
  const { result } = JSON.parse(response.body ?? "{}") as {
    result: {
      content: McpContentBlock[];
      isError?: boolean;
      structuredContent?: {
        total: number;
        items: { ref: string }[];
        nextCursor?: string;
        mode?: string;
        kindCounts?: Readonly<Record<AssetKind, number>>;
      };
    };
  };
  const structured = result.structuredContent;
  return {
    text: result.content.map((block) => (block.type === "text" ? block.text : "")).join("\n"),
    isError: result.isError === true,
    total: structured?.total ?? 0,
    refs: structured?.items.map((item) => item.ref) ?? [],
    ...(structured?.nextCursor ? { nextCursor: structured.nextCursor } : {}),
    ...(structured?.mode ? { mode: structured.mode } : {}),
    ...(structured?.kindCounts ? { kindCounts: structured.kindCounts } : {})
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

  it(`keeps the real shelf overview under ${SHELF_LIST_BYTE_LIMIT} bytes`, () => {
    const overview = renderShelfOverview(cards);
    expect(byteLength(overview.text)).toBeLessThanOrEqual(SHELF_LIST_BYTE_LIMIT);
    if (byteLength(list) <= SHELF_LIST_BYTE_LIMIT) {
      expect(overview).toEqual({ mode: "full", text: list });
    } else {
      expect(overview.mode).toBe("kinds");
      expect(overview.text).toContain("nextCursor");
      expect(overview.mode === "kinds" && overview.kindCounts).toEqual(countShelf(cards));
    }
  });

  it("gives every asset something to choose by", () => {
    const bare = cards.filter((card) => shelfHints(card).length === 0).map((card) => card.ref);
    expect(bare).toEqual([]);
  });

  it("answers the real shelf overview with complete refs or explicit kind counts", async () => {
    const outcome = await search({});
    const overview = renderShelfOverview(cards);
    expect(outcome.isError).toBe(false);
    expect(outcome.text).toBe(overview.text);
    expect(outcome.total).toBe(cards.length);
    if (overview.mode === "full") {
      expect(outcome.refs).toEqual(cards.map((card) => card.ref));
      expect(outcome.mode).toBeUndefined();
    } else {
      expect(outcome.mode).toBe("kinds");
      expect(outcome.kindCounts).toEqual(countShelf(cards));
      expect(outcome.refs).toEqual([]);
      expect(outcome.nextCursor).toBeUndefined();
    }
  });
});

describe("shelf growth", () => {
  const brand = cards.find((card) => card.kind === "brand")!;
  // Every ref is unique, the catalog deliberately exceeds the byte threshold,
  // zero-count kinds are represented accurately, and real card order is stable.
  const big: readonly AssetCard[] = [
    ...Array.from({ length: 330 }, (_, index): AssetCard => ({
      ...brand,
      id: `synthetic-${index}`,
      ref: `brand/synthetic-${index}`,
      name: `Design fixture ${index}`,
      nameZh: `图鉴测试 ${index}`,
      tags: ["跨语言图鉴测试".repeat(4), "long-form interface design", `unique-${index}`],
      summary: index === 19 ? "Uniqueneedle product fixture" : "Synthetic catalog page with a real, bounded summary for pagination."
    })),
    ...cards.filter((card) => card.kind === "style").slice(0, 3)
  ];

  it("keeps the small shelf exactly compatible, including its structured full refs", async () => {
    const small = big.slice(0, 2);
    const result = await search({}, small);
    expect(result).toMatchObject({ text: renderShelfList(small), total: 2, refs: small.map((card) => card.ref), isError: false });
    expect(result.mode).toBeUndefined();
    expect(result.kindCounts).toBeUndefined();
  });

  it("uses the full response at precisely 24,000 UTF-8 bytes and switches at 24,001", () => {
    const seed: AssetCard = { ...brand, facets: {}, tags: ["界"] };
    // A multibyte character takes three bytes, not one JS character.
    const short = byteLength(renderShelfList([seed]));
    const padding = SHELF_LIST_BYTE_LIMIT - short;
    expect(padding).toBeGreaterThan(0);
    const tag = `界${"x".repeat(padding)}`;
    const boundary: AssetCard = { ...seed, tags: [tag] };
    expect(byteLength(renderShelfList([boundary]))).toBe(SHELF_LIST_BYTE_LIMIT);
    expect(renderShelfOverview([boundary]).mode).toBe("full");
    const larger = { ...boundary, tags: [`${tag}x`] };
    expect(byteLength(renderShelfList([larger]))).toBe(SHELF_LIST_BYTE_LIMIT + 1);
    expect(renderShelfOverview([larger]).mode).toBe("kinds");
    expect(byteLength(renderShelfOverview([larger]).text)).toBeLessThanOrEqual(SHELF_LIST_BYTE_LIMIT);
  });

  it("summarizes a 300+ asset shelf with exact total and kind counts, explicitly directing the client to paginate", async () => {
    expect(big.length).toBeGreaterThan(300);
    expect(byteLength(renderShelfList(big))).toBeGreaterThan(SHELF_LIST_BYTE_LIMIT);
    const outcome = await search({}, big);
    expect(outcome.isError).toBe(false);
    expect(outcome.mode).toBe("kinds");
    expect(outcome.total).toBe(big.length);
    expect(outcome.refs).toEqual([]);
    expect(outcome.nextCursor).toBeUndefined();
    expect(outcome.kindCounts).toEqual(countShelf(big));
    expect(outcome.kindCounts?.component).toBe(0);
    expect(outcome.text).toContain("nextCursor");
    expect(byteLength(outcome.text)).toBeLessThanOrEqual(SHELF_LIST_BYTE_LIMIT);
  });

  it("walks each kind in stable order without omissions, duplicates or oversized pages", async () => {
    const all: string[] = [];
    for (const kind of ASSET_KINDS) {
      const expected = big.filter((card) => card.kind === kind).map((card) => card.ref);
      const seen: string[] = [];
      let cursor: string | undefined;
      for (let guard = 0; guard < 100; guard += 1) {
        const next = await search({ kind, limit: 25, ...(cursor ? { cursor } : {}) }, big);
        expect(next.isError).toBe(false);
        expect(next.total).toBe(expected.length);
        expect(byteLength(next.text)).toBeLessThanOrEqual(KIND_LIST_PAGE_BUDGET + 1_000);
        seen.push(...next.refs);
        cursor = next.nextCursor;
        if (!cursor) break;
      }
      expect(cursor).toBeUndefined();
      expect(seen).toEqual(expected);
      expect(new Set(seen).size).toBe(seen.length);
      all.push(...seen);
    }
    expect(new Set(all)).toEqual(new Set(big.map((card) => card.ref)));
  });

  it("preserves explicit limit and cursor listings and normal keyword filters", async () => {
    const first = await search({ limit: 3 }, big);
    expect(first.refs).toEqual(big.slice(0, 3).map((card) => card.ref));
    expect(first.nextCursor).toBe("3");
    const second = await search({ limit: 3, cursor: first.nextCursor }, big);
    expect(second.refs).toEqual(big.slice(3, 6).map((card) => card.ref));
    expect((await search({ query: "Uniqueneedle", kind: "brand" }, big)).refs).toEqual(["brand/synthetic-19"]);
    expect((await search({ kind: "brand", cursor: "invalid" }, big)).isError).toBe(true);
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
