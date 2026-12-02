import { ASSET_KINDS, type AssetCard, type AssetKind } from "./types";

const KIND_ALIASES: Readonly<Record<string, AssetKind>> = {
  brand: "brand",
  brands: "brand",
  design: "brand",
  catalog: "brand",
  style: "style",
  styles: "style",
  component: "component",
  components: "component",
  block: "component",
  blocks: "component",
  template: "template",
  templates: "template",
  tpl: "template",
  video: "video",
  videos: "video",
  vid: "video"
};

/** Registry item names carry the kind as a dash prefix, e.g. `tpl-kestrel`. */
const REGISTRY_PREFIXES: readonly (readonly [string, AssetKind])[] = [
  ["design-", "brand"],
  ["style-", "style"],
  ["tpl-", "template"],
  ["vid-", "video"]
];

export interface ParsedAssetRef {
  readonly kind?: AssetKind;
  readonly id: string;
  /** The last path segment before a registry prefix was split off. */
  readonly bare: string;
}

export function isAssetKind(value: unknown): value is AssetKind {
  return typeof value === "string" && (ASSET_KINDS as readonly string[]).includes(value);
}

export function formatAssetRef(kind: AssetKind, id: string): string {
  return `${kind}/${id}`;
}

/**
 * Accepts every spelling an agent is likely to produce: `brand/stripe`,
 * `design/stripe`, `tpl-kestrel`, a site path such as `/catalog/stripe`, or a
 * bare id. The kind is left undefined when the input does not name one.
 */
export function parseAssetRef(input: string): ParsedAssetRef {
  const cleaned = input
    .trim()
    .replace(/^https?:\/\/[^/]+/i, "")
    .replace(/^\/(zh|en)(?=\/)/, "")
    .replace(/^\/+/, "")
    .replace(/\.(json|md)$/i, "")
    .replace(/^(md|r)\//, "");

  const segments = cleaned.split("/").filter((segment) => segment.length > 0);
  const bare = segments[segments.length - 1] ?? "";
  const head = segments[0]?.toLowerCase();
  if (head !== undefined && segments.length >= 2) {
    const kind = KIND_ALIASES[head];
    if (kind) {
      return { kind, id: bare, bare };
    }
  }

  for (const [prefix, kind] of REGISTRY_PREFIXES) {
    if (bare.startsWith(prefix)) {
      return { kind, id: bare.slice(prefix.length), bare };
    }
  }
  return { id: bare, bare };
}

export type AssetLookup =
  | { readonly status: "found"; readonly card: AssetCard }
  | { readonly status: "ambiguous"; readonly candidates: readonly AssetCard[] }
  | { readonly status: "missing"; readonly suggestions: readonly AssetCard[] };

/** Resolves user input to exactly one card, or explains why it could not. */
export function lookupAsset(cards: readonly AssetCard[], input: string): AssetLookup {
  const parsed = parseAssetRef(input);
  const id = parsed.id.toLowerCase();
  if (id.length === 0) {
    return { status: "missing", suggestions: [] };
  }

  const pool = parsed.kind ? cards.filter((card) => card.kind === parsed.kind) : cards;
  const bare = parsed.bare.toLowerCase();
  const matchesId = (card: AssetCard, wanted: string) =>
    card.id.toLowerCase() === wanted ||
    (card.aliases ?? []).some((alias) => alias.toLowerCase() === wanted);
  const exact = pool.filter((card) => matchesId(card, id));
  const matches =
    exact.length > 0 || bare === id ? exact : cards.filter((card) => matchesId(card, bare));
  if (matches.length === 1 && matches[0]) {
    return { status: "found", card: matches[0] };
  }
  if (matches.length > 1) {
    return { status: "ambiguous", candidates: matches };
  }

  const suggestions = pool
    .filter((card) => card.id.toLowerCase().includes(id) || id.includes(card.id.toLowerCase()))
    .slice(0, 5);
  return { status: "missing", suggestions };
}
