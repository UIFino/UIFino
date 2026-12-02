import { describe, expect, it } from "vitest";
import {
  AGENTS_SECTION_END,
  AGENTS_SECTION_START,
  buildAiActionLinks,
  buildAssetPrompt,
  buildSetupGuideMarkdown,
  buildSetupManifest,
  getAiGuides,
  markdownPathOf,
  MCP_CLIENTS,
  registryNameOf,
  SELF_SETUP_PROMPT,
  SETUP_GUIDE_PATH
} from "@/core/ai-delivery";
import { MCP_ENDPOINT_URL, SITE_ORIGIN } from "@/core/site";

describe("client definitions", () => {
  it("gives every client a unique id and at least one way to connect", () => {
    const ids = MCP_CLIENTS.map((client) => client.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const client of MCP_CLIENTS) {
      const ways =
        client.configFiles.length +
        (client.command ? 1 : 0) +
        (client.installLink ? 1 : 0) +
        (client.uiSteps ? 1 : 0);
      expect(ways, client.id).toBeGreaterThan(0);
      expect(client.docsUrl, client.id).toMatch(/^https:\/\//);
      if (client.uiSteps) {
        expect(client.uiSteps.zh.length, client.id).toBe(client.uiSteps.en.length);
      }
    }
  });

  it("points every snippet, command and link at the live endpoint", () => {
    for (const client of MCP_CLIENTS) {
      for (const file of client.configFiles) {
        expect(file.snippet, `${client.id} ${file.path}`).toContain(MCP_ENDPOINT_URL);
        if (file.lang === "json") {
          expect(JSON.parse(file.snippet), `${client.id} ${file.path}`).toEqual(file.jsonMerge);
        } else {
          expect(file.snippet).toContain(file.tomlTable?.header ?? "missing header");
        }
      }
      if (client.command) {
        expect(client.command, client.id).toContain(MCP_ENDPOINT_URL);
      }
    }
  });

  it("encodes the one-click links the way each client documents", () => {
    const grok = MCP_CLIENTS.find((client) => client.id === "grok-build")?.installLink ?? "";
    const config = new URL(grok).searchParams.get("config") ?? "";
    expect(JSON.parse(Buffer.from(config, "base64").toString("utf8"))).toEqual({ url: MCP_ENDPOINT_URL });

    const vscode = MCP_CLIENTS.find((client) => client.id === "vscode")?.installLink ?? "";
    expect(JSON.parse(decodeURIComponent(vscode.slice("vscode:mcp/install?".length)))).toMatchObject({
      type: "http",
      url: MCP_ENDPOINT_URL
    });

    const claude = MCP_CLIENTS.find((client) => client.id === "claude")?.installLink ?? "";
    expect(new URL(claude).searchParams.get("connectorUrl")).toBe(MCP_ENDPOINT_URL);
    expect(new URL(claude).searchParams.get("modal")).toBe("add-custom-connector");
  });
});

describe("setup manifest and guide", () => {
  const manifest = buildSetupManifest();

  it("carries the skill, the rules section and one entry per client", () => {
    expect(manifest.clients.map((client) => client.id)).toEqual(MCP_CLIENTS.map((client) => client.id));
    expect(manifest.skill.files[0]?.path).toBe("SKILL.md");
    expect(manifest.rulesSection.content.startsWith(AGENTS_SECTION_START)).toBe(true);
    expect(manifest.rulesSection.content.trimEnd().endsWith(AGENTS_SECTION_END)).toBe(true);
  });

  it("only offers project files the CLI can write without leaving the project", () => {
    for (const client of manifest.clients) {
      const path = client.projectFile?.path;
      if (path) {
        expect(path.startsWith("~"), client.id).toBe(false);
        expect(path.startsWith("/"), client.id).toBe(false);
        expect(path.includes(".."), client.id).toBe(false);
      }
    }
  });

  it("publishes a setup guide that names every client and matches the copy prompt", () => {
    const guide = buildSetupGuideMarkdown();
    for (const client of MCP_CLIENTS) {
      expect(guide, client.id).toContain(`### ${client.name}`);
    }
    expect(SELF_SETUP_PROMPT).toContain(`${SITE_ORIGIN}${SETUP_GUIDE_PATH}`);
    expect(getAiGuides().map((entry) => entry.path)).toContain(SETUP_GUIDE_PATH);
  });
});

describe("page-level AI actions", () => {
  it("derives the Markdown twin and registry name of every kind", () => {
    expect(markdownPathOf("brand", "stripe")).toBe("/md/catalog/stripe.md");
    expect(markdownPathOf("component", "kpi-strip")).toBe("/md/components/kpi-strip.md");
    expect(registryNameOf("template", "kestrel")).toBe("tpl-kestrel");
    expect(registryNameOf("brand", "stripe")).toBe("design-stripe");
  });

  it("points assistants at the Markdown twin and offers v0 only for registry code", () => {
    const brand = { kind: "brand", id: "stripe", name: "Stripe" } as const;
    expect(buildAssetPrompt(brand)).toContain(`${SITE_ORIGIN}/md/catalog/stripe.md`);
    expect(buildAiActionLinks(brand).map((link) => link.id)).toEqual(["chatgpt", "claude", "grok-build"]);

    const block = { kind: "component", id: "kpi-strip", name: "KPI strip", registryName: "blocks/kpi-strip" } as const;
    const v0 = buildAiActionLinks(block).find((link) => link.id === "v0");
    expect(decodeURIComponent(v0?.href ?? "")).toContain(`${SITE_ORIGIN}/r/blocks/kpi-strip.json`);
  });
});
