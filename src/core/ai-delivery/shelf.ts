import { byteLength } from "./budget";
import { cardLines, KIND_LABELS, shelfSentence } from "./render";
import { countShelf, parseSearchCursor } from "./search";
import { AI_TOOL_NAMES } from "./tool-names";
import { ASSET_KINDS, type AssetCard, type AssetKind } from "./types";

/**
 * The shelf as a list an agent reads and picks from itself. With a couple of
 * hundred assets a model choosing from the whole list beats keyword search:
 * it knows Mercury is a bank and that "健身" means Strava, which no keyword
 * index does. Search stays as a filter for when the agent already knows a name.
 */

/**
 * Ceiling for the full list, about 6k tokens. Past it, list kinds and counts
 * first and page each kind instead of exceeding the budget.
 */
export const SHELF_LIST_BYTE_LIMIT = 24_000;

/** One page of a single kind's list with summaries, about 10k tokens at most. */
export const KIND_LIST_PAGE_BUDGET = 40_000;

/** Hints per entry: enough to tell assets apart, short enough to keep the list small. */
const MAX_HINTS = 8;

/** Facet values that say nothing about the asset. */
const NOISE_HINTS = new Set(["", "any"]);

/**
 * Facets that help choose, per kind and in order. The rest (a video's target
 * platforms and length, a template's stack) would crowd out the tags that
 * actually tell assets apart.
 */
const HINT_FACETS: Readonly<Record<AssetKind, readonly string[]>> = {
  brand: ["category", "platform"],
  style: ["group", "tone", "scenarios"],
  component: ["category"],
  template: ["type", "scene"],
  video: ["layer", "brand", "purpose"]
};

/** Chosen facets first (category, website or app, layer…), then tags, without repeats. */
export function shelfHints(card: AssetCard): readonly string[] {
  const facetValues = HINT_FACETS[card.kind].flatMap((key) => {
    const value = card.facets[key];
    return value === undefined ? [] : typeof value === "string" ? [value] : [...value];
  });
  const seen = new Set<string>();
  const hints: string[] = [];
  for (const raw of [...facetValues, ...card.tags]) {
    const hint = raw.trim();
    const key = hint.toLowerCase();
    if (NOISE_HINTS.has(key) || seen.has(key)) {
      continue;
    }
    seen.add(key);
    hints.push(hint);
    if (hints.length === MAX_HINTS) {
      break;
    }
  }
  return hints;
}

export function shelfLine(card: AssetCard): string {
  const hints = shelfHints(card);
  return `- ${card.ref}${hints.length > 0 ? `: ${hints.join(", ")}` : ""}`;
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Candidate full list, grouped by kind, one short line each. */
export function renderShelfList(cards: readonly AssetCard[]): string {
  const lines = [
    `UIFino shelf: ${shelfSentence(countShelf(cards))}.`,
    `Every asset is listed below as \`ref: category, tags\`. Read the list, pick the refs that fit the task yourself and pass them to ${AI_TOOL_NAMES.get}.`,
    ""
  ];
  for (const kind of ASSET_KINDS) {
    const ofKind = cards.filter((card) => card.kind === kind);
    if (ofKind.length === 0) {
      continue;
    }
    lines.push(`## ${capitalize(KIND_LABELS[kind].many)} (${ofKind.length})`, "");
    lines.push(...ofKind.map(shelfLine), "");
  }
  lines.push(
    `Next: ${AI_TOOL_NAMES.get} with a ref for the spec or code. To compare one kind with a one-line summary each, call ${AI_TOOL_NAMES.search} with only "kind". ${AI_TOOL_NAMES.preview} shows a screenshot.`
  );
  return lines.join("\n");
}

export type ShelfOverview =
  | { readonly mode: "full"; readonly text: string }
  | {
      readonly mode: "kinds";
      readonly text: string;
      readonly kindCounts: Readonly<Record<AssetKind, number>>;
    };

/**
 * Keep the original full response for small shelves; above the byte limit,
 * give exact counts and a way to traverse each kind without losing any asset.
 */
export function renderShelfOverview(cards: readonly AssetCard[]): ShelfOverview {
  const full = renderShelfList(cards);
  if (byteLength(full) <= SHELF_LIST_BYTE_LIMIT) {
    return { mode: "full", text: full };
  }

  const kindCounts = countShelf(cards);
  const text = [
    `UIFino shelf: ${cards.length} assets. The full list exceeds ${SHELF_LIST_BYTE_LIMIT.toLocaleString("en-US")} bytes, so browse by kind.`,
    "",
    ...ASSET_KINDS.map(
      (kind) =>
        `- ${kind}: ${kindCounts[kind]} ${kindCounts[kind] === 1 ? KIND_LABELS[kind].one : KIND_LABELS[kind].many}`
    ),
    "",
    `Call ${AI_TOOL_NAMES.search} with a kind, for example {"kind":"brand"}, to list its assets with summaries. If nextCursor is returned, call again with the same kind and cursor until there is no nextCursor.`,
    `Pick refs yourself and pass them to ${AI_TOOL_NAMES.get}. To filter known keywords, use query; ${AI_TOOL_NAMES.preview} shows a screenshot.`
  ].join("\n");
  return { mode: "kinds", text, kindCounts };
}

export interface KindListRequest {
  readonly kind: AssetKind;
  readonly cursor?: string;
  /** Most entries on the page; the byte budget may end the page earlier. */
  readonly limit?: number;
  readonly budget?: number;
}

export interface KindListPage {
  readonly total: number;
  readonly offset: number;
  readonly cards: readonly AssetCard[];
  readonly nextCursor?: string;
  readonly text: string;
}

/**
 * One kind with a one-line summary per asset, paged by size: a page holds as
 * many entries as fit the budget (always at least one), so a growing kind
 * never produces an answer too large for the client.
 */
export function listKind(cards: readonly AssetCard[], request: KindListRequest): KindListPage {
  const pool = cards.filter((card) => card.kind === request.kind);
  const offset = parseSearchCursor(request.cursor);
  const budget = request.budget ?? KIND_LIST_PAGE_BUDGET;
  const maxEntries = request.limit !== undefined && request.limit > 0 ? Math.floor(request.limit) : Infinity;

  const entries: string[] = [];
  const picked: AssetCard[] = [];
  let used = 0;
  for (const card of pool.slice(offset)) {
    const entry = cardLines(card).join("\n");
    const cost = byteLength(entry) + 1;
    if (picked.length >= maxEntries || (picked.length > 0 && used + cost > budget)) {
      break;
    }
    entries.push(entry);
    picked.push(card);
    used += cost;
  }

  const end = offset + picked.length;
  const nextCursor = end < pool.length ? String(end) : undefined;
  const label = KIND_LABELS[request.kind];
  const range = picked.length === pool.length ? "" : ` Showing ${offset + 1}-${end}.`;
  const text = [
    picked.length === 0
      ? `No ${label.many} at cursor "${request.cursor ?? ""}". The kind holds ${pool.length}.`
      : `${pool.length} ${pool.length === 1 ? label.one : label.many}, each with a one-line summary.${range}`,
    "",
    ...entries,
    "",
    ...(nextCursor
      ? [`More: call ${AI_TOOL_NAMES.search} again with kind "${request.kind}" and cursor "${nextCursor}".`]
      : []),
    `Next: ${AI_TOOL_NAMES.get} with a ref for the spec or code, ${AI_TOOL_NAMES.preview} to look at it.`
  ].join("\n");

  return { total: pool.length, offset, cards: picked, ...(nextCursor ? { nextCursor } : {}), text };
}
