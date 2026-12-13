import { absoluteUrl, AI_TOOL_NAMES, formatBytes } from "@/core/ai-delivery";
import { errorResult, type McpToolDefinition } from "../types";
import {
  type AiToolContext,
  READ_ONLY_ANNOTATIONS,
  readString,
  REF_PROPERTY,
  resolveCard
} from "./shared";

/** Larger images are linked instead of inlined: base64 adds a third on top of this. */
export const MAX_INLINE_IMAGE_BYTES = 260_000;

export const getPreviewImageTool: McpToolDefinition<AiToolContext> = {
  name: AI_TOOL_NAMES.preview,
  title: "Look at a UIFino asset",
  description: `Return a screenshot of an asset as an image, so you can see the real layout, density and color balance before writing code. A website brand returns its home page and an app brand its App Store screens; styles, components, templates and videos return their cover. Many offer more views (app screens, route pages, video beats) listed by ${AI_TOOL_NAMES.get}. Use it when a text spec is not enough to judge the look.`,
  inputSchema: {
    type: "object",
    properties: {
      ref: REF_PROPERTY,
      preview: {
        type: "string",
        description:
          'Which image, by the id listed under "Preview images" in get_asset, e.g. "cover" or "route-pricing". Defaults to the first one.'
      }
    },
    required: ["ref"],
    additionalProperties: false
  },
  annotations: READ_ONLY_ANNOTATIONS,
  async execute(args, context) {
    const resolved = resolveCard(context, args);
    if (!resolved.ok) {
      return resolved.result;
    }
    const { card } = resolved;
    if (card.previews.length === 0) {
      return errorResult(
        `"${card.ref}" has no preview image yet. Its page shows a live render: ${absoluteUrl(`/en${card.pagePath}`)}`
      );
    }

    const requested = readString(args, "preview");
    const preview = requested
      ? card.previews.find((candidate) => candidate.id === requested)
      : card.previews[0];
    if (!preview) {
      const available = card.previews.map((candidate) => `"${candidate.id}"`).join(", ");
      return errorResult(`"${card.ref}" has no preview "${requested}". Available: ${available}.`);
    }

    const url = absoluteUrl(preview.path);
    if (preview.bytes !== undefined && preview.bytes > MAX_INLINE_IMAGE_BYTES) {
      return errorResult(`This image is ${formatBytes(preview.bytes)}, too large to inline. Open it at ${url}`);
    }
    const image = await context.loadImage(preview.path);
    if (!image) {
      return errorResult(`The image could not be loaded right now. Open it at ${url}`);
    }
    if (image.bytes > MAX_INLINE_IMAGE_BYTES) {
      return errorResult(`This image is ${formatBytes(image.bytes)}, too large to inline. Open it at ${url}`);
    }

    const others = card.previews
      .filter((candidate) => candidate.id !== preview.id)
      .map((candidate) => `"${candidate.id}"`)
      .join(", ");
    return {
      content: [
        { type: "image", data: image.data, mimeType: image.mimeType },
        {
          type: "text",
          text: `${preview.label} (${card.ref}). Source: ${url}${others ? `\nOther previews of this asset: ${others}.` : ""}`
        }
      ]
    };
  }
};
