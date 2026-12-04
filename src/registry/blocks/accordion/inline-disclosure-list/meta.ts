import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "inline-disclosure-list",
  category: "accordion",
  title: { en: "Inline disclosure list", zh: "行内平滑展开列表" },
  description: {
    en: "Structured ledger and policy rows that smoothly expand inline detail panels with asymmetric open and close timing, single or multi-open control and reduced-motion support.",
    zh: "点击列表行原地平滑撑开详情面板，采用展开与收起非对称节奏，支持单开多开控制与减弱动态。"
  },
  tags: ["accordion", "disclosure", "collapse", "ledger", "list", "motion"],
  reference: { url: "https://mercury.com", note: "Account ledger rows expanding wire metadata inline" },
  defaultSkin: "vercel",
  defaultMode: "light"
};
