import { buildRegistryItemUrl, SITE_ORIGIN } from "@/core/site";
import type { AssetKind } from "./types";

/**
 * Links and prompts behind the "copy for AI / open in ..." control on asset
 * pages. Every action hands the assistant the asset's Markdown twin instead of
 * the HTML page, because that is the version written for a model to read.
 */

const MARKDOWN_CHANNEL: Readonly<Record<AssetKind, string>> = {
  brand: "catalog",
  style: "styles",
  component: "components",
  template: "templates",
  video: "videos"
};

const REGISTRY_PREFIX: Readonly<Record<AssetKind, string>> = {
  brand: "design-",
  style: "style-",
  component: "",
  template: "tpl-",
  video: "vid-"
};

const PROMPT_TASK: Readonly<Record<AssetKind, string>> = {
  brand: "Use it as the design system for the UI I ask for next: follow its tokens and rules, do not copy its logo or text.",
  style: "Use it as the design system for the UI I ask for next.",
  component: "Add this component to my project and adapt its content to my product.",
  template: "Start my project from this template and adapt its content to my product.",
  video: "Reproduce this video with HyperFrames from its beat sheet and prompt, replacing the copy with my product's."
};

/** Hosts that accept a prefilled prompt cap the URL length; stay well below the smallest cap. */
const MAX_PROMPT_LENGTH = 1800;

export function markdownPathOf(kind: AssetKind, id: string): string {
  return `/md/${MARKDOWN_CHANNEL[kind]}/${id}.md`;
}

export function registryNameOf(kind: AssetKind, id: string): string {
  return `${REGISTRY_PREFIX[kind]}${id}`;
}

export interface AiActionTarget {
  readonly kind: AssetKind;
  readonly id: string;
  readonly name: string;
  /** Overrides the default registry item name, e.g. `blocks/kpi-strip`. */
  readonly registryName?: string;
}

export function buildAssetPrompt(target: AiActionTarget): string {
  const markdownUrl = `${SITE_ORIGIN}${markdownPathOf(target.kind, target.id)}`;
  return `Read ${markdownUrl} (${target.name} on UIFino). ${PROMPT_TASK[target.kind]}`.slice(
    0,
    MAX_PROMPT_LENGTH
  );
}

export type AiActionHostId = "chatgpt" | "claude" | "grok-build" | "v0";

export interface AiActionLink {
  readonly id: AiActionHostId;
  readonly name: string;
  readonly href: string;
}

/** v0 imports shadcn registry items, and only ones without theme variables. */
const V0_KINDS: readonly AssetKind[] = ["component", "template"];

export function buildAiActionLinks(target: AiActionTarget): readonly AiActionLink[] {
  const prompt = encodeURIComponent(buildAssetPrompt(target));
  const links: AiActionLink[] = [
    { id: "chatgpt", name: "ChatGPT", href: `https://chatgpt.com/?q=${prompt}` },
    { id: "claude", name: "Claude", href: `https://claude.ai/new?q=${prompt}` },
    { id: "grok-build", name: "Grok Build", href: `https://cursor.com/link/prompt?text=${prompt}` }
  ];
  if (V0_KINDS.includes(target.kind)) {
    const registryUrl = buildRegistryItemUrl(
      `${target.registryName ?? registryNameOf(target.kind, target.id)}.json`
    );
    links.push({
      id: "v0",
      name: "v0",
      href: `https://v0.dev/chat/api/open?url=${encodeURIComponent(registryUrl)}`
    });
  }
  return links;
}
