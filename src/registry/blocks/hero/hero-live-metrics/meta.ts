import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "hero-live-metrics",
  category: "hero",
  title: { en: "Hero with live metrics", zh: "带实时指标的首屏" },
  description: {
    en: "Centered hero for an infrastructure product. Below the headline a wide panel carries four headline numbers that tick up once on view, and a per-region latency table.",
    zh: "面向基础设施产品的居中首屏。标题下方一块宽幅面板，放四个进入视口时递增一次的核心数字，以及按区域的延迟表。"
  },
  tags: ["hero", "landing", "metrics", "database"],
  reference: {
    url: "https://www.tinybird.co",
    note: "Centered headline with two actions, then one wide bordered panel that opens with real numbers. Content and panel structure are our own."
  },
  defaultSkin: "vercel",
  defaultMode: "dark"
};
