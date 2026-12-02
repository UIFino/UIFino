import type { SeoLocale } from "./types";

/**
 * Snippet length budget per locale. Search engines truncate by pixel width;
 * CJK glyphs are roughly twice as wide as Latin ones, hence the lower zh limit.
 */
const DESCRIPTION_LIMIT: Readonly<Record<SeoLocale, number>> = {
  zh: 90,
  en: 160
};

const TRAILING_PUNCTUATION = /[\s,.;:!?，。；：、！？·—–-]+$/u;

/** Collapses whitespace and trims text to a search-snippet friendly length. */
export function toMetaDescription(text: string, locale: SeoLocale): string {
  return truncateText(text, DESCRIPTION_LIMIT[locale], locale === "en");
}

/**
 * Truncates text to at most `limit` characters (code points), appending an
 * ellipsis when cut. With `wordBoundary`, avoids cutting a Latin word in half
 * unless that would discard more than 40% of the budget.
 */
export function truncateText(text: string, limit: number, wordBoundary: boolean): string {
  const collapsed = text.replace(/\s+/g, " ").trim();
  const chars = [...collapsed];
  if (chars.length <= limit) {
    return collapsed;
  }

  let head = chars.slice(0, Math.max(1, limit - 1)).join("");
  if (wordBoundary) {
    const lastSpace = head.lastIndexOf(" ");
    if (lastSpace > limit * 0.6) {
      head = head.slice(0, lastSpace);
    }
  }
  return `${head.replace(TRAILING_PUNCTUATION, "")}…`;
}

/** Replaces `{key}` placeholders in a title pattern. */
export function formatSeoPattern(pattern: string, vars: Readonly<Record<string, string>>): string {
  return pattern.replace(/\{(\w+)\}/g, (match, key: string) => vars[key] ?? match);
}
