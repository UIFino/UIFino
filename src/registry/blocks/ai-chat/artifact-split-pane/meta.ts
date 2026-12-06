import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "artifact-split-pane",
  category: "ai-chat",
  title: { en: "Conversation & artifact split pane", zh: "对话与产物双栏工作台" },
  description: {
    en: "Two-pane AI workspace pairing an instruction thread on the left with a versioned preview, source and diff artifact inspector on the right, stacking cleanly on narrow screens.",
    zh: "左侧指令对话流与右侧多版本预览、源码、变更对比页签联动的双栏工作台，窄屏自动上下叠放，配齐加载、空态与报错恢复四态。"
  },
  tags: ["ai-chat", "artifact", "split-pane", "workbench", "code", "tabs"],
  reference: {
    url: "https://v0.dev",
    note: "Compact left chat rail linked to a multi-tab versioned artifact pane on the right"
  },
  defaultSkin: "vercel",
  defaultMode: "light"
};
