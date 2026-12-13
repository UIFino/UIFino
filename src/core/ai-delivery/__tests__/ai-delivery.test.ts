import { describe, expect, it } from "vitest";
import { GET as getRegistryItem } from "@/app/r/[name]/route";
import { GET as getComponentRegistryItem } from "@/app/r/components/[category]/[name]/route";
import { buildShadcnRegistryIndex, buildShadcnRegistryItem } from "@/registry/ai/shadcn-registry";
import { BLOCK_ENTRIES, BLOCKS_LISTED, LEGACY_COMPONENTS } from "@/registry/blocks";

const firstBlock = BLOCK_ENTRIES[0]?.meta;

async function fetchItem(name: string) {
  const response = await getRegistryItem(new Request(`http://localhost:3000/r/${name}`), {
    params: Promise.resolve({ name })
  });
  return {
    status: response.status,
    body: (await response.json()) as { name?: string; files?: { content?: string }[] }
  };
}

async function fetchComponentItem(category: string, name: string) {
  const response = await getComponentRegistryItem(
    new Request(`http://localhost:3000/r/components/${category}/${name}`),
    { params: Promise.resolve({ category, name }) }
  );
  return { status: response.status, body: (await response.json()) as { name?: string } };
}

describe("shadcn registry routes", () => {
  it("serves a block by its name with inlined sources", async () => {
    expect(firstBlock).toBeDefined();
    const item = await fetchItem(`${firstBlock?.name}.json`);
    expect(item.status).toBe(200);
    expect(item.body.name).toBe(firstBlock?.name);
    expect(item.body.files?.[0]?.content?.length).toBeGreaterThan(0);
  });

  it("keeps component ids from before the block migration working", async () => {
    for (const [legacyId, target] of Object.entries(LEGACY_COMPONENTS)) {
      const item = await fetchItem(`${legacyId}.json`);
      expect(item.status, legacyId).toBe(200);
      expect(item.body.name, legacyId).toBe(target.name);
    }
  });

  it("serves styles, brands, templates and videos under their prefixed names", async () => {
    expect((await fetchItem("style-hairline-grid.json")).body.name).toBe("style-hairline-grid");
    expect((await fetchItem("design-stripe.json")).body.name).toBe("design-stripe");
    expect((await fetchItem("tpl-kestrel-agent-marketing.json")).status).toBe(200);
    expect((await fetchItem("nope.json")).status).toBe(404);
  });

  it("answers the category-scoped component address only for the right category", async () => {
    const right = await fetchComponentItem(firstBlock?.category ?? "", `${firstBlock?.name}.json`);
    expect(right.status).toBe(200);
    expect(right.body.name).toBe(firstBlock?.name);

    expect((await fetchComponentItem("wrong-category", `${firstBlock?.name}.json`)).status).toBe(404);
    expect((await fetchComponentItem("hero", "style-hairline-grid.json")).status).toBe(404);
  });
});

describe("shadcn registry index", () => {
  it("lists every item once, blocks only while they are on the shelf, without file contents", () => {
    const index = buildShadcnRegistryIndex();
    const names = index.items.map((item) => item.name);
    expect(new Set(names).size).toBe(names.length);
    for (const entry of BLOCK_ENTRIES) {
      expect(names.includes(entry.meta.name), entry.meta.name).toBe(BLOCKS_LISTED);
    }
    expect(JSON.stringify(index.items[0])).not.toContain('"content"');
  });

  it("resolves non-block names through the builder and rejects unknown ones", () => {
    expect(buildShadcnRegistryItem("style-hairline-grid")?.name).toBe("style-hairline-grid");
    expect(buildShadcnRegistryItem("definitely-missing")).toBeNull();
  });
});
