/**
 * Language assumed for visitors that send no `Accept-Language` header, which
 * is how search crawlers fetch pages. It matches the `x-default` hreflang
 * target (the English page), so a crawler sees the same page whether it
 * follows the unprefixed URL or the hreflang annotation.
 */
export const NO_HEADER_ACCEPT_LANGUAGE = "en";

/** Returns the header value the locale negotiation should see. */
export function resolveAcceptLanguage(value: string | null): string {
  const trimmed = value?.trim() ?? "";
  return trimmed === "" ? NO_HEADER_ACCEPT_LANGUAGE : trimmed;
}
