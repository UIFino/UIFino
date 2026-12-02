import { SITE_ORIGIN } from "@/core/site";
import {
  byteLength,
  DELIVERY_BYTE_BUDGET,
  formatBytes,
  INLINE_FILE_BYTE_LIMIT,
  planWithinBudget,
  sliceLines
} from "./budget";
import {
  ASSET_KINDS,
  type AssetCard,
  type AssetDelivery,
  type AssetFile,
  type AssetKind,
  type AssetSearchQuery,
  type AssetSearchResult
} from "./types";

/**
 * Markdown renderers shared by the MCP tools and the `/md/` twins. Text meant
 * for a model is written as Markdown instead of JSON: code keeps its real line
 * breaks and costs roughly a third fewer tokens than the same payload escaped
 * inside JSON strings.
 */

export const KIND_LABELS: Readonly<Record<AssetKind, { one: string; many: string }>> = {
  brand: { one: "brand DESIGN.md spec", many: "brand DESIGN.md specs" },
  style: { one: "UI style", many: "UI styles" },
  component: { one: "component", many: "components" },
  template: { one: "template", many: "templates" },
  video: { one: "code video", many: "code videos" }
};

const LANG_BY_EXTENSION: Readonly<Record<string, string>> = {
  ts: "ts",
  tsx: "tsx",
  js: "js",
  jsx: "jsx",
  mjs: "js",
  css: "css",
  json: "json",
  md: "md",
  html: "html",
  toml: "toml",
  yml: "yaml",
  yaml: "yaml",
  svg: "xml"
};

export function absoluteUrl(path: string): string {
  return /^https?:\/\//.test(path) ? path : `${SITE_ORIGIN}${path.startsWith("/") ? "" : "/"}${path}`;
}

/** English HTML page of an asset; agents are prompted in English far more often than not. */
export function pageUrl(card: AssetCard): string {
  return `${SITE_ORIGIN}/en${card.pagePath}`;
}

function codeLang(path: string): string {
  const extension = path.includes(".") ? (path.split(".").pop() ?? "") : "";
  return LANG_BY_EXTENSION[extension.toLowerCase()] ?? "";
}

/** Fences content with enough backticks that fences inside it stay literal. */
export function fenceCode(content: string, lang: string): string {
  const longestRun = (content.match(/`+/g) ?? []).reduce((max, run) => Math.max(max, run.length), 0);
  const fence = "`".repeat(Math.max(3, longestRun + 1));
  const body = content.endsWith("\n") ? content : `${content}\n`;
  return `${fence}${lang}\n${body}${fence}`;
}

function displayName(card: AssetCard): string {
  return card.nameZh && card.nameZh !== card.name ? `${card.name} (${card.nameZh})` : card.name;
}

function facetLine(card: AssetCard): string {
  return Object.values(card.facets)
    .map((value) => (typeof value === "string" ? value : value.join(", ")))
    .filter((value) => value.length > 0)
    .join(" · ");
}

function cardLines(card: AssetCard): string[] {
  const facets = facetLine(card);
  return [
    `- \`${card.ref}\` — **${displayName(card)}**${facets ? ` · ${facets}` : ""}`,
    `  ${card.summary}`
  ];
}

function shelfSentence(shelf: Readonly<Record<AssetKind, number>>): string {
  return ASSET_KINDS.filter((kind) => shelf[kind] > 0)
    .map((kind) => `${shelf[kind]} ${shelf[kind] === 1 ? KIND_LABELS[kind].one : KIND_LABELS[kind].many}`)
    .join(", ");
}

/** First answer for an agent that asks what exists without a query. */
export function renderShelfOverview(cards: readonly AssetCard[], samplePerKind = 3): string {
  const lines: string[] = [];
  const shelf = Object.fromEntries(ASSET_KINDS.map((kind) => [kind, 0])) as Record<AssetKind, number>;
  for (const card of cards) {
    shelf[card.kind] += 1;
  }
  lines.push(`UIFino shelf: ${shelfSentence(shelf)}.`, "");
  for (const kind of ASSET_KINDS) {
    const ofKind = cards.filter((card) => card.kind === kind);
    if (ofKind.length === 0) {
      continue;
    }
    lines.push(`## ${KIND_LABELS[kind].many} (${ofKind.length})`);
    for (const card of ofKind.slice(0, samplePerKind)) {
      lines.push(...cardLines(card));
    }
    if (ofKind.length > samplePerKind) {
      lines.push(`  …${ofKind.length - samplePerKind} more: search_assets with kind "${kind}".`);
    }
    lines.push("");
  }
  lines.push(
    "Next: search_assets with a query to narrow down, get_asset with a ref for the full spec or code, get_preview_image to look at it."
  );
  return lines.join("\n");
}

export function renderSearchResult(result: AssetSearchResult, request: AssetSearchQuery): string {
  const scope = request.kind ? KIND_LABELS[request.kind].many : "assets";
  const query = request.query?.trim();
  if (result.total === 0) {
    return [
      `No ${scope} match${query ? ` "${query}"` : ""}.`,
      `The shelf holds ${shelfSentence(result.shelf)}.`,
      "Try fewer or broader words, or drop the kind filter."
    ].join("\n");
  }

  const first = result.offset + 1;
  const last = result.offset + result.hits.length;
  const lines = [
    `${result.total} ${scope}${query ? ` match "${query}"` : ""}. Showing ${first}-${last}.`,
    ""
  ];
  for (const hit of result.hits) {
    lines.push(...cardLines(hit.card));
  }
  lines.push("");
  if (result.nextCursor) {
    lines.push(`More results: call search_assets again with cursor "${result.nextCursor}".`);
  }
  lines.push(
    "Next: get_asset with a ref for the full spec or code, get_preview_image to look at it."
  );
  return lines.join("\n");
}

export type DeliveryAudience = "tool" | "document";

export interface RenderDeliveryOptions {
  /** `tool` points at follow-up MCP calls, `document` at URLs a reader can open. */
  readonly audience: DeliveryAudience;
  readonly budget?: number;
}

function fileBytes(file: AssetFile): number {
  return byteLength(file.content);
}

function renderFileSection(file: AssetFile): string {
  return [`### ${file.path}`, "", fenceCode(file.content, codeLang(file.path))].join("\n");
}

function deferredHint(delivery: AssetDelivery, deferred: readonly AssetFile[], audience: DeliveryAudience) {
  const total = deferred.reduce((sum, file) => sum + fileBytes(file), 0);
  const count = `${deferred.length} file${deferred.length === 1 ? "" : "s"}, ${formatBytes(total)}`;
  if (audience === "tool") {
    return [
      `Not inlined (${count}). Two ways to get them:`,
      delivery.install.shadcnCommand
        ? `- With a shell: run \`${delivery.install.shadcnCommand}\` and the files are written to disk without passing through this conversation.`
        : `- With a shell: download ${delivery.install.zipUrl ?? "the project ZIP"} and unzip it, so the files do not pass through this conversation.`,
      `- Without a shell: call get_asset_files with ref "${delivery.card.ref}" and the paths you need.`
    ].join("\n");
  }
  return `Not inlined (${count}). Full sources: ${delivery.install.registryUrl ?? delivery.install.zipUrl ?? absoluteUrl(delivery.card.markdownPath)}`;
}

/** Full Markdown brief of one asset, with the central files inlined up to the budget. */
export function renderDelivery(delivery: AssetDelivery, options: RenderDeliveryOptions): string {
  const { card, install } = delivery;
  const budget = options.budget ?? DELIVERY_BYTE_BUDGET;
  const facets = facetLine(card);
  const applied = Object.entries(delivery.appliedOptions)
    .map(([key, value]) => `${key}=${value}`)
    .join(", ");

  const head: string[] = [
    `# ${displayName(card)}`,
    "",
    card.summary,
    "",
    `- Ref: \`${card.ref}\` (${KIND_LABELS[card.kind].one}${facets ? ` · ${facets}` : ""})`,
    `- Page: ${pageUrl(card)}`,
    `- Markdown: ${absoluteUrl(card.markdownPath)}`
  ];
  if (applied) {
    head.push(`- Applied options: ${applied}`);
  }
  if (card.previews.length > 0) {
    const previewIds = card.previews.map((preview) => `\`${preview.id}\``).join(", ");
    head.push(
      options.audience === "tool"
        ? `- Preview images: ${previewIds} (get_preview_image)`
        : `- Preview image: ${absoluteUrl(card.previews[0]?.path ?? "")}`
    );
  }

  const installLines = ["", "## Install", ""];
  if (install.shadcnCommand) {
    installLines.push(`- shadcn: \`${install.shadcnCommand}\``);
  }
  if (install.cliCommand) {
    installLines.push(`- UIFino CLI: \`${install.cliCommand}\``);
  }
  if (install.zipUrl) {
    installLines.push(`- ZIP: ${install.zipUrl}`);
  }

  const optionLines: string[] = [];
  if (delivery.options.length > 0) {
    optionLines.push("", "## Options", "");
    for (const option of delivery.options) {
      const values = option.values ? ` Values: ${option.values.join(", ")}.` : "";
      optionLines.push(
        `- \`${option.name}\` (default \`${option.defaultValue}\`): ${option.description}${values}`
      );
    }
  }

  const dependencyLines =
    delivery.dependencies.length > 0
      ? ["", "## Dependencies", "", delivery.dependencies.map((dep) => `\`${dep}\``).join(", ")]
      : [];

  const briefLines = delivery.brief.trim() ? ["", delivery.brief.trim()] : [];

  const fileTable = [
    "",
    "## Files",
    "",
    "| Path | Role | Size |",
    "| :--- | :--- | ---: |",
    ...delivery.files.map(
      (file) => `| ${file.path} | ${file.role} | ${formatBytes(fileBytes(file))} |`
    )
  ];

  const fixed = [...head, ...installLines, ...optionLines, ...dependencyLines, ...briefLines, ...fileTable]
    .join("\n");

  const primary = delivery.primaryPaths
    .map((path) => delivery.files.find((file) => file.path === path))
    .filter((file): file is AssetFile => file !== undefined)
    .filter((file) => fileBytes(file) <= INLINE_FILE_BYTE_LIMIT);
  const plan =
    primary.length > 0
      ? planWithinBudget(
          primary.map((file) => ({ item: file, bytes: fileBytes(file) })),
          Math.max(0, budget - byteLength(fixed))
        )
      : { included: [] as readonly AssetFile[], deferred: [] as readonly AssetFile[], usedBytes: 0 };

  const inlined = new Set(plan.included.map((file) => file.path));
  const deferred = delivery.files.filter((file) => !inlined.has(file.path));

  const sections = [fixed];
  for (const file of plan.included) {
    sections.push(renderFileSection(file));
  }
  if (deferred.length > 0) {
    sections.push(deferredHint(delivery, deferred, options.audience));
  }
  return `${sections.join("\n\n")}\n`;
}

export interface RenderFilesRequest {
  readonly paths: readonly string[];
  /** 1-based first line, honoured when exactly one path is requested. */
  readonly startLine?: number;
  readonly budget?: number;
}

function normalizePath(path: string): string {
  return path.trim().replace(/^\.?\/+/, "");
}

/** Markdown bundle of the requested files, trimmed to the budget with clear follow-up hints. */
export function renderFiles(delivery: AssetDelivery, request: RenderFilesRequest): string {
  const budget = request.budget ?? DELIVERY_BYTE_BUDGET;
  const wanted = [...new Set(request.paths.map(normalizePath).filter((path) => path.length > 0))];
  const byPath = new Map(delivery.files.map((file) => [file.path, file]));
  const found = wanted.map((path) => byPath.get(path)).filter((f): f is AssetFile => f !== undefined);
  const unknown = wanted.filter((path) => !byPath.has(path));

  const sections: string[] = [`# Files from ${delivery.card.ref}`];

  const single = found.length === 1 && wanted.length === 1 ? found[0] : undefined;
  if (single && (fileBytes(single) > budget || (request.startLine ?? 1) > 1)) {
    const slice = sliceLines(single.content, request.startLine ?? 1, budget);
    sections.push(
      [
        `### ${single.path} (lines ${slice.startLine}-${slice.endLine} of ${slice.totalLines})`,
        "",
        fenceCode(slice.text, codeLang(single.path))
      ].join("\n")
    );
    if (slice.nextLine) {
      sections.push(
        `The file continues. Call get_asset_files again with the same path and start_line ${slice.nextLine}.`
      );
    }
  } else {
    const plan = planWithinBudget(
      found.map((file) => ({ item: file, bytes: fileBytes(file) })),
      budget
    );
    for (const file of plan.included) {
      sections.push(renderFileSection(file));
    }
    if (plan.deferred.length > 0) {
      const names = plan.deferred.map((file) => `\`${file.path}\``).join(", ");
      sections.push(
        `Left out to stay within the size budget: ${names}. Call get_asset_files again with these paths.`
      );
    }
  }

  if (unknown.length > 0) {
    const available = delivery.files
      .slice(0, 40)
      .map((file) => `\`${file.path}\``)
      .join(", ");
    sections.push(
      `Unknown paths: ${unknown.map((path) => `\`${path}\``).join(", ")}. Available: ${available}${delivery.files.length > 40 ? ", …" : ""}`
    );
  }
  return `${sections.join("\n\n")}\n`;
}
