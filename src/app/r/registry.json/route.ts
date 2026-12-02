import { buildShadcnRegistryIndex } from "@/registry/ai/shadcn-registry";
import { SEO_FILE_CACHE_CONTROL } from "@/lib/seo/responses";

export const dynamic = "force-static";

/** shadcn registry index. It only changes on deploy, so it is generated once at build time. */
export function GET() {
  return Response.json(buildShadcnRegistryIndex(), {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": SEO_FILE_CACHE_CONTROL
    }
  });
}
