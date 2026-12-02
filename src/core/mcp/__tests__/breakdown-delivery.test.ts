import { describe, expect, it } from "vitest";
import { BREAKDOWN_ITEMS } from "@/registry/videos/library";
import { deliverVideo, listVideoCards } from "@/registry/ai/video";

describe("breakdowns in the video channel", () => {
  const entry = BREAKDOWN_ITEMS[0];

  it("lists every breakdown as a preview-less video card", () => {
    const cards = listVideoCards().filter((card) => card.facets.layer === "breakdown");
    expect(cards).toHaveLength(BREAKDOWN_ITEMS.length);
    for (const card of cards) {
      expect(card.kind).toBe("video");
      expect(card.previews).toEqual([]);
      expect(card.pagePath).toBe(`/videos/${card.id}`);
      expect(card.facets.sourcePlatform).toBeTruthy();
    }
  });

  it("delivers the analysis as BREAKDOWN.md with a link to the original and no install", () => {
    expect(entry).toBeDefined();
    if (!entry) return;
    const delivery = deliverVideo(entry.id);
    expect(delivery?.primaryPaths).toEqual(["BREAKDOWN.md"]);
    expect(delivery?.files.map((f) => f.path)).toEqual(["BREAKDOWN.md"]);
    expect(delivery?.files[0]?.content).toBe(entry.markdown);
    expect(delivery?.brief).toContain(`Original film: ${entry.source.url} (linked, not hosted)`);
    expect(delivery?.brief).toContain("## How to use");
    expect(delivery?.install).toEqual({});
  });
});
