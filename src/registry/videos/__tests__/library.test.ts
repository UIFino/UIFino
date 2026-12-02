import { describe, expect, it } from "vitest";
import { filterVideos } from "../filter";
import { splitVideoPrompt } from "../library";
import type { VideoCardData } from "../types";

function card(over: Partial<VideoCardData> & { id: string }): VideoCardData {
  return {
    layer: "motion",
    title: { zh: "标题", en: "Title" },
    summary: { zh: "简介", en: "Summary" },
    purposes: ["launch"],
    platforms: ["youtube"],
    tags: [],
    duration: 3,
    width: 1920,
    height: 1080,
    poster: "/p.jpg",
    video: "/v.mp4",
    ...over
  };
}

describe("filterVideos", () => {
  const items = [
    card({ id: "motion-a", layer: "motion", purposes: ["launch"], platforms: ["youtube"] }),
    card({ id: "film-b", layer: "film", purposes: ["tutorial"], platforms: ["bilibili"] }),
    card({ id: "shot-c", layer: "shot", purposes: ["any"], platforms: ["any"], tags: ["focus"] })
  ];

  it("filters by layer", () => {
    expect(filterVideos(items, { layer: "film" }).map((v) => v.id)).toEqual(["film-b"]);
  });

  it("lets entries marked any match every purpose and platform", () => {
    expect(filterVideos(items, { purpose: "launch" }).map((v) => v.id)).toEqual([
      "motion-a",
      "shot-c"
    ]);
    expect(filterVideos(items, { platform: "bilibili" }).map((v) => v.id)).toEqual([
      "film-b",
      "shot-c"
    ]);
  });

  it("combines filters and keyword search over tags", () => {
    expect(filterVideos(items, { query: "focus" }).map((v) => v.id)).toEqual(["shot-c"]);
    expect(filterVideos(items, { layer: "film", purpose: "launch" })).toEqual([]);
  });
});

describe("splitVideoPrompt", () => {
  it("separates the copy-it and learn-the-technique sections", () => {
    const md = "# PROMPT\n\n## 照抄复刻\n按节拍复刻。\n\n## 只学手法\n一句话。\n";
    expect(splitVideoPrompt(md)).toEqual({ copy: "按节拍复刻。", learn: "一句话。" });
  });

  it("returns empty strings for missing sections", () => {
    expect(splitVideoPrompt("# PROMPT only")).toEqual({ copy: "", learn: "" });
  });
});
