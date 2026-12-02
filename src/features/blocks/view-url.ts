import type { DensityMode, RadiusStop, ThemeMode } from "@/core/tokens";
import type { BlockLang } from "@/registry/blocks";

export interface BlockViewParams {
  readonly example?: string;
  readonly skin?: string;
  readonly mode?: ThemeMode;
  readonly radius?: RadiusStop;
  readonly density?: DensityMode;
  readonly lang?: BlockLang;
}

/** URL of the bare preview document for a block example (the iframe target). */
export function blockViewUrl(name: string, params: BlockViewParams = {}): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") query.set(key, String(value));
  }
  const qs = query.toString();
  return `/view/${encodeURIComponent(name)}${qs ? `?${qs}` : ""}`;
}
