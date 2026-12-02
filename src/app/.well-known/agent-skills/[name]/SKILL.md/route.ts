import { buildSkillMarkdown, SKILL_NAME } from "@/core/ai-delivery";
import { notFoundTextResponse, textFileResponse } from "@/lib/seo/responses";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ name: SKILL_NAME }];
}

/** The skill file itself, at the URL the discovery index points to. */
export async function GET(
  _request: Request,
  context: { readonly params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  return name === SKILL_NAME
    ? textFileResponse(buildSkillMarkdown(), "text/markdown")
    : notFoundTextResponse("Unknown skill.");
}
