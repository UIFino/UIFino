import { ImageResponse } from "next/og";
import { SOCIAL_CARD_SIZE, SocialCard } from "@/components/seo/social-card";
import { parseSocialCardSegments } from "@/core/seo";
import { notFoundTextResponse, SOCIAL_CARD_CACHE_CONTROL } from "@/lib/seo/responses";
import { getSeoPage } from "@/registry/seo";

/**
 * Open Graph card for any public page: `/og/home.png`, `/og/styles.png`,
 * `/og/components/hero/hero-split-cli.png`. The `.png` suffix lets the CDN
 * cache it like a static image.
 */
export async function GET(
  _request: Request,
  context: { readonly params: Promise<{ segments: string[] }> }
) {
  const { segments: rawSegments } = await context.params;
  const segments = parseSocialCardSegments(rawSegments);
  const page = segments ? getSeoPage("en", segments) : undefined;
  if (!page) {
    return notFoundTextResponse("Unknown social card.");
  }

  return new ImageResponse(<SocialCard copy={page.card} />, {
    ...SOCIAL_CARD_SIZE,
    headers: { "Cache-Control": SOCIAL_CARD_CACHE_CONTROL }
  });
}
