import { AI_TOOL_NAMES, ASSET_KINDS, type AssetKind } from "@/core/ai-delivery";
import { BLOCKS_LISTED } from "@/registry/blocks/shelf";

export const SANDBOX_TOOLS = [
  AI_TOOL_NAMES.search,
  AI_TOOL_NAMES.get,
  AI_TOOL_NAMES.preview,
  AI_TOOL_NAMES.rules
] as const;

export type SandboxTool = (typeof SANDBOX_TOOLS)[number];

export const EXAMPLE_REFS = ["style/hairline-grid", "template/kestrel-agent-marketing"] as const;

/** Kinds offered in the search filter: only those on the shelf. */
export const SANDBOX_KINDS: readonly AssetKind[] = ASSET_KINDS.filter(
  (kind) => kind !== "component" || BLOCKS_LISTED
);

export const DEFAULT_REF = "brand/stripe";

export type KindFilter = AssetKind | "all";

export interface SandboxInput {
  readonly query: string;
  readonly kind: KindFilter;
  readonly ref: string;
}

export function takesRef(tool: SandboxTool): boolean {
  return tool === AI_TOOL_NAMES.get || tool === AI_TOOL_NAMES.preview;
}

export function buildArguments(
  tool: SandboxTool,
  input: SandboxInput
): Readonly<Record<string, unknown>> {
  if (tool === AI_TOOL_NAMES.search) {
    return input.kind === "all" ? { query: input.query } : { query: input.query, kind: input.kind };
  }
  if (takesRef(tool)) return { ref: input.ref };
  return {};
}
