import { describe, expect, it } from "vitest";
import {
  AI_TOOL_NAMES,
  ASSET_KINDS,
  type AssetCard,
  buildAgentsSnippet,
  buildSkillMarkdown,
  byteLength,
  countShelf,
  SHELF_LIST_BYTE_LIMIT,
  DELIVERY_BYTE_BUDGET,
  estimateTokens,
  getAiGuides,
  RETIRED_TOOL_HINTS,
  SKILL_DESCRIPTION,
  SKILL_NAME
} from "@/core/ai-delivery";
import {
  type AiToolContext,
  handleMcpRequest,
  MCP_SERVER,
  MCP_TOOLS,
  type McpContentBlock
} from "@/core/mcp";
import { getAiAssetCatalog } from "@/registry/ai";
import { buildShadcnRegistryItem } from "@/registry/ai/shadcn-registry";
import { LEGACY_COMPONENTS } from "@/registry/blocks";
import { getBlockRegistryItem } from "@/registry/blocks/server";

const catalog = getAiAssetCatalog();

const context: AiToolContext = {
  catalog,
  loadImage: async (path) => ({ data: Buffer.from(path).toString("base64"), mimeType: "image/jpeg", bytes: 1200 })
};

interface ToolOutcome {
  readonly text: string;
  readonly content: readonly McpContentBlock[];
  readonly isError: boolean;
  readonly structured?: Record<string, unknown>;
  readonly bytes: number;
}

async function callTool(name: string, args: Record<string, unknown> = {}): Promise<ToolOutcome> {
  const response = await handleMcpRequest(
    {
      method: "POST",
      header: (header) => (header.toLowerCase() === "mcp-protocol-version" ? "2025-11-25" : null),
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } })
    },
    MCP_SERVER,
    context
  );
  const parsed = JSON.parse(response.body ?? "{}") as {
    result?: { content: McpContentBlock[]; isError?: boolean; structuredContent?: Record<string, unknown> };
    error?: { message: string };
  };
  if (!parsed.result) {
    throw new Error(parsed.error?.message ?? "no result");
  }
  const text = parsed.result.content
    .filter((block): block is Extract<McpContentBlock, { type: "text" }> => block.type === "text")
    .map((block) => block.text)
    .join("\n");
  return {
    text,
    content: parsed.result.content,
    isError: parsed.result.isError === true,
    ...(parsed.result.structuredContent ? { structured: parsed.result.structuredContent } : {}),
    bytes: byteLength(response.body ?? "")
  };
}

/** The shelf plus the assets taken off it: everything a ref can still reach. */
const reachable = [...catalog.cards, ...(catalog.delisted ?? [])];

function firstOf(kind: AssetCard["kind"]): AssetCard {
  const card = reachable.find((candidate) => candidate.kind === kind);
  if (!card) {
    throw new Error(`the shelf has no ${kind}`);
  }
  return card;
}

/** JSON-RPC framing and string escaping add a little on top of the Markdown itself. */
const RESPONSE_BYTE_CEILING = Math.round(DELIVERY_BYTE_BUDGET * 1.25);

describe("asset shelf", () => {
  it("gives every asset a unique ref and a Markdown twin under its own channel", () => {
    const refs = reachable.map((card) => card.ref);
    expect(new Set(refs).size).toBe(refs.length);
    for (const card of reachable) {
      expect(card.ref).toBe(`${card.kind}/${card.id}`);
      expect(card.markdownPath).toMatch(/^\/md\/[a-z]+\/[a-z0-9._-]+\.md$/i);
      expect(card.summary.length).toBeGreaterThan(0);
    }
  });

  it("holds at least one asset of every kind, on the shelf or delisted", () => {
    for (const kind of ASSET_KINDS) {
      expect(reachable.some((card) => card.kind === kind)).toBe(true);
    }
  });

  it("compiles every asset, and the shadcn registry resolves the card's name", async () => {
    for (const card of reachable) {
      const delivery = await catalog.deliver(card.kind, card.id);
      expect(delivery, card.ref).toBeDefined();
      expect(delivery?.files.length, card.ref).toBeGreaterThan(0);
      for (const path of delivery?.primaryPaths ?? []) {
        expect(delivery?.files.some((file) => file.path === path), `${card.ref} ${path}`).toBe(true);
      }

      if (card.registryName === undefined) {
        // videos are references, not shadcn items: a ZIP, or for breakdowns a link to the original
        expect(card.kind, card.ref).toBe("video");
        if (card.facets.layer !== "breakdown") {
          expect(delivery?.install.zipUrl, card.ref).toBeTruthy();
        }
        continue;
      }
      const registryItem = card.registryName.startsWith("blocks/")
        ? getBlockRegistryItem(card.id)
        : buildShadcnRegistryItem(card.registryName);
      expect(registryItem, card.registryName).toBeTruthy();
      expect(delivery?.install.registryUrl).toContain(`/r/${card.registryName}.json`);
    }
  });
});

describe("tool answers stay inside the context budget", () => {
  it("answers get_asset for every asset within the byte ceiling", async () => {
    let largest = { ref: "", bytes: 0 };
    for (const card of catalog.cards) {
      const outcome = await callTool(AI_TOOL_NAMES.get, { ref: card.ref });
      expect(outcome.isError, card.ref).toBe(false);
      expect(outcome.bytes, card.ref).toBeLessThanOrEqual(RESPONSE_BYTE_CEILING);
      if (outcome.bytes > largest.bytes) {
        largest = { ref: card.ref, bytes: outcome.bytes };
      }
    }
    expect(largest.bytes).toBeGreaterThan(0);
  });

  it("keeps search pages small enough to scan", async () => {
    const page = await callTool(AI_TOOL_NAMES.search, { kind: "brand", limit: 25 });
    expect(estimateTokens(page.text)).toBeLessThan(4000);
    expect(page.structured?.total).toBe(catalog.cards.filter((card) => card.kind === "brand").length);
  });

  it("hands a project over as a manifest, never as inlined sources", async () => {
    for (const kind of ["template", "video"] as const) {
      const card = firstOf(kind);
      const outcome = await callTool(AI_TOOL_NAMES.get, { ref: card.ref });
      expect(outcome.text).toContain("## Files");
      // templates install through shadcn; videos are references delivered as a ZIP
      expect(outcome.text).toContain(kind === "template" ? "npx shadcn@latest add" : "ZIP: ");
      // a video inlines its two small docs, so there is nothing deferred to fetch by path
      if (kind === "template") expect(outcome.text).toContain(AI_TOOL_NAMES.files);
      expect(outcome.text).not.toMatch(/^### .+\.tsx$/m);
    }
  });
});

describe("tools", () => {
  it("describes the shelf when search is called without arguments", async () => {
    const overview = await callTool(AI_TOOL_NAMES.search);
    expect(overview.isError).toBe(false);
    expect(byteLength(overview.text)).toBeLessThanOrEqual(SHELF_LIST_BYTE_LIMIT);
    expect(overview.structured?.total).toBe(catalog.cards.length);
    if (overview.structured?.mode === "kinds") {
      expect(overview.structured?.items).toEqual([]);
      expect(overview.structured?.kindCounts).toEqual(countShelf(catalog.cards));
      expect(overview.text).toContain("nextCursor");
    } else {
      for (const card of catalog.cards) {
        expect(overview.text).toContain(`${card.ref}`);
      }
    }
  });

  it("keeps delisted assets out of search and listings but still resolves their refs", async () => {
    const overview = await callTool(AI_TOOL_NAMES.search);
    for (const card of catalog.delisted ?? []) {
      expect(overview.text, card.ref).not.toMatch(new RegExp(`^- ${card.ref}(:|$)`, "m"));
      const byName = await callTool(AI_TOOL_NAMES.search, { query: card.id });
      expect((byName.structured?.items as { ref: string }[]).map((item) => item.ref)).not.toContain(card.ref);
      const byKind = await callTool(AI_TOOL_NAMES.search, { kind: card.kind });
      expect(byKind.text).not.toContain(card.ref);

      const fetched = await callTool(AI_TOOL_NAMES.get, { ref: card.ref });
      expect(fetched.isError, card.ref).toBe(false);
    }
  });

  it("finds a brand by name and returns its DESIGN.md with tokens", async () => {
    const search = await callTool(AI_TOOL_NAMES.search, { query: "stripe" });
    const items = search.structured?.items as { ref: string }[];
    expect(items[0]?.ref).toBe("brand/stripe");

    const brand = await callTool(AI_TOOL_NAMES.get, { ref: "brand/stripe" });
    expect(brand.text).toContain("### DESIGN.md");
    expect(brand.text).toContain("tokens.css");
    expect(brand.text).toContain("Read ./DESIGN.md before any UI work.");
  });

  it("delivers a component by ref as a shadcn block with its source, static registry URL and cover", async () => {
    const block = firstOf("component");
    const outcome = await callTool(AI_TOOL_NAMES.get, { ref: block.ref });
    expect(outcome.isError).toBe(false);
    expect(outcome.text).toContain(`/r/blocks/${block.id}.json`);
    expect(outcome.text).toMatch(/^### .+.tsx$/m);
    expect(outcome.text).toContain("/r/themes/");
    expect(block.previews.map((preview) => preview.id)).toContain("cover");
  });

  it("still resolves a component id from before the block migration", async () => {
    const [legacyId, target] = Object.entries(LEGACY_COMPONENTS)[0] ?? [];
    const outcome = await callTool(AI_TOOL_NAMES.get, { ref: `component/${legacyId}` });
    expect(outcome.isError).toBe(false);
    expect(outcome.text).toContain(`component/${target?.name}`);
  });

  it("applies style and template options and reflects them in the answer", async () => {
    const style = await callTool(AI_TOOL_NAMES.get, { ref: "style/hairline-grid", radius: 16 });
    expect(style.text).toContain("Applied options: radius=16");
    expect(style.text).toContain("style-hairline-grid.json?radius=16");
    expect(style.text).toContain("add style/hairline-grid --radius 16");

    const template = await callTool(AI_TOOL_NAMES.get, { ref: firstOf("template").ref, skin: "vercel" });
    expect(template.text).toContain("skin=vercel");
  });

  it("bakes a style's radius into the shadcn registry item, the same as get_asset", () => {
    const cssOf = (radius?: number) => {
      const item = buildShadcnRegistryItem("style-hairline-grid", radius === undefined ? {} : { radius });
      return item?.files.find((file) => file.path.endsWith(".css"))?.content ?? "";
    };
    expect(cssOf(16)).toContain("--ui-radius-card: 16px;");
    expect(cssOf(16)).not.toBe(cssOf(0));
    expect(cssOf(7)).toBe(cssOf());
  });

  it("returns requested files, names unknown paths and slices a long file by lines", async () => {
    const card = firstOf("template");
    const delivery = await catalog.deliver(card.kind, card.id);
    const path = delivery?.files.find((file) => file.path.endsWith(".tsx"))?.path ?? "";
    const outcome = await callTool(AI_TOOL_NAMES.files, { ref: card.ref, paths: [path, "nope.tsx"] });
    expect(outcome.text).toContain(`### ${path}`);
    expect(outcome.text).toContain("Unknown paths: `nope.tsx`");

    const sliced = await callTool(AI_TOOL_NAMES.files, { ref: card.ref, paths: [path], start_line: 3 });
    expect(sliced.text).toMatch(/\(lines 3-\d+ of \d+\)/);
  });

  it("returns a preview as an image block and names the available ones on a wrong id", async () => {
    const brand = await callTool(AI_TOOL_NAMES.preview, { ref: "brand/stripe" });
    expect(brand.content[0]).toMatchObject({ type: "image", mimeType: "image/jpeg" });

    const unknown = await callTool(AI_TOOL_NAMES.preview, { ref: "brand/stripe", preview: "nope" });
    expect(unknown.isError).toBe(true);
    expect(unknown.text).toContain('"cover"');
  });

  it("computes tokens and rejects a malformed color", async () => {
    const colors = await callTool(AI_TOOL_NAMES.tokens, { type: "colors", seedHex: "#5E6AD2" });
    expect(colors.text).toContain("Contrast of");
    const invalid = await callTool(AI_TOOL_NAMES.tokens, { type: "colors", seedHex: "blue" });
    expect(invalid.isError).toBe(true);
  });

  it("explains a wrong ref instead of failing silently", async () => {
    const outcome = await callTool(AI_TOOL_NAMES.get, { ref: "brand/strip" });
    expect(outcome.isError).toBe(true);
    expect(outcome.text).toContain("brand/stripe");
  });
});

describe("every channel teaches the same tools", () => {
  const toolNames = MCP_TOOLS.map((tool) => tool.name);

  it("advertises only options an adapter applies", () => {
    for (const name of [AI_TOOL_NAMES.get, AI_TOOL_NAMES.files]) {
      const tool = MCP_TOOLS.find((candidate) => candidate.name === name);
      const properties = Object.keys((tool?.inputSchema.properties ?? {}) as Record<string, unknown>);
      expect(properties.filter((key) => !["ref", "paths", "start_line"].includes(key)).sort()).toEqual([
        "radius",
        "skin"
      ]);
    }
  });

  it("registers exactly the named tools, each read-only with a closed input schema", () => {
    expect([...toolNames].sort()).toEqual(Object.values(AI_TOOL_NAMES).sort());
    for (const tool of MCP_TOOLS) {
      expect(tool.annotations.readOnlyHint, tool.name).toBe(true);
      expect(tool.inputSchema.type, tool.name).toBe("object");
      expect(tool.inputSchema.additionalProperties, tool.name).toBe(false);
      expect(tool.description.length, tool.name).toBeGreaterThan(80);
    }
  });

  it("mentions only existing tools in the skill, the guides and the retired-tool hints", () => {
    const texts = [
      buildSkillMarkdown(),
      buildAgentsSnippet(),
      MCP_SERVER.instructions,
      ...getAiGuides().map((guide) => guide.markdown),
      ...Object.values(RETIRED_TOOL_HINTS)
    ];
    const mentioned = new Set(texts.flatMap((text) => text.match(/\b(?:search|get|compute)_[a-z_]+\b/g) ?? []));
    for (const name of mentioned) {
      expect(toolNames, name).toContain(name);
    }
    for (const retired of Object.keys(RETIRED_TOOL_HINTS)) {
      expect(toolNames).not.toContain(retired);
    }
  });

  it("ships a SKILL.md that satisfies the Agent Skills limits", () => {
    const skill = buildSkillMarkdown();
    expect(SKILL_NAME).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    expect(SKILL_DESCRIPTION.length).toBeLessThanOrEqual(1024);
    expect(skill.startsWith(`---\nname: ${SKILL_NAME}\n`)).toBe(true);
    expect(skill.split("\n").length).toBeLessThan(500);
    expect(estimateTokens(skill)).toBeLessThan(5000);
  });
});
