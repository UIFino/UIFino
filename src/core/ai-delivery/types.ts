/**
 * Data contracts of the AI delivery layer.
 *
 * Every public asset (brand spec, UI style, component, template, code video) is
 * described once as an `AssetCard` and compiled on demand into an
 * `AssetDelivery`. The MCP tools, the Markdown twins, the CLI manifest and the
 * page-level AI actions all read these two shapes, so the channels can never
 * drift apart.
 */

export const ASSET_KINDS = ["brand", "style", "component", "template", "video"] as const;
export type AssetKind = (typeof ASSET_KINDS)[number];

export interface AssetPreview {
  /** Stable key an agent passes back to pick this image, e.g. `cover`, `hero`. */
  readonly id: string;
  readonly label: string;
  /** Site-relative image path, e.g. `/ai/previews/brand/stripe.jpg`. */
  readonly path: string;
  readonly mimeType: "image/jpeg" | "image/png" | "image/webp";
  readonly theme?: "dark" | "light";
  /** File size in bytes when known at build time. */
  readonly bytes?: number;
}

export type AssetFacets = Readonly<Record<string, string | readonly string[]>>;

/** Compact summary of one asset: what search returns and what every channel links to. */
export interface AssetCard {
  /** `${kind}/${id}`, the handle every tool and URL scheme accepts. */
  readonly ref: string;
  readonly kind: AssetKind;
  readonly id: string;
  readonly name: string;
  readonly nameZh: string;
  readonly summary: string;
  readonly summaryZh: string;
  readonly tags: readonly string[];
  /** Kind-specific attributes that are both searchable and shown in results. */
  readonly facets: AssetFacets;
  /** Unlocalized HTML page path, e.g. `/catalog/stripe`. */
  readonly pagePath: string;
  /** Raw Markdown twin path under `/md/`. */
  readonly markdownPath: string;
  /** shadcn registry item name served at `/r/{name}.json`; absent for assets that are not shadcn items (videos). */
  readonly registryName?: string;
  readonly previews: readonly AssetPreview[];
  /** Ids this asset was published under before, still accepted in refs. */
  readonly aliases?: readonly string[];
}

export type AssetFileRole = "source" | "demo" | "styles" | "doc" | "config";

export interface AssetFile {
  readonly path: string;
  readonly role: AssetFileRole;
  readonly content: string;
}

export interface AssetOptionSpec {
  readonly name: string;
  readonly description: string;
  readonly defaultValue: string;
  /** Closed set of accepted values; omitted when the set is open (e.g. skin ids). */
  readonly values?: readonly string[];
}

export interface AssetInstall {
  /** Absolute shadcn registry item URL carrying the applied options. */
  readonly registryUrl?: string;
  readonly shadcnCommand?: string;
  readonly cliCommand?: string;
  /** Absolute ZIP download URL for multi-file projects. */
  readonly zipUrl?: string;
}

/**
 * Caller-supplied options; adapters ignore keys that do not apply to their kind.
 * Only options an adapter really applies belong here: every key is advertised to
 * models in the tool schema, and a key that does nothing misleads them.
 */
export interface DeliveryOptions {
  /** Template only: brand or style id re-applied to its tokens and DESIGN.md. */
  readonly skin?: string;
  /** Style only: corner radius in px baked into its CSS variables. */
  readonly radius?: number;
}

/** One asset compiled for delivery with a concrete set of options. */
export interface AssetDelivery {
  readonly card: AssetCard;
  /** Options that took effect after validation and fallback, in display form. */
  readonly appliedOptions: Readonly<Record<string, string>>;
  readonly options: readonly AssetOptionSpec[];
  /** Markdown brief: what the asset is, when to use it and how it is structured. */
  readonly brief: string;
  readonly files: readonly AssetFile[];
  /** Paths of the files small and central enough to inline in the first answer. */
  readonly primaryPaths: readonly string[];
  readonly dependencies: readonly string[];
  readonly install: AssetInstall;
}

/** Read access to the asset shelf, implemented by the registry layer. */
export interface AssetCatalog {
  /** The shelf: everything search, listings and the shelf counts show. */
  readonly cards: readonly AssetCard[];
  /**
   * Assets taken off the shelf. Search and listings never show them, but a ref
   * still resolves, so links and installs made before delisting keep working.
   */
  readonly delisted?: readonly AssetCard[];
  deliver(
    kind: AssetKind,
    id: string,
    options?: DeliveryOptions
  ): Promise<AssetDelivery | undefined>;
}

export interface AssetSearchQuery {
  readonly query?: string;
  readonly kind?: AssetKind;
  readonly limit?: number;
  readonly cursor?: string;
}

export interface AssetSearchHit {
  readonly card: AssetCard;
  readonly score: number;
}

export interface AssetSearchResult {
  readonly total: number;
  readonly hits: readonly AssetSearchHit[];
  readonly offset: number;
  readonly nextCursor?: string;
  /** Number of assets per kind in the whole shelf, for the "what exists" overview. */
  readonly shelf: Readonly<Record<AssetKind, number>>;
}
