import { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { resolveAcceptLanguage } from "./core/i18n/accept-language";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

/**
 * Requests without an `Accept-Language` header (search crawlers) are treated
 * as English, matching the `x-default` hreflang target. A locale cookie or a
 * real header still wins, and the product default language stays Chinese.
 */
export default function middleware(request: NextRequest) {
  const current = request.headers.get("accept-language");
  const resolved = resolveAcceptLanguage(current);
  if (resolved === current) {
    return handleI18nRouting(request);
  }
  const headers = new Headers(request.headers);
  headers.set("accept-language", resolved);
  return handleI18nRouting(new NextRequest(request, { headers }));
}

export const config = {
  matcher: ["/", "/(zh|en)/:path*", "/((?!api|r|view|_next|_vercel|apple-icon|.*\\..*).*)"]
};
