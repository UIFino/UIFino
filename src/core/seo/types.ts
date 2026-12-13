/**
 * Data contracts for the SEO / AEO engine.
 *
 * The registry layer flattens every channel and asset into a `SeoContentIndex`;
 * all outputs (page metadata, social cards, JSON-LD, sitemap, llms.txt) are pure
 * functions of that index, so a newly registered asset is exposed everywhere
 * without touching SEO code.
 */

export const SEO_LOCALES = ["zh", "en"] as const;
export type SeoLocale = (typeof SEO_LOCALES)[number];

export type SeoChannelId =
  "catalog" | "styles" | "components" | "templates" | "videos" | "tools" | "mcp";

/** schema.org type emitted for a detail page. */
export type SeoSchemaType =
  "TechArticle" | "CreativeWork" | "SoftwareSourceCode" | "WebApplication" | "WebPage";

/** Bilingual title + description pair for a fixed page (home or channel index). */
export interface SeoPageCopy {
  readonly titleZh: string;
  readonly titleEn: string;
  readonly descZh: string;
  readonly descEn: string;
}

/** Home page copy plus the English texts used outside HTML (social card, llms.txt). */
export interface SeoSiteCopy extends SeoPageCopy {
  readonly cardTitleEn: string;
  /** One-paragraph English summary quoted at the top of llms.txt. */
  readonly aboutEn: string;
}

/** Title patterns for detail pages; `{name}` is replaced with the asset name. */
export interface SeoTitlePattern {
  readonly zh: string;
  readonly en: string;
}

export interface SeoChannelEntry extends SeoPageCopy {
  readonly id: SeoChannelId;
  /** Short channel label used in breadcrumbs and social card kickers. */
  readonly nameZh: string;
  readonly nameEn: string;
  /** Title pattern for this channel's detail pages. */
  readonly detailTitle: SeoTitlePattern;
  /** Title pattern for second-level group pages (component categories). */
  readonly groupTitle?: SeoTitlePattern;
  /** schema.org type of this channel's detail pages. */
  readonly detailSchema: SeoSchemaType;
  /**
   * Delisted channel: its pages still resolve (old links keep working) but are
   * marked noindex and left out of the sitemap, llms.txt and the home page's
   * channel list.
   */
  readonly unlisted?: boolean;
}

export interface SeoAssetEntry {
  /** URL segment of the asset inside its channel. */
  readonly id: string;
  readonly nameZh: string;
  readonly nameEn: string;
  readonly summaryZh: string;
  readonly summaryEn: string;
  /** Page title overriding the channel's detail title pattern. */
  readonly titleZh?: string;
  readonly titleEn?: string;
  /** Optional hex accent used to tint the generated social card. */
  readonly accent?: string;
  /** Landscape (~16:10) cover image path per locale, used as the Open Graph image. */
  readonly coverZh?: string;
  readonly coverEn?: string;
  /** Raw Markdown twin path (served under `/md/`), when the asset has one. */
  readonly markdownPath?: string;
  readonly keywords?: readonly string[];
  /** Structured-data type for this asset when it differs from the channel's detail type. */
  readonly schemaType?: SeoSchemaType;
}

export interface SeoComponentCategoryEntry extends SeoAssetEntry {
  readonly items: readonly SeoAssetEntry[];
}

/** A tool page; generators list their non-default presets as child pages at `/tools/{tool}/{preset}`. */
export interface SeoToolEntry extends SeoAssetEntry {
  readonly items?: readonly SeoAssetEntry[];
}

export interface SeoContentIndex {
  readonly home: SeoSiteCopy;
  readonly channels: readonly SeoChannelEntry[];
  readonly catalog: readonly SeoAssetEntry[];
  readonly styles: readonly SeoAssetEntry[];
  readonly components: readonly SeoComponentCategoryEntry[];
  readonly templates: readonly SeoAssetEntry[];
  readonly videos: readonly SeoAssetEntry[];
  readonly studios: readonly SeoToolEntry[];
}

export interface SeoImage {
  /** Absolute URL. */
  readonly url: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

/** English copy painted onto a generated 1200×630 social card. */
export interface SeoCardCopy {
  /** Channel label shown top-right; empty on home and channel cards. */
  readonly kicker: string;
  readonly title: string;
  readonly subtitle: string;
  readonly accent?: string;
}

export interface SeoLink {
  readonly name: string;
  /** Unlocalized site path, e.g. `/catalog/stripe`. */
  readonly path: string;
}

export type SeoPageKind = "home" | "channel" | "detail";

/** Everything needed to describe one public page to search engines and AI agents. */
export interface SeoPageDescriptor {
  readonly locale: SeoLocale;
  readonly kind: SeoPageKind;
  readonly channelId?: SeoChannelId;
  /** Unlocalized path, e.g. `/catalog/stripe`; `/` for home. */
  readonly path: string;
  /** Route segments after the locale, used to address the social card. */
  readonly segments: readonly string[];
  readonly title: string;
  /** Home uses the title verbatim; other pages get the ` | UIFino` suffix. */
  readonly absoluteTitle: boolean;
  /** Already trimmed to a search-snippet friendly length. */
  readonly description: string;
  readonly image: SeoImage;
  readonly card: SeoCardCopy;
  readonly markdownPath?: string;
  readonly keywords?: readonly string[];
  readonly schemaType: SeoSchemaType | "WebSite" | "CollectionPage";
  readonly breadcrumbs: readonly SeoLink[];
  /** Child pages listed on a channel index (emitted as a schema.org ItemList). */
  readonly listItems: readonly SeoLink[];
  /** The page belongs to a delisted channel and must stay out of search results. */
  readonly noindex?: boolean;
}

/** A raw Markdown document served under `/md/` and concatenated into llms-full.txt. */
export interface SeoMarkdownDocument {
  readonly title: string;
  /** Unlocalized HTML page path the Markdown mirrors. */
  readonly pagePath: string;
  readonly markdownPath: string;
  readonly markdown: string;
}

export type SitemapChangeFrequency = "daily" | "weekly" | "monthly";

export interface SeoSitemapEntry {
  /** Absolute localized URL. */
  readonly url: string;
  readonly changeFrequency: SitemapChangeFrequency;
  readonly priority: number;
  /** hreflang → absolute URL, including `x-default`. */
  readonly languages: Readonly<Record<string, string>>;
}
