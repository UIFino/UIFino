import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "hero-product-panel",
  category: "hero",
  title: { en: "Hero with deployment panel", zh: "带部署面板的首屏" },
  description: {
    en: "Left-aligned hero with an oversized headline and a wide deployment detail panel that runs off the bottom edge: pipeline, live build log, preview URL and one-click rollback.",
    zh: "左对齐大标题首屏，下方一块宽幅部署详情面板延伸出底边：流水线、实时构建日志、预览地址和一键回滚。"
  },
  tags: ["hero", "landing", "product-ui", "deploy"],
  reference: { url: "https://linear.app", note: "Layout skeleton and restraint only" },
  defaultSkin: "linear",
  defaultMode: "dark"
};
