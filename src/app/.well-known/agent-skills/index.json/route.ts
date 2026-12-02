import {
  buildSkillMarkdown,
  SKILL_DESCRIPTION,
  SKILL_FILE_PATH,
  SKILL_NAME
} from "@/core/ai-delivery";
import { SEO_FILE_CACHE_CONTROL } from "@/lib/seo/responses";

export const dynamic = "force-static";

const DISCOVERY_SCHEMA = "https://schemas.agentskills.io/discovery/0.2.0/schema.json";

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/**
 * Agent Skills discovery index (draft RFC 0.2.0). It lets skill installers take
 * the site's own domain as the source: `npx skills add https://uifino.com`.
 */
export async function GET() {
  return Response.json(
    {
      $schema: DISCOVERY_SCHEMA,
      skills: [
        {
          name: SKILL_NAME,
          type: "skill-md",
          description: SKILL_DESCRIPTION,
          url: SKILL_FILE_PATH,
          digest: `sha256:${await sha256Hex(buildSkillMarkdown())}`
        }
      ]
    },
    {
      headers: {
        "Cache-Control": SEO_FILE_CACHE_CONTROL,
        "Access-Control-Allow-Origin": "*"
      }
    }
  );
}
