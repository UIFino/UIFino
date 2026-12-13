import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { MAX_INLINE_IMAGE_BYTES } from "@/core/mcp/tools/get-preview-image";
import { getAiAssetCatalog } from "@/registry/ai";
import { BREAKDOWN_ITEMS } from "@/registry/videos/library";

/**
 * Every asset an agent can fetch must also be something it can look at. New
 * brands used to ship without a thumbnail and nothing noticed: these checks
 * fail the gate instead.
 */

const { cards } = getAiAssetCatalog();
const publicFile = (path: string) => join(process.cwd(), "public", path);

/** Breakdowns analyse somebody else's film and only link to it, so they carry no image. */
const BREAKDOWN_IDS = new Set(BREAKDOWN_ITEMS.map((entry) => entry.id));

describe("AI preview images", () => {
  it("every asset except film breakdowns has at least one preview", () => {
    const missing = cards
      .filter((card) => !(card.kind === "video" && BREAKDOWN_IDS.has(card.id)))
      .filter((card) => card.previews.length === 0)
      .map((card) => card.ref);
    expect(missing).toEqual([]);
  });

  it("app brands offer their App Store screens, cover first", () => {
    const apps = cards.filter((card) => card.kind === "brand" && card.facets.platform === "app");
    expect(apps.length).toBeGreaterThan(0);
    for (const app of apps) {
      expect(app.previews[0]?.id).toBe("cover");
      expect(app.previews.length).toBeGreaterThan(1);
    }
  });

  it("every preview file exists and is small enough to show to a model", () => {
    const problems: string[] = [];
    for (const card of cards) {
      for (const preview of card.previews) {
        const file = publicFile(preview.path);
        if (!existsSync(file)) {
          problems.push(`${card.ref}: ${preview.path} is missing`);
        } else if (statSync(file).size > MAX_INLINE_IMAGE_BYTES) {
          problems.push(`${card.ref}: ${preview.path} is ${statSync(file).size} bytes`);
        }
      }
    }
    expect(problems).toEqual([]);
  });

  it("preview ids are unique within an asset", () => {
    for (const card of cards) {
      const ids = card.previews.map((preview) => preview.id);
      expect(new Set(ids).size, card.ref).toBe(ids.length);
    }
  });
});
