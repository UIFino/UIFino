import {
  AI_TOOL_NAMES,
  type AssetCard,
  type AssetCatalog,
  type AssetDelivery,
  type DeliveryOptions,
  lookupAsset
} from "@/core/ai-delivery";
import { errorResult, type JsonObject, type McpToolAnnotations, type McpToolResult } from "../types";

export interface LoadedImage {
  /** Base64 without a data: prefix. */
  readonly data: string;
  readonly mimeType: string;
  readonly bytes: number;
}

/** What the transport layer provides to tools. */
export interface AiToolContext {
  readonly catalog: AssetCatalog;
  /** Reads a site-relative image; resolves to undefined when it cannot be loaded. */
  loadImage(path: string): Promise<LoadedImage | undefined>;
}

/** Every tool only reads the fixed UIFino shelf. */
export const READ_ONLY_ANNOTATIONS: McpToolAnnotations = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false
};

export const REF_PROPERTY = {
  type: "string",
  description:
    'Asset ref from search_assets, e.g. "brand/stripe", "style/hairline-grid", "template/kestrel-agent-marketing".'
} as const;

/**
 * Options shared by the tools that compile an asset. Keys that do not apply to
 * a kind are ignored. Videos and components take none: a video is a reference
 * to copy and a component follows the project's own shadcn theme.
 */
export const DELIVERY_OPTION_PROPERTIES = {
  skin: {
    type: "string",
    description:
      'Templates only: brand or style id to re-skin the template with, e.g. "vercel" or "hairline-grid".'
  },
  radius: {
    type: "integer",
    enum: [0, 4, 8, 12, 16],
    description: "Styles only: corner radius in px baked into the CSS variables."
  }
} as const;

function stringOf(value: unknown): string | undefined {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
}

export function readString(args: JsonObject, key: string): string | undefined {
  return stringOf(args[key]);
}

export function readInteger(args: JsonObject, key: string): number | undefined {
  const value = args[key];
  if (typeof value === "number" && Number.isFinite(value)) {
    return Math.floor(value);
  }
  if (typeof value === "string" && /^\d+$/.test(value.trim())) {
    return Number(value.trim());
  }
  return undefined;
}

export function readDeliveryOptions(args: JsonObject): DeliveryOptions {
  const skin = readString(args, "skin");
  const radius = readInteger(args, "radius");
  return {
    ...(skin ? { skin } : {}),
    ...(radius !== undefined ? { radius } : {})
  };
}

export type ResolvedCard =
  | { readonly ok: true; readonly card: AssetCard }
  | { readonly ok: false; readonly result: McpToolResult };

/** Turns the `ref` argument into one card, or into an error the model can act on. */
export function resolveCard(context: AiToolContext, args: JsonObject): ResolvedCard {
  const ref = readString(args, "ref");
  if (!ref) {
    return {
      ok: false,
      result: errorResult(
        `Missing "ref". Call ${AI_TOOL_NAMES.search} first and pass one of the returned refs, e.g. "brand/stripe".`
      )
    };
  }

  const lookup = lookupAsset([...context.catalog.cards, ...(context.catalog.delisted ?? [])], ref);
  if (lookup.status === "found") {
    return { ok: true, card: lookup.card };
  }
  if (lookup.status === "ambiguous") {
    const options = lookup.candidates.map((card) => `"${card.ref}"`).join(", ");
    return {
      ok: false,
      result: errorResult(`"${ref}" matches more than one asset. Use one of: ${options}.`)
    };
  }
  const suggestions = lookup.suggestions.map((card) => `"${card.ref}"`).join(", ");
  return {
    ok: false,
    result: errorResult(
      suggestions
        ? `No asset "${ref}". Did you mean ${suggestions}?`
        : `No asset "${ref}". Call ${AI_TOOL_NAMES.search} to find valid refs.`
    )
  };
}

export type ResolvedDelivery =
  | { readonly ok: true; readonly delivery: AssetDelivery }
  | { readonly ok: false; readonly result: McpToolResult };

/** Resolves the `ref` argument and compiles the asset with the options in the same arguments. */
export async function resolveDelivery(
  context: AiToolContext,
  args: JsonObject
): Promise<ResolvedDelivery> {
  const resolved = resolveCard(context, args);
  if (!resolved.ok) {
    return resolved;
  }
  const { card } = resolved;
  const delivery = await context.catalog.deliver(card.kind, card.id, readDeliveryOptions(args));
  if (!delivery) {
    return { ok: false, result: errorResult(`"${card.ref}" could not be compiled.`) };
  }
  return { ok: true, delivery };
}
