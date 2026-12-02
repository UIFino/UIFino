import { describe, expect, it } from "vitest";
import { GET as getMcpInfo, POST as postMcp } from "@/app/api/mcp/route";
import { GET as downloadVideoZip } from "@/app/api/videos/[id]/download/route";
import { GET as getRegistryItem } from "@/app/r/[name]/route";
import { buildShadcnRegistryIndex, getAiGuardrailPacks } from "@/core/ai-delivery";

async function callMcpTool(name: string, args: Record<string, unknown>) {
  const req = new Request("http://localhost:3000/api/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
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
    readonly result?: { readonly structuredContent?: Record<string, unknown> };
  };
  return body.result?.structuredContent ?? {};
}

describe("video Cinema v2.0 delivery (MCP, /r registry, 3-mode ZIP, guardrails)", () => {
  it("exposes scaffold_video as MCP tool and reports videos count", async () => {
    const res = await getMcpInfo();
    expect(res.status).toBe(200);
    const info = (await res.json()) as {
      readonly counts: Record<string, number>;
      readonly tools: readonly { readonly name: string }[];
    };
    expect(info.counts.videos).toBeGreaterThanOrEqual(1);
    expect(info.tools.map((t) => t.name)).toContain("scaffold_video");
  });

  it("lists and fetches aperture-cinema-launch across all 3 open-source formats via scaffold_video", async () => {
    const list = await callMcpTool("scaffold_video", { assetKind: "film", category: "film" });
    expect(list.total).toBeGreaterThanOrEqual(1);

    const nativePayload = await callMcpTool("scaffold_video", {
      id: "aperture-cinema-launch",
      format: "native",
      skin: "vercel",
      mode: "light",
      slots: { brandName: "Orbit 2.0" },
      params: { tiltDeg: 18 }
    });
    expect(nativePayload.error).toBeUndefined();
    expect(nativePayload.format).toBe("native");
    expect(nativePayload.assetKind).toBe("film");
    expect(String(nativePayload.storyboardMd)).toContain("# STORYBOARD.md");
    expect(String(nativePayload.motionMd)).toContain("Cinema Engine v2.0");
    const nativeFiles = nativePayload.files as Record<string, string>;
    expect(nativeFiles["scripts/render-mp4.mjs"]).toContain("ffmpeg");
    expect(nativeFiles["src/video/config.ts"]).toContain('"brandName": "Orbit 2.0"');
    expect(nativeFiles["src/video/config.ts"]).toContain('"tiltDeg": 18');

    const hfPayload = await callMcpTool("scaffold_video", {
      id: "aperture-cinema-launch",
      format: "hyperframes",
      skin: "linear"
    });
    expect(hfPayload.format).toBe("hyperframes");
    const hfFiles = hfPayload.files as Record<string, string>;
    expect(hfFiles["package.json"]).toContain('"license": "Apache-2.0"');
    expect(hfFiles["index.html"]).toContain('data-motion-blur="on"');
    expect(hfFiles["src/timeline-driver.js"]).toContain("__HYPERFRAMES_SEEK__");

    const remotionPayload = await callMcpTool("scaffold_video", {
      id: "aperture-cinema-launch",
      format: "remotion",
      skin: "raycast"
    });
    expect(remotionPayload.format).toBe("remotion");
    const remotionFiles = remotionPayload.files as Record<string, string>;
    expect(remotionFiles["src/Root.tsx"]).toContain("aperture-cinema-launch-wide");
    expect(remotionFiles["remotion.config.ts"]).toContain("@remotion/cli/config");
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

  it("includes Cinema v2.0 STORYBOARD.md / MOTION.md guardrails inside AI rule packs", () => {
    const packs = getAiGuardrailPacks();
    const claude = packs.find((p) => p.id === "claude-skill");
    const cursor = packs.find((p) => p.id === "cursor-mdc");
    const agents = packs.find((p) => p.id === "agents-md");
    expect(claude?.content).toContain("STORYBOARD.md");
    expect(cursor?.content).toContain("scaffold_video");
    expect(agents?.content).toContain("MOTION.md");
  });
});
