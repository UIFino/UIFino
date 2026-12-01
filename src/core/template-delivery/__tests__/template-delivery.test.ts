import { inflateRawSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { buildShadcnRegistryIndex, buildShadcnRegistryItem } from "@/core/ai-delivery";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";
import { ledgerTelemetryAdmin } from "@/registry/templates/ledger-telemetry-admin/meta";
import { obsidianSaasKit } from "@/registry/templates/obsidian-saas-kit/meta";
import { tieredPricingPage } from "@/registry/templates/tiered-pricing-page/meta";
import {
  buildScopedTemplateSkinCss,
  buildTemplateNativeScopedCss,
  formatTemplateDirectoryTree,
  getDefaultSourceFilePath,
  getTemplateFiles,
  resolveTemplateSkin,
  resolveTemplateSkinOptions
} from "..";
import { buildTemplateZipArchive } from "../zip";

function readZipLocalEntries(zip: Uint8Array): Record<string, string> {
  const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  const decoder = new TextDecoder();
  const entries: Record<string, string> = {};
  let offset = 0;

  while (offset + 4 <= zip.byteLength) {
    const signature = view.getUint32(offset, true);
    if (signature !== 0x04034b50) break;

    const method = view.getUint16(offset + 8, true);
    const compressedSize = view.getUint32(offset + 18, true);
    const nameLength = view.getUint16(offset + 26, true);
    const extraLength = view.getUint16(offset + 28, true);

    const nameStart = offset + 30;
    const dataStart = nameStart + nameLength + extraLength;
    const dataEnd = dataStart + compressedSize;

    const entryName = decoder.decode(zip.subarray(nameStart, nameStart + nameLength));
    const payload = zip.subarray(dataStart, dataEnd);
    const raw = method === 8 ? inflateRawSync(payload) : payload;
    entries[entryName] = decoder.decode(raw);

    offset = dataEnd;
  }

  return entries;
}

describe("template-delivery core engine", () => {
  it("returns verbatim multi-file project sources for gold starter obsidian-saas-kit", () => {
    const files = getTemplateFiles(obsidianSaasKit);
    expect(Object.keys(files).length).toBeGreaterThanOrEqual(15);
    expect(files["DESIGN.md"]).toBeTruthy();
    expect(files["package.json"]).toContain('"next"');
    expect(files["src/styles/tokens.css"]).toContain("--tpl-canvas");
    expect(files["src/styles/tokens.css"]).toContain('[data-tpl-mode="dark"]');
    expect(files["src/components/shell.tsx"]).toContain("ObsidianShell");
    expect(files["src/app/page.tsx"]).toContain("ObsidianHomeView");
    expect(files["src/app/pricing/page.tsx"]).toContain("ObsidianPricingView");
    expect(files["src/app/changelog/page.tsx"]).toContain("ObsidianChangelogView");
    expect(files["src/app/docs/page.tsx"]).toContain("ObsidianDocsView");
    expect(files["src/app/login/page.tsx"]).toContain("ObsidianLoginView");
    expect(files["src/app/page.tsx"]).not.toContain("@/");
  });

  it("returns modular split sections for gold single-page tiered-pricing-page", () => {
    const files = getTemplateFiles(tieredPricingPage);
    expect(files["DESIGN.md"]).toContain("Tiered Pricing Page");
    expect(files["src/styles/tokens.css"]).toContain("--tpl-accent");
    expect(files["src/components/tier-cards.tsx"]).toContain("TierCards");
    expect(files["src/components/plan-comparison.tsx"]).toContain("PlanComparison");
    expect(files["src/components/pricing-faq.tsx"]).toContain("PricingFaq");
    expect(files["src/app/pricing/page.tsx"]).toContain("TieredPricingView");
  });

  it("synthesizes clean runnable starter files for draft templates without filesSource", () => {
    const files = getTemplateFiles(ledgerTelemetryAdmin);
    expect(files["DESIGN.md"]).toContain(ledgerTelemetryAdmin.name);
    expect(files["package.json"]).toContain(ledgerTelemetryAdmin.id);
    expect(files["src/components/shell.tsx"]).toContain("TemplateShell");
    expect(files["src/app/page.tsx"]).toBeTruthy();
    expect(files["src/app/invoices/page.tsx"]).toBeTruthy();
  });

  it("builds deterministic ASCII directory trees and chooses smart default files", () => {
    const files = getTemplateFiles(obsidianSaasKit);
    const tree = formatTemplateDirectoryTree(obsidianSaasKit.id, files);
    expect(tree.startsWith("obsidian-saas-kit/\n")).toBe(true);
    expect(tree).toContain("├── src/");
    expect(tree).toContain("DESIGN.md");
    expect(getDefaultSourceFilePath(files)).toBe("src/app/page.tsx");
    expect(getDefaultSourceFilePath(getTemplateFiles(tieredPricingPage))).toBe(
      "src/app/pricing/page.tsx"
    );
  });

  it("packages valid ZIP binary archives whose local headers inflate back verbatim", () => {
    const files = getTemplateFiles(obsidianSaasKit);
    const zip = buildTemplateZipArchive(obsidianSaasKit.id, files);

    // Check PK\x03\x04 local file header magic bytes
    expect(zip[0]).toBe(0x50);
    expect(zip[1]).toBe(0x4b);
    expect(zip[2]).toBe(0x03);
    expect(zip[3]).toBe(0x04);

    const extracted = readZipLocalEntries(zip);
    for (const [relPath, content] of Object.entries(files)) {
      expect(extracted[`${obsidianSaasKit.id}/${relPath}`]).toBe(content);
    }
  });

  it("exposes multi-file template items in shadcn /r registry output", () => {
    const item = buildShadcnRegistryItem("tpl-obsidian-saas-kit");
    expect(item).not.toBeNull();
    expect(item?.dependencies).toContain("lucide-react");
    expect(item?.files.length).toBeGreaterThanOrEqual(15);
    expect(item?.files.some((f) => f.target === "src/app/pricing/page.tsx")).toBe(true);

    const index = buildShadcnRegistryIndex();
    const indexEntry = index.items.find((entry) => entry.name === "tpl-obsidian-saas-kit");
    expect(indexEntry?.files.length).toBeGreaterThanOrEqual(15);
  });

  it("resolves compatible skins and rewrites tokens.css + DESIGN.md consistently across files and registry", () => {
    const options = resolveTemplateSkinOptions(obsidianSaasKit, ALL_WORKBENCH_SKINS);
    expect(options.length).toBeGreaterThanOrEqual(2);
    expect(options[0]?.isDefault).toBe(true);

    const altSkin = resolveTemplateSkin(obsidianSaasKit, ALL_WORKBENCH_SKINS, "clean-saas");
    expect(altSkin.id).toBe("clean-saas");
    expect(altSkin.isDefault).toBe(false);

    const adaptedFiles = getTemplateFiles(obsidianSaasKit, altSkin);
    expect(adaptedFiles["src/styles/tokens.css"]).toContain(altSkin.dark.accent);
    expect(adaptedFiles["src/styles/tokens.css"]).toContain("--tpl-canvas");
    expect(adaptedFiles["DESIGN.md"]).toContain("Active UIFino Skin Applied");
    expect(adaptedFiles["DESIGN.md"]).toContain("clean-saas");

    const scopedCss = buildScopedTemplateSkinCss("stage-1", altSkin, "light");
    expect(scopedCss).toContain('[data-tpl-skin-scope="stage-1"][data-tpl-skin-scope="stage-1"]');
    expect(scopedCss).toContain("[data-tpl-kit][data-tpl-mode=\"light\"]");
    expect(scopedCss).toContain(altSkin.light.canvas);

    const nativeScoped = buildTemplateNativeScopedCss(
      "stage-native",
      obsidianSaasKit.filesSource?.["src/styles/tokens.css"],
      "dark"
    );
    expect(nativeScoped).toContain('[data-tpl-skin-scope="stage-native"]');
    expect(nativeScoped).toContain("--tpl-canvas:");
    expect(nativeScoped).toContain("--tpl-accent:");

    const registryItem = buildShadcnRegistryItem("tpl-obsidian-saas-kit", {
      skinId: "clean-saas"
    });
    const tokensFile = registryItem?.files.find((f) => f.target === "src/styles/tokens.css");
    expect(tokensFile?.content).toContain(altSkin.dark.accent);
  });
});
