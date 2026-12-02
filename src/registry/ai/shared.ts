import {
  type AssetInstall,
  type AssetKind,
  type AssetPreview,
  CLI_PACKAGE
} from "@/core/ai-delivery";
import { buildRegistryItemUrl, SITE_ORIGIN } from "@/core/site";

/** Markdown twin path of an asset, e.g. `/md/components/kpi-strip.md`. */
export function buildAiMarkdownPath(channel: string, id: string): string {
  return `/md/${channel}/${id}.md`;
}

function withQuery(url: string, query: URLSearchParams): string {
  const suffix = query.toString();
  return suffix ? `${url}?${suffix}` : url;
}

export interface InstallInput {
  readonly kind: AssetKind;
  readonly id: string;
  readonly registryName: string;
  /** Non-default options, appended to the registry and ZIP URLs. */
  readonly query?: URLSearchParams;
  readonly zipPath?: string;
  /** Overrides the default `add <kind>/<id>` CLI invocation. */
  readonly cliArgs?: string;
}

export function buildInstall(input: InstallInput): AssetInstall {
  const query = input.query ?? new URLSearchParams();
  const registryUrl = withQuery(buildRegistryItemUrl(`${input.registryName}.json`), query);
  const cliArgs = input.cliArgs ?? `add ${input.kind}/${input.id}`;
  return {
    registryUrl,
    shadcnCommand: `npx shadcn@latest add "${registryUrl}"`,
    cliCommand: `npx ${CLI_PACKAGE}@latest ${cliArgs}`,
    ...(input.zipPath ? { zipUrl: withQuery(`${SITE_ORIGIN}${input.zipPath}`, query) } : {})
  };
}

function mimeTypeOf(path: string): AssetPreview["mimeType"] {
  if (path.endsWith(".png")) return "image/png";
  if (path.endsWith(".webp")) return "image/webp";
  return "image/jpeg";
}

export function buildPreview(
  id: string,
  label: string,
  path: string | undefined,
  extra: { readonly theme?: "dark" | "light"; readonly bytes?: number } = {}
): AssetPreview[] {
  if (!path) {
    return [];
  }
  return [{ id, label, path, mimeType: mimeTypeOf(path), ...extra }];
}

export function bulletList(title: string, items: readonly string[] | undefined): string[] {
  if (!items || items.length === 0) {
    return [];
  }
  return [`## ${title}`, "", ...items.map((item) => `- ${item}`), ""];
}
