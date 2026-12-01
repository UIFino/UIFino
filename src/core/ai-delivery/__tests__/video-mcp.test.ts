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

describe("video four-channel delivery (MCP, /r registry, ZIP, guardrails)", () => {
  it("exposes scaffold_video as the 6th MCP tool and reports videos count", async () => {
    const res = await getMcpInfo();
    expect(res.status).toBe(200);
    const info = (await res.json()) as {
      readonly counts: Record<string, number>;
      readonly tools: readonly { readonly name: string }[];
    };
    expect(info.counts.videos).toBeGreaterThanOrEqual(1);
    expect(info.tools.map((t) => t.name)).toContain("scaffold_video");
  });

  it("lists and fetches kestrel-launch-film in Native MIT & Remotion modes via scaffold_video", async () => {
    const list = await callMcpTool("scaffold_video", { category: "launch" });
    expect(list.total).toBeGreaterThanOrEqual(1);

    const nativePayload = await callMcpTool("scaffold_video", {
      id: "kestrel-launch-film",
      format: "native",
      skin: "vercel",
      mode: "light",
      slots: { brandName: "Orbit 2.0" }
    });
    expect(nativePayload.error).toBeUndefined();
    expect(nativePayload.format).toBe("native");
    expect((nativePayload.activeSkin as { id?: string })?.id).toBe("vercel");
    const nativeFiles = nativePayload.files as Record<string, string>;
    expect(nativeFiles["scripts/render-mp4.mjs"]).toContain("ffmpeg");
    expect(nativeFiles["src/video/config.ts"]).toContain('"brandName": "Orbit 2.0"');

    const remotionPayload = await callMcpTool("scaffold_video", {
      id: "kestrel-launch-film",
      format: "remotion",
      skin: "raycast"
    });
    expect(remotionPayload.format).toBe("remotion");
    const remotionFiles = remotionPayload.files as Record<string, string>;
    expect(remotionFiles["src/Root.tsx"]).toContain("kestrel-launch-film-wide");
    expect(remotionFiles["remotion.config.ts"]).toContain("@remotion/cli/config");
  });

  it("publishes vid-kestrel-launch-film in /r/registry.json and forwards format/skin/mode/aspect/locale on /r/vid-*.json", async () => {
    const index = buildShadcnRegistryIndex();
    expect(index.items.some((item) => item.name === "vid-kestrel-launch-film")).toBe(true);

    const res = await getRegistryItem(
      new Request(
        "http://localhost:3000/r/vid-kestrel-launch-film.json?format=remotion&skin=vercel&mode=light&aspect=9:16&locale=en"
      ),
      { params: Promise.resolve({ name: "vid-kestrel-launch-film.json" }) }
    );
    expect(res.status).toBe(200);
    const json = (await res.json()) as {
      readonly name: string;
      readonly dependencies: readonly string[];
      readonly files: readonly { readonly path: string; readonly content: string }[];
    };
    expect(json.name).toBe("vid-kestrel-launch-film");
    expect(json.dependencies).toContain("remotion");
    const rootFile = json.files.find((f) => f.path === "src/Root.tsx");
    expect(rootFile?.content).toContain("DEFAULT_SLOTS_EN");

    const nativeRes = await getRegistryItem(
      new Request(
        "http://localhost:3000/r/vid-kestrel-launch-film.json?format=native&aspect=9:16&locale=en"
      ),
      { params: Promise.resolve({ name: "vid-kestrel-launch-film.json" }) }
    );
    expect(nativeRes.status).toBe(200);
    const nativeJson = (await nativeRes.json()) as {
      readonly files: readonly { readonly path: string; readonly content: string }[];
    };
    const appFile = nativeJson.files.find((f) => f.path === "src/App.tsx");
    expect(appFile?.content).toContain('"9:16"');
    expect(appFile?.content).toContain("false");
  });

  it("serves valid PKZIP download from /api/videos/[id]/download", async () => {
    const res = await downloadVideoZip(
      new Request(
        "http://localhost:3000/api/videos/kestrel-launch-film/download?format=native&skin=linear"
      ),
      { params: Promise.resolve({ id: "kestrel-launch-film" }) }
    );
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toBe("application/zip");
    const bytes = new Uint8Array(await res.arrayBuffer());
    expect(bytes.byteLength).toBeGreaterThan(1000);
    expect(bytes[0]).toBe(0x50);
    expect(bytes[1]).toBe(0x4b);
  });

  it("includes code-video anti-slop guardrails inside AI rule packs", () => {
    const packs = getAiGuardrailPacks();
    const claude = packs.find((p) => p.id === "claude-skill");
    const cursor = packs.find((p) => p.id === "cursor-mdc");
    const agents = packs.find((p) => p.id === "agents-md");
    expect(claude?.content).toContain("--vid-*");
    expect(cursor?.content).toContain("scaffold_video");
    expect(agents?.content).toContain("--vid-*");
  });
});
