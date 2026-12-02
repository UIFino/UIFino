import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: ["/", "/(zh|en)/:path*", "/((?!api|r|view|_next|_vercel|apple-icon|.*\\..*).*)"]
};
