import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "sliding-pill-nav",
  category: "hover",
  title: { en: "Sliding pill navigation", zh: "共享滑块分段导航" },
  description: {
    en: "Segmented navigation bar with a pointer-following hover preview and a spring-driven active pill, roving arrow-key focus and reduced-motion support.",
    zh: "悬停底衬先行预览、选中胶囊平滑横移的分段导航条，支持方向键焦点漫游与减弱动态。"
  },
  tags: ["hover", "tabs", "segmented-control", "pill", "navigation", "motion"],
  reference: { url: "https://vercel.com", note: "Pointer hover highlight gliding behind the active indicator" },
  defaultSkin: "editorial-serif",
  defaultMode: "light"
};
