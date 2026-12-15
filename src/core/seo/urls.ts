import { SITE_ORIGIN } from "@/core/site";
import { SEO_LOCALES, type SeoLocale } from "./types";

export const DEFAULT_SEO_LOCALE: SeoLocale = "zh";

/** Locale whose page `x-default` points at. */
export const X_DEFAULT_LOCALE: SeoLocale = "en";

/** hreflang code per route locale; zh pages are Simplified Chinese (mainland). */
export const HREFLANG_BY_LOCALE: Readonly<Record<SeoLocale, string>> = {
  zh: "zh-CN",
  en: "en"
};

/** Open Graph locale code per route locale. */
export const OG_LOCALE_BY_LOCALE: Readonly<Record<SeoLocale, string>> = {
  zh: "zh_CN",
  en: "en_US"
};

export function isSeoLocale(value: string): value is SeoLocale {
  return (SEO_LOCALES as readonly string[]).includes(value);
}

/** Narrows an arbitrary route param to a supported locale, falling back to the default. */
export function toSeoLocale(value: string): SeoLocale {
  return isSeoLocale(value) ? value : DEFAULT_SEO_LOCALE;
}

/**
 * Normalizes a site path: drops query string and hash, guarantees a leading
 * slash and strips trailing slashes. Query parameters never take part in a
 * canonical URL because they only encode UI state (tabs, themes, filters).
 */
export function normalizeSitePath(path: string): string {
  const withoutQuery = path.split(/[?#]/)[0] ?? "";
  const trimmed = withoutQuery.replace(/\/+$/, "");
  if (trimmed === "") {
    return "/";
  }
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

export function localizeSitePath(locale: SeoLocale, path: string): string {
  const normalized = normalizeSitePath(path);
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function toAbsoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) {
    return path;
  }
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildCanonicalUrl(locale: SeoLocale, path: string): string {
  return toAbsoluteUrl(localizeSitePath(locale, path));
}

/**
 * hreflang map for one page: every locale version plus `x-default`, which
 * points at the English page. It must be a real 200 page: an unprefixed URL
 * redirects, and Google then picked it as the canonical of the /zh/ page.
 */
export function buildHreflangAlternates(path: string): Readonly<Record<string, string>> {
  const normalized = normalizeSitePath(path);
  const languages: Record<string, string> = {};
  for (const locale of SEO_LOCALES) {
    languages[HREFLANG_BY_LOCALE[locale]] = buildCanonicalUrl(locale, normalized);
  }
  languages["x-default"] = buildCanonicalUrl(X_DEFAULT_LOCALE, normalized);
  return languages;
}

export function segmentsToPath(segments: readonly string[]): string {
  return segments.length === 0 ? "/" : `/${segments.join("/")}`;
}
