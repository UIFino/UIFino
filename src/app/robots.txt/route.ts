import { buildRobotsTxt } from "@/core/seo";
import { textFileResponse } from "@/lib/seo/responses";

/**
 * `/robots.txt` as a route handler (instead of `app/robots.ts`) because the
 * metadata API cannot emit the `Content-Signal` directive.
 */
export function GET() {
  return textFileResponse(buildRobotsTxt(), "text/plain");
}
