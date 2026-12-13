import {
  ASSET_KINDS,
  type AssetCard,
  type AssetKind,
  type AssetSearchHit,
  type AssetSearchQuery,
  type AssetSearchResult
} from "./types";

export const SEARCH_DEFAULT_LIMIT = 10;
export const SEARCH_MAX_LIMIT = 25;

const STOPWORDS = new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "for",
  "with",
  "of",
  "to",
  "in",
  "on",
  "like",
  "that",
  "this",
  "is",
  "are",
  "be",
  "me",
  "my",
  "i",
  "we",
  "want",
  "need",
  "please",
  "make",
  "build",
  "create",
  "some",
  "any",
  "give",
  "show",
  "find",
  "get",
  "looking",
  "look",
  "something"
]);

const KIND_WORDS: Readonly<Record<AssetKind, readonly string[]>> = {
  brand: ["brand", "brands", "design.md", "designmd", "spec", "specs", "品牌", "图鉴", "网站"],
  style: ["style", "styles", "genre", "aesthetic", "风格", "流派"],
  component: ["component", "components", "block", "blocks", "section", "sections", "组件", "区块"],
  template: ["template", "templates", "starter", "starters", "boilerplate", "模板", "整站"],
  video: ["video", "videos", "film", "animation", "hyperframes", "motion", "shot", "视频", "动画"]
};

const WEIGHT = {
  idExact: 10,
  idPartial: 6,
  nameExact: 8,
  namePartial: 5,
  tagExact: 5,
  tagPartial: 3,
  kind: 4,
  summary: 2,
  phrase: 10,
  coverage: 5
} as const;

const CJK_RUN = /[㐀-鿿]+/g;
const LATIN_TOKEN = /[a-z0-9][a-z0-9.+#-]*/g;

/** Splits a query into Latin words and CJK runs plus their bigrams. */
export function tokenizeQuery(query: string): readonly string[] {
  const lower = query.toLowerCase();
  const tokens = new Set<string>();

  for (const word of lower.match(LATIN_TOKEN) ?? []) {
    const trimmed = word.replace(/[.+#-]+$/, "");
    if (trimmed.length > 0 && !STOPWORDS.has(trimmed)) {
      tokens.add(trimmed);
    }
  }
  for (const run of lower.match(CJK_RUN) ?? []) {
    tokens.add(run);
    if (run.length > 2) {
      for (let index = 0; index < run.length - 1; index += 1) {
        tokens.add(run.slice(index, index + 2));
      }
    }
  }
  return [...tokens];
}

interface CardIndex {
  readonly id: string;
  readonly idParts: readonly string[];
  readonly names: readonly string[];
  readonly nameWords: readonly string[];
  readonly labels: readonly string[];
  readonly kindWords: readonly string[];
  readonly summary: string;
}

const indexCache = new WeakMap<AssetCard, CardIndex>();

function facetValues(card: AssetCard): string[] {
  return Object.values(card.facets).flatMap((value) =>
    typeof value === "string" ? [value] : [...value]
  );
}

function indexCard(card: AssetCard): CardIndex {
  const cached = indexCache.get(card);
  if (cached) {
    return cached;
  }
  const names = [card.name.toLowerCase(), card.nameZh.toLowerCase()];
  const built: CardIndex = {
    id: card.id.toLowerCase(),
    idParts: card.id.toLowerCase().split(/[-_.]/),
    names,
    nameWords: names.flatMap((name) => name.split(/[^a-z0-9㐀-鿿]+/)).filter(Boolean),
    labels: [...card.tags, ...facetValues(card)].map((label) => label.toLowerCase()),
    kindWords: KIND_WORDS[card.kind],
    summary: `${card.summary} ${card.summaryZh}`.toLowerCase()
  };
  indexCache.set(card, built);
  return built;
}

function scoreToken(index: CardIndex, token: string): number {
  if (index.id === token || index.idParts.includes(token)) {
    return WEIGHT.idExact;
  }
  if (index.names.includes(token) || index.nameWords.includes(token)) {
    return WEIGHT.nameExact;
  }
  if (index.id.includes(token)) {
    return WEIGHT.idPartial;
  }
  if (index.names.some((name) => name.includes(token))) {
    return WEIGHT.namePartial;
  }
  if (index.labels.includes(token)) {
    return WEIGHT.tagExact;
  }
  if (index.kindWords.includes(token)) {
    return WEIGHT.kind;
  }
  if (index.labels.some((label) => label.includes(token))) {
    return WEIGHT.tagPartial;
  }
  return index.summary.includes(token) ? WEIGHT.summary : 0;
}

const ALL_KIND_WORDS = new Set(Object.values(KIND_WORDS).flat());

/**
 * A word such as "component" only narrows the kind. It boosts cards of that
 * kind but cannot qualify a card on its own while the query also carries
 * content words, otherwise "pricing component" would return every component.
 */
function scoreCard(card: AssetCard, tokens: readonly string[], phrase: string): number {
  const index = indexCard(card);
  const hasContentTokens = tokens.some((token) => !ALL_KIND_WORDS.has(token));
  let total = 0;
  let matched = 0;
  let contentMatched = 0;
  for (const token of tokens) {
    const score = scoreToken(index, token);
    if (score > 0) {
      total += score;
      matched += 1;
      if (!ALL_KIND_WORDS.has(token)) {
        contentMatched += 1;
      }
    }
  }
  if (matched === 0 || (hasContentTokens && contentMatched === 0)) {
    return 0;
  }
  const phraseBonus =
    phrase.length > 2 && (index.id.includes(phrase) || index.names.some((n) => n.includes(phrase)))
      ? WEIGHT.phrase
      : 0;
  return total + phraseBonus + (matched / tokens.length) * WEIGHT.coverage;
}

export class InvalidSearchCursorError extends Error {
  constructor(cursor: string) {
    super(`Invalid cursor "${cursor}". Pass the nextCursor value from the previous result.`);
    this.name = "InvalidSearchCursorError";
  }
}

/** Cursors are plain offsets into a result list. */
export function parseSearchCursor(cursor: string | undefined): number {
  if (cursor === undefined || cursor === "") {
    return 0;
  }
  if (!/^\d{1,6}$/.test(cursor)) {
    throw new InvalidSearchCursorError(cursor);
  }
  return Number(cursor);
}

function clampLimit(limit: number | undefined): number {
  if (limit === undefined || !Number.isFinite(limit)) {
    return SEARCH_DEFAULT_LIMIT;
  }
  return Math.min(SEARCH_MAX_LIMIT, Math.max(1, Math.floor(limit)));
}

export function countShelf(cards: readonly AssetCard[]): Readonly<Record<AssetKind, number>> {
  const shelf = Object.fromEntries(ASSET_KINDS.map((kind) => [kind, 0])) as Record<
    AssetKind,
    number
  >;
  for (const card of cards) {
    shelf[card.kind] += 1;
  }
  return shelf;
}

/**
 * Ranks cards against a free-text query. Without a query the cards come back
 * in shelf order, which makes the tool double as a paginated listing.
 */
export function searchAssets(
  cards: readonly AssetCard[],
  request: AssetSearchQuery = {}
): AssetSearchResult {
  const offset = parseSearchCursor(request.cursor);
  const limit = clampLimit(request.limit);
  const pool = request.kind ? cards.filter((card) => card.kind === request.kind) : cards;
  const phrase = (request.query ?? "").trim().toLowerCase();
  const tokens = tokenizeQuery(phrase);

  let ranked: AssetSearchHit[];
  if (tokens.length === 0) {
    ranked = pool.map((card) => ({ card, score: 0 }));
  } else {
    ranked = pool
      .map((card, order) => ({ card, score: scoreCard(card, tokens, phrase), order }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score || a.order - b.order)
      .map(({ card, score }) => ({ card, score }));
  }

  const hits = ranked.slice(offset, offset + limit);
  const end = offset + hits.length;
  return {
    total: ranked.length,
    hits,
    offset,
    ...(end < ranked.length ? { nextCursor: String(end) } : {}),
    shelf: countShelf(cards)
  };
}
