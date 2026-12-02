import { describe, expect, it } from "vitest";
import { POST as postMcp } from "@/app/api/mcp/route";
import { GET as downloadVideoZip } from "@/app/api/videos/[id]/download/route";
import { GET as getRegistryItem } from "@/app/r/[name]/route";
import { AI_TOOL_NAMES, buildVideoRulesMarkdown, type DeliveryOptions } from "@/core/ai-delivery";
import { getAiAssetCatalog } from "@/registry/ai";
import { buildShadcnRegistryIndex } from "@/registry/ai/shadcn-registry";

const VIDEO_REF = "video/aperture-cinema-launch";

async function callMcpTool(name: string, args: Record<string, unknown>) {
  const req = new Request("http://localhost:3000/api/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json", "MCP-Protocol-Version": "2025-11-25" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name, arguments: args }
    })
  });
  const res = await postMcp(req);
  expect(res.status).toBe(200);
  const body = (await res.json()) as {
    readonly result?: {
      readonly content: readonly { readonly type: string; readonly text?: string }[];
      readonly isError?: boolean;
      readonly structuredContent?: Record<string, unknown>;
    };
  };
  return {
    text: (body.result?.content ?? []).map((block) => block.text ?? "").join("\n"),
    isError: body.result?.isError === true,
    structured: body.result?.structuredContent ?? {}
  };
}

async function videoFiles(options: DeliveryOptions): Promise<Record<string, string>> {
  const delivery = await getAiAssetCatalog().deliver("video", "aperture-cinema-launch", options);
  return Object.fromEntries((delivery?.files ?? []).map((file) => [file.path, file.content]));
}

describe("video Cinema v2.0 delivery (MCP, /r registry, 3-mode ZIP, rules)", () => {
  it("lists the film through search_assets and returns its manifest through get_asset", async () => {
    const list = await callMcpTool(AI_TOOL_NAMES.search, { kind: "video" });
    expect(list.structured.total).toBeGreaterThanOrEqual(1);

    const manifest = await callMcpTool(AI_TOOL_NAMES.get, {
      ref: VIDEO_REF,
      skin: "vercel",
      mode: "light"
    });
    expect(manifest.isError).toBe(false);
    expect(manifest.text).toContain("# STORYBOARD.md");
    expect(manifest.text).toContain("Cinema Engine v2.0");
    expect(manifest.text).toContain("skin=vercel");
    expect(manifest.text).toContain("mode=light");
  });

  it("compiles aperture-cinema-launch in all 3 open-source formats with slot and parameter overrides", async () => {
    const nativeFiles = await videoFiles({
      format: "native",
      skin: "vercel",
      mode: "light",
      slots: { brandName: "Orbit 2.0" },
      params: { tiltDeg: 18 }
    });
    expect(nativeFiles["scripts/render-mp4.mjs"]).toContain("ffmpeg");
    expect(nativeFiles["src/video/config.ts"]).toContain('"brandName": "Orbit 2.0"');
    expect(nativeFiles["src/video/config.ts"]).toContain('"tiltDeg": 18');

    const hfFiles = await videoFiles({ format: "hyperframes", skin: "linear" });
    expect(hfFiles["package.json"]).toContain('"license": "Apache-2.0"');
    expect(hfFiles["index.html"]).toContain('data-motion-blur="on"');
    expect(hfFiles["src/timeline-driver.js"]).toContain("__HYPERFRAMES_SEEK__");

    const remotionFiles = await videoFiles({ format: "remotion", skin: "raycast" });
    expect(remotionFiles["src/Root.tsx"]).toContain("aperture-cinema-launch-wide");
    expect(remotionFiles["remotion.config.ts"]).toContain("@remotion/cli/config");
  });

  it("serves single project files through get_asset_files", async () => {
    const outcome = await callMcpTool(AI_TOOL_NAMES.files, {
      ref: VIDEO_REF,
      format: "remotion",
      paths: ["remotion.config.ts"]
    });
    expect(outcome.isError).toBe(false);
    expect(outcome.text).toContain("@remotion/cli/config");
  });

  it("publishes vid-aperture-cinema-launch in /r/registry.json and supports format=hyperframes/remotion/native", async () => {
    const index = buildShadcnRegistryIndex();
    expect(index.items.some((item) => item.name === "vid-aperture-cinema-launch")).toBe(true);

    const hfRes = await getRegistryItem(
      new Request(
        "http://localhost:3000/r/vid-aperture-cinema-launch.json?format=hyperframes&skin=vercel&aspect=9:16&locale=en"
      ),
      { params: Promise.resolve({ name: "vid-aperture-cinema-launch.json" }) }
    );
    expect(hfRes.status).toBe(200);
    const hfJson = (await hfRes.json()) as {
      readonly name: string;
      readonly files: readonly { readonly path: string; readonly content: string }[];
    };
    expect(hfJson.name).toBe("vid-aperture-cinema-launch");
    expect(hfJson.files.some((f) => f.path === "STORYBOARD.md")).toBe(true);
    expect(hfJson.files.some((f) => f.path === "MOTION.md")).toBe(true);
    expect(hfJson.files.some((f) => f.path === "src/timeline-driver.js")).toBe(true);

    const remotionRes = await getRegistryItem(
      new Request(
        "http://localhost:3000/r/vid-aperture-cinema-launch.json?format=remotion&aspect=9:16&locale=en"
      ),
      { params: Promise.resolve({ name: "vid-aperture-cinema-launch.json" }) }
    );
    expect(remotionRes.status).toBe(200);
    const remotionJson = (await remotionRes.json()) as {
      readonly dependencies: readonly string[];
      readonly files: readonly { readonly path: string; readonly content: string }[];
    };
    expect(remotionJson.dependencies).toContain("remotion");
    const rootFile = remotionJson.files.find((f) => f.path === "src/Root.tsx");
    expect(rootFile?.content).toContain("DEFAULT_SLOTS_EN");
  });

  it("serves valid PKZIP download across Native MIT and HyperFrames Apache-2.0", async () => {
    for (const fmt of ["native", "hyperframes"] as const) {
      const res = await downloadVideoZip(
        new Request(
          `http://localhost:3000/api/videos/aperture-cinema-launch/download?format=${fmt}&skin=linear`
        ),
        { params: Promise.resolve({ id: "aperture-cinema-launch" }) }
      );
      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Type")).toBe("application/zip");
      const bytes = new Uint8Array(await res.arrayBuffer());
      expect(bytes.byteLength).toBeGreaterThan(1000);
      expect(bytes[0]).toBe(0x50);
      expect(bytes[1]).toBe(0x4b);
    }
  });

  it("keeps the STORYBOARD.md / MOTION.md contract in the code-video rules", () => {
    const rules = buildVideoRulesMarkdown();
    expect(rules).toContain("STORYBOARD.md");
    expect(rules).toContain("MOTION.md");
    expect(rules).toContain("(frame, fps)");
  });
});
