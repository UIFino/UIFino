import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "artifact-split-pane",
  category: "ai-chat",
  title: { en: "Chat & artifact split pane", zh: "对话与产物分栏" },
  description: {
    en: "Two-pane AI workspace pairing a compact chat thread with a versioned preview, code and diff inspector.",
    zh: "左侧对话流与右侧多版本预览、源码、差异页签联动的双栏工作区，窄屏自动上下叠放。"
  },
  tags: ["ai-chat", "artifact", "split-pane", "code", "tabs"],
  reference: {
    url: "https://v0.dev",
    note: "Minimal chat thread paired with a single-row header artifact inspector"
  },
  defaultSkin: "vercel",
  defaultMode: "light"
};
