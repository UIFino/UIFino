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
    'Asset ref from search_assets, e.g. "brand/stripe", "style/hairline-grid", "component/kpi-strip", "template/kestrel-agent-marketing".'
} as const;

/** Options shared by the tools that compile an asset. Keys that do not apply to a kind are ignored. */
export const DELIVERY_OPTION_PROPERTIES = {
  skin: {
    type: "string",
    description:
      'Brand or style id to re-skin a template or video with, e.g. "vercel" or "hairline-grid". Components follow the project theme and ignore it.'
  },
  radius: {
    type: "integer",
    enum: [0, 4, 8, 12, 16],
    description: "Corner radius in px baked into a style's CSS variables."
  },
  mode: { type: "string", enum: ["dark", "light"], description: "Color mode of a video." },
  format: {
    type: "string",
    enum: ["native", "hyperframes", "remotion"],
    description: "Video project flavour."
  },
  aspect: { type: "string", enum: ["16:9", "9:16", "1:1"], description: "Video aspect ratio." },
  locale: { type: "string", enum: ["en", "zh"], description: "Language of a video's default copy." },
  slots: {
    type: "object",
    additionalProperties: { type: "string" },
    description: "Video text slot overrides, slot key to text."
  },
  params: {
    type: "object",
    additionalProperties: { type: "number" },
    description: "Video motion parameter overrides, parameter key to number."
  }
} as const;

function stringOf(value: unknown): string | undefined {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
}

function recordOf<T>(value: unknown, guard: (entry: unknown) => entry is T): Record<string, T> | undefined {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return undefined;
  }
  const picked: Record<string, T> = {};
  for (const [key, entry] of Object.entries(value)) {
    if (guard(entry)) {
      picked[key] = entry;
    }
  }
  return picked;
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
  const radius = readInteger(args, "radius");
  const slots = recordOf(args.slots, (entry): entry is string => typeof entry === "string");
  const params = recordOf(
    args.params,
    (entry): entry is number => typeof entry === "number" && Number.isFinite(entry)
  );
  const skin = readString(args, "skin");
  const mode = readString(args, "mode");
  const format = readString(args, "format");
  const aspect = readString(args, "aspect");
  const locale = readString(args, "locale");
  return {
    ...(skin ? { skin } : {}),
    ...(radius !== undefined ? { radius } : {}),
    ...(mode ? { mode } : {}),
    ...(format ? { format } : {}),
    ...(aspect ? { aspect } : {}),
    ...(locale ? { locale } : {}),
    ...(slots ? { slots } : {}),
    ...(params ? { params } : {})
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

  const lookup = lookupAsset(context.catalog.cards, ref);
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
