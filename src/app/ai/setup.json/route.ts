import { buildSetupManifest } from "@/core/ai-delivery";
import { SEO_FILE_CACHE_CONTROL } from "@/lib/seo/responses";

export const dynamic = "force-static";

/** `/ai/setup.json`: the client and skill manifest the CLI applies to a project. */
export function GET() {
  return Response.json(buildSetupManifest(), {
    headers: {
      "Cache-Control": SEO_FILE_CACHE_CONTROL,
      "Access-Control-Allow-Origin": "*"
    }
  });
}
