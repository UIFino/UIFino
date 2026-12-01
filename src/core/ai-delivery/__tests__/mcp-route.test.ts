import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/mcp/route";
import { getAllComponentsFlat } from "@/registry/components";

async function invokeComponentTool(args: Record<string, unknown>) {
  const req = new Request("http://localhost:3000/api/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: {
        name: "get_component_code",
        arguments: args
      }
    })
  });
  const res = await POST(req);
  expect(res.status).toBe(200);
  const body = (await res.json()) as {
    readonly result?: { readonly structuredContent?: Record<string, unknown> };
  };
  return body.result?.structuredContent ?? {};
}

describe("POST /api/mcp get_component_code", () => {
  it("returns exact component source even when client sends default assetType='all'", async () => {
    const payload = await invokeComponentTool({
      id: "pricing-3tier-divided",
      assetType: "all",
      skin: "editorial-serif",
      radius: 16,
      density: "spacious",
      mode: "light"
    });

    expect(payload.error).toBeUndefined();
    expect((payload.component as { id?: string } | undefined)?.id).toBe("pricing-3tier-divided");
    expect(payload.radius).toBe(16);
    expect(payload.density).toBe("spacious");
    expect(typeof payload.componentCode).toBe("string");
    expect(typeof payload.demoCode).toBe("string");
    expect(typeof payload.tokensCss).toBe("string");
    expect(String(payload.tokensCss)).toContain(":root {");
    expect(String(payload.tokensCss)).toContain(".dark {");
    expect(typeof payload.aiPrompt).toBe("string");
  });

  it("returns explicit error and availableIds for unknown or excluded draft ids even with assetType='all'", async () => {
    const payload = await invokeComponentTool({
      id: "motion-smooth-accordion",
      assetType: "all"
    });

    expect(typeof payload.error).toBe("string");
    expect(String(payload.error)).toContain("motion-smooth-accordion");
    expect(payload.componentCode).toBeUndefined();
    expect(Array.isArray(payload.availableIds)).toBe(true);
    expect((payload.availableIds as string[]).length).toBeGreaterThan(0);
    expect(payload.availableIds).not.toContain("motion-smooth-accordion");
  });

  it("lists and filters published components by query and assetType with descZh and tags", async () => {
    const byQuery = await invokeComponentTool({ query: "pricing" });
    const qItems = byQuery.items as Array<Record<string, unknown>>;
    expect(byQuery.total).toBe(qItems.length);
    expect(qItems.some((item) => item.id === "pricing-3tier-divided")).toBe(true);
    expect(typeof qItems[0]?.descZh).toBe("string");
    expect(Array.isArray(qItems[0]?.tags)).toBe(true);
    expect(typeof qItems[0]?.shadcnRegistryPath).toBe("string");

    const expectedBlocks = getAllComponentsFlat().filter(
      (item) => item.assetType === "block"
    ).length;
    const byBlocks = await invokeComponentTool({ assetType: "block" });
    const bItems = byBlocks.items as Array<Record<string, unknown>>;
    expect(byBlocks.total).toBe(bItems.length);
    expect(bItems.length).toBe(expectedBlocks);
    expect(bItems.some((item) => item.id === "cmdk-protocol-palette")).toBe(true);
    expect(bItems.every((item) => item.assetType === "block")).toBe(true);
  });
});
