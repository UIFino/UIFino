import { describe, expect, it } from "vitest";
import { GET as getComponentRegistryItem } from "@/app/r/components/[category]/[name]/route";
import { buildShadcnRegistryItem, compileOneShotAiRecipe } from "@/core/ai-delivery";

describe("core/ai-delivery component registry", () => {
  it("applies skin, radius, density, and mode overrides to shadcn registry items", () => {
    const item = buildShadcnRegistryItem("pricing-3tier-divided.json", {
      skinId: "editorial-serif",
      radius: 16,
      density: "spacious",
      mode: "light",
      expectedKind: "component",
      expectedCategory: "pricing"
    });

    expect(item).not.toBeNull();
    expect(item?.name).toBe("pricing-3tier-divided");
    expect(item && "cssVars" in item ? item.cssVars?.light.radius : "").toBe("16px");
    expect(item && "cssVars" in item ? item.cssVars?.dark.radius : "").toBe("16px");

    const tokensFile = item?.files.find((f) => f.path === "styles/uifino-tokens.css");
    expect(tokensFile?.content).toContain(":root {");
    expect(tokensFile?.content).toContain(".dark {");
    expect(tokensFile?.content).toContain("--ui-radius-card: 16px;");
    expect(tokensFile?.content).toContain("--ui-pad-stage: 48px;");
    expect(tokensFile?.content).toContain("--ui-shadow-card:");
    expect(tokensFile?.content).toContain("--ui-highlight:");
    expect(tokensFile?.content).toContain("--ui-font-display: var(--font-serif);");
  });

  it("enforces component kind and exact category matching when constrained", () => {
    expect(
      buildShadcnRegistryItem("pricing-3tier-divided.json", {
        expectedKind: "component",
        expectedCategory: "wrong-cat"
      })
    ).toBeNull();

    expect(
      buildShadcnRegistryItem("style-hairline-grid.json", {
        expectedKind: "component",
        expectedCategory: "pricing"
      })
    ).toBeNull();

    expect(
      buildShadcnRegistryItem("tpl-kestrel-agent-marketing.json", {
        expectedKind: "component",
        expectedCategory: "pricing"
      })
    ).toBeNull();

    expect(
      buildShadcnRegistryItem("design-linear.json", {
        expectedKind: "component",
        expectedCategory: "pricing"
      })
    ).toBeNull();
  });

  it("excludes unpublished draft placeholder components from registry lookup", () => {
    expect(buildShadcnRegistryItem("hero-split-interactive")).toBeNull();
    expect(buildShadcnRegistryItem("motion-smooth-accordion")).toBeNull();
  });

  it("admits newly crafted Wave 2 components into registry lookup", () => {
    const bento = buildShadcnRegistryItem("bento-protocol-grid.json", {
      expectedKind: "component",
      expectedCategory: "bento"
    });
    expect(bento?.name).toBe("bento-protocol-grid");

    const cmdk = buildShadcnRegistryItem("cmdk-protocol-palette.json", {
      expectedKind: "component",
      expectedCategory: "command"
    });
    expect(cmdk?.name).toBe("cmdk-protocol-palette");
  });

  it("recommends only published components in default one-shot recipe", () => {
    const recipe = compileOneShotAiRecipe({
      prompt: "Build a SaaS landing page",
      brandId: "linear",
      styleSlug: "hairline-grid",
      componentIds: []
    });
    expect(recipe).toContain("hero-telemetry-counter, pricing-3tier-divided");
    expect(recipe).not.toContain("motion-smooth-accordion");
  });

  it("rejects mismatched categories and non-component assets on /r/components/[category]/[name]", async () => {
    const okRes = await getComponentRegistryItem(
      new Request(
        "http://localhost:3000/r/components/pricing/pricing-3tier-divided.json?skin=editorial-serif&radius=16&density=spacious&mode=light"
      ),
      { params: Promise.resolve({ category: "pricing", name: "pricing-3tier-divided.json" }) }
    );
    expect(okRes.status).toBe(200);

    const wrongCatRes = await getComponentRegistryItem(
      new Request("http://localhost:3000/r/components/wrong-cat/pricing-3tier-divided.json"),
      { params: Promise.resolve({ category: "wrong-cat", name: "pricing-3tier-divided.json" }) }
    );
    expect(wrongCatRes.status).toBe(404);

    const styleAssetRes = await getComponentRegistryItem(
      new Request("http://localhost:3000/r/components/pricing/style-hairline-grid.json"),
      { params: Promise.resolve({ category: "pricing", name: "style-hairline-grid.json" }) }
    );
    expect(styleAssetRes.status).toBe(404);
  });
});
