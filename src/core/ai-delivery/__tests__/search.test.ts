import { describe, expect, it } from "vitest";
import {
  type AssetCard,
  type AssetKind,
  InvalidSearchCursorError,
  lookupAsset,
  parseAssetRef,
  searchAssets,
  SEARCH_MAX_LIMIT,
  tokenizeQuery
} from "@/core/ai-delivery";

function card(kind: AssetKind, id: string, extra: Partial<AssetCard> = {}): AssetCard {
  return {
    ref: `${kind}/${id}`,
    kind,
    id,
    name: id,
    nameZh: id,
    summary: "",
    summaryZh: "",
    tags: [],
    facets: {},
    pagePath: `/${kind}/${id}`,
    markdownPath: `/md/${kind}/${id}.md`,
    registryName: id,
    previews: [],
    ...extra
  };
}

const SHELF: readonly AssetCard[] = [
  card("brand", "stripe", {
    name: "Stripe",
    summary: "Gradient-rich payments brand with dense documentation.",
    summaryZh: "支付品牌，渐变丰富，文档密集。",
    tags: ["payments", "gradient"],
    facets: { category: "Fintech", platform: "website" }
  }),
  card("brand", "linear", {
    name: "Linear",
    summary: "Dark, precise issue tracker with hairline borders.",
    tags: ["dark", "productivity"],
    facets: { category: "Productivity", platform: "website" }
  }),
  card("style", "hairline-grid", {
    name: "Hairline Grid",
    nameZh: "细线网格",
    summary: "Architectural 1px grid for dashboards.",
    summaryZh: "建筑感细线网格，适合数据后台。",
    facets: { group: "minimal", tone: "dark", scenarios: ["dashboard", "docs"] }
  }),
  card("component", "pricing-tiers", {
    name: "Pricing tiers",
    summary: "Three pricing tiers separated by hairlines.",
    tags: ["pricing", "tiers"],
    facets: { category: "pricing", type: "section" }
  }),
  card("component", "hero-live-metrics", {
    name: "Hero with live metrics",
    summary: "Hero with live counters.",
    tags: ["hero"],
    facets: { category: "hero", type: "section" }
  }),
  card("template", "kestrel-agent-marketing", {
    name: "Kestrel Agent Marketing",
    summary: "Marketing site starter with landing, pricing and auth.",
    facets: { type: "starter", scene: "saas" }
  })
];

describe("tokenizeQuery", () => {
  it("drops filler words and keeps content words", () => {
    expect(tokenizeQuery("I want a dark dashboard for fintech")).toEqual([
      "dark",
      "dashboard",
      "fintech"
    ]);
  });

  it("splits Chinese runs into the run and its bigrams", () => {
    expect(tokenizeQuery("细线网格")).toEqual(["细线网格", "细线", "线网", "网格"]);
  });
});

describe("searchAssets", () => {
  it("ranks an exact id or name above a summary mention", () => {
    const result = searchAssets(SHELF, { query: "stripe" });
    expect(result.hits[0]?.card.ref).toBe("brand/stripe");
  });

  it("matches facets and summaries for descriptive queries", () => {
    const refs = searchAssets(SHELF, { query: "dark dashboard" }).hits.map((hit) => hit.card.ref);
    expect(refs).toContain("style/hairline-grid");
    expect(refs).toContain("brand/linear");
    expect(refs).not.toContain("brand/stripe");
  });

  it("treats a kind word as a boost, not as a match on its own", () => {
    const refs = searchAssets(SHELF, { query: "pricing component" }).hits.map((hit) => hit.card.ref);
    expect(refs[0]).toBe("component/pricing-tiers");
    expect(refs).not.toContain("component/hero-live-metrics");
  });

  it("lists a whole kind when the query is only a kind word", () => {
    const result = searchAssets(SHELF, { query: "components" });
    expect(result.hits.map((hit) => hit.card.kind)).toEqual(["component", "component"]);
  });

  it("finds Chinese names and summaries", () => {
    expect(searchAssets(SHELF, { query: "细线" }).hits[0]?.card.ref).toBe("style/hairline-grid");
    expect(searchAssets(SHELF, { query: "支付" }).hits[0]?.card.ref).toBe("brand/stripe");
  });

  it("filters by kind and reports the shelf size per kind", () => {
    const result = searchAssets(SHELF, { kind: "brand" });
    expect(result.total).toBe(2);
    expect(result.shelf).toEqual({ brand: 2, style: 1, component: 2, template: 1, video: 0 });
  });

  it("pages through results with an opaque cursor", () => {
    const first = searchAssets(SHELF, { limit: 4 });
    expect(first.hits).toHaveLength(4);
    expect(first.nextCursor).toBe("4");
    const second = searchAssets(SHELF, { limit: 4, cursor: first.nextCursor });
    expect(second.hits).toHaveLength(2);
    expect(second.nextCursor).toBeUndefined();
  });

  it("clamps the page size and rejects a malformed cursor", () => {
    expect(searchAssets(SHELF, { limit: 999 }).hits.length).toBeLessThanOrEqual(SEARCH_MAX_LIMIT);
    expect(() => searchAssets(SHELF, { cursor: "abc" })).toThrow(InvalidSearchCursorError);
  });
});

describe("asset refs", () => {
  it("accepts every spelling a client is likely to send", () => {
    expect(parseAssetRef("brand/stripe")).toMatchObject({ kind: "brand", id: "stripe" });
    expect(parseAssetRef("design/stripe")).toMatchObject({ kind: "brand", id: "stripe" });
    expect(parseAssetRef("tpl-kestrel-agent-marketing")).toMatchObject({
      kind: "template",
      id: "kestrel-agent-marketing"
    });
    expect(parseAssetRef("https://uifino.com/en/catalog/stripe")).toMatchObject({
      kind: "brand",
      id: "stripe"
    });
    expect(parseAssetRef("/md/styles/hairline-grid.md")).toMatchObject({
      kind: "style",
      id: "hairline-grid"
    });
    expect(parseAssetRef("/components/hero/hero-live-metrics")).toMatchObject({
      kind: "component",
      id: "hero-live-metrics"
    });
    expect(parseAssetRef("linear").kind).toBeUndefined();
  });

  it("resolves a bare id and suggests near misses", () => {
    expect(lookupAsset(SHELF, "linear")).toMatchObject({ status: "found" });
    const missing = lookupAsset(SHELF, "brand/strip");
    expect(missing.status).toBe("missing");
    expect(missing.status === "missing" && missing.suggestions[0]?.ref).toBe("brand/stripe");
  });

  it("keeps an id that merely starts with a registry prefix", () => {
    const shelf = [...SHELF, card("component", "style-switcher")];
    const found = lookupAsset(shelf, "style-switcher");
    expect(found.status === "found" && found.card.ref).toBe("component/style-switcher");
  });
});
