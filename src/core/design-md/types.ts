import type { BrandSkinContract, ThemeMode } from "@/core/tokens";

export type CatalogPlatformKind = "website" | "app";
export type CatalogDomainCategory =
  | "AI & LLM"
  | "DevTools"
  | "Infra"
  | "Productivity"
  | "Enterprise"
  | "Security"
  | "Fintech"
  | "Crypto"
  | "Design"
  | "Content & Community"
  | "Media"
  | "Commerce"
  | "Hardware"
  | "Consumer & Travel"
  | "Health"
  | "Education";

export const CATALOG_DOMAIN_CATEGORIES: readonly CatalogDomainCategory[] = [
  "AI & LLM",
  "DevTools",
  "Infra",
  "Productivity",
  "Enterprise",
  "Security",
  "Fintech",
  "Crypto",
  "Design",
  "Content & Community",
  "Media",
  "Commerce",
  "Hardware",
  "Consumer & Travel",
  "Health",
  "Education"
];

/**
 * Preserves canonical domain ordering while keeping only domains that currently
 * contain at least one registered catalog item.
 */
export function filterActiveCatalogDomains(
  items: readonly { readonly category: CatalogDomainCategory }[],
  orderedDomains: readonly CatalogDomainCategory[] = CATALOG_DOMAIN_CATEGORIES
): readonly CatalogDomainCategory[] {
  const present = new Set<CatalogDomainCategory>(items.map((item) => item.category));
  return orderedDomains.filter((domain) => present.has(domain));
}

export interface CatalogPercentBounds {
  readonly topPct: number;
  readonly heightPct: number;
}

export interface CatalogPageSectionAnatomy {
  readonly index: string;
  readonly nameZh: string;
  readonly nameEn: string;
  readonly layoutZh: string;
  readonly layoutEn: string;
  readonly noteZh: string;
  readonly noteEn: string;
  readonly bounds?: {
    readonly desktop: CatalogPercentBounds;
    readonly mobile: CatalogPercentBounds;
  };
}

export interface CatalogPageCapture {
  readonly id: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly path: string;
  readonly url: string;
  readonly desktopImg: string;
  readonly mobileImg: string;
  readonly anatomy: readonly CatalogPageSectionAnatomy[];
}

export interface CatalogSectionSlice {
  readonly id: string;
  readonly index: string;
  readonly nameZh: string;
  readonly nameEn: string;
  readonly selector: string;
  readonly bbox: string;
  readonly img: string;
  readonly noteZh: string;
  readonly noteEn: string;
}

export interface CatalogMeasuredColor {
  readonly roleZh: string;
  readonly roleEn: string;
  readonly cssVar: string;
  readonly hex: string;
  readonly share: string;
}

export interface CatalogMeasuredType {
  readonly level: string;
  readonly detectedFamily: string;
  readonly freeAlternative: string;
  readonly size: string;
  readonly weight: string;
  readonly lineHeight: string;
  readonly tracking: string;
  readonly cssSnippet: string;
}

export interface CatalogMeasuredGeometry {
  readonly targetZh: string;
  readonly targetEn: string;
  readonly radius: string;
  readonly border: string;
  readonly shadow: string;
  readonly extra?: string;
  readonly cssSnippet: string;
}

export interface CatalogHoverDiff {
  readonly targetZh: string;
  readonly targetEn: string;
  readonly restBg: string;
  readonly restBorder: string;
  readonly restColor: string;
  readonly hoverBg: string;
  readonly hoverBorder: string;
  readonly hoverColor: string;
  readonly transition: string;
  readonly cssSnippet: string;
}

export interface CatalogScrapedData {
  readonly capturedAt: string;
  readonly containerMaxWidth: string;
  readonly pages: readonly CatalogPageCapture[];
  readonly sections: readonly CatalogSectionSlice[];
  readonly measuredColors: readonly CatalogMeasuredColor[];
  readonly measuredTypography: readonly CatalogMeasuredType[];
  readonly measuredGeometry: readonly CatalogMeasuredGeometry[];
  readonly hoverDiffs: readonly CatalogHoverDiff[];
}

export type CatalogAppScreenType =
  | "home"
  | "list"
  | "detail"
  | "search"
  | "compose"
  | "sheet"
  | "dashboard"
  | "calendar"
  | "map"
  | "chat"
  | "activity"
  | "media"
  | "profile"
  | "settings"
  | "onboarding"
  | "auth"
  | "paywall"
  | "empty"
  | "widget";

/** Ordered the way a person moves through an app, so grouped screens read as a journey. */
export const CATALOG_APP_SCREEN_TYPES: readonly CatalogAppScreenType[] = [
  "onboarding",
  "auth",
  "home",
  "dashboard",
  "list",
  "calendar",
  "detail",
  "map",
  "chat",
  "activity",
  "media",
  "compose",
  "sheet",
  "search",
  "profile",
  "settings",
  "paywall",
  "empty",
  "widget"
];

export interface CatalogAppScreen {
  readonly id: string;
  readonly type: CatalogAppScreenType;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly img: string;
  readonly width: number;
  readonly height: number;
  readonly theme: ThemeMode;
  /** The store asset cut the screen off, so only the top part is shown. */
  readonly partial: boolean;
  readonly source: "store-screenshot" | "store-preview-video";
}

export interface CatalogAppScreenSet {
  readonly capturedAt: string;
  readonly storeUrl: string;
  readonly developer: string;
  readonly coverScreenId: string;
  readonly screens: readonly CatalogAppScreen[];
}

export interface CatalogAppCapture extends CatalogAppScreenSet {
  /** Device width in points that pixel measurements were converted against. */
  readonly ptWidth: number;
  /** Themes seen in the screens; the other palette is derived, not measured. */
  readonly measuredThemes: readonly ThemeMode[];
  readonly measuredColors: readonly CatalogMeasuredColor[];
  readonly measuredTypography: readonly CatalogMeasuredType[];
  readonly measuredGeometry: readonly CatalogMeasuredGeometry[];
}

export interface CatalogBrandSpec extends BrandSkinContract {
  readonly slug: string;
  readonly siteUrl?: string;
  readonly kind: CatalogPlatformKind;
  readonly defaultTheme?: ThemeMode;
  readonly coverImg?: string;
  readonly logoSvg?: string;
  readonly logoUrl?: string;
  readonly platformLabel: string;
  readonly category: CatalogDomainCategory;
  readonly tags: readonly string[];
  readonly shortTagsZh?: readonly string[];
  readonly shortTagsEn?: readonly string[];
  readonly goodForZh?: readonly string[];
  readonly goodForEn?: readonly string[];
  readonly notForZh?: readonly string[];
  readonly notForEn?: readonly string[];
  readonly summaryZh: string;
  readonly summaryEn: string;
  readonly openFontAlt?: string;
  readonly radiusScale: readonly string[];
  readonly defaultRadius: string;
  readonly spacingScale: readonly number[];
  readonly archetype: string;
  readonly ctaLabel: string;
  readonly rules: readonly string[];
  readonly rulesZh?: readonly string[];
  readonly antiAiRulesEn?: readonly string[];
  readonly antiAiRulesZh?: readonly string[];
  readonly scraped?: CatalogScrapedData;
  readonly appCapture?: CatalogAppCapture;
}
