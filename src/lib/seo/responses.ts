/**
 * Edge caching for machine-readable SEO files: browsers keep them for an hour,
 * the CDN for a day, and a stale copy may be served while revalidating.
 */
export const SEO_FILE_CACHE_CONTROL =
  "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400";

/** Social card images only change on deploy; let the CDN hold them for a week. */
export const SOCIAL_CARD_CACHE_CONTROL =
  "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400";

export function textFileResponse(
  body: string,
  contentType: string,
  extraHeaders: Readonly<Record<string, string>> = {}
): Response {
  return new Response(body, {
    headers: {
      "Content-Type": `${contentType}; charset=utf-8`,
      "Cache-Control": SEO_FILE_CACHE_CONTROL,
      "Access-Control-Allow-Origin": "*",
      ...extraHeaders
    }
  });
}

export function notFoundTextResponse(message: string): Response {
  return new Response(message, {
    status: 404,
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
