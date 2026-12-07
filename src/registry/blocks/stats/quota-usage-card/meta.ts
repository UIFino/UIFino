import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "quota-usage-card",
  category: "stats",
  title: { en: "Usage & spend card", zh: "资源用量面板" },
  description: {
    en: "Compact billing-cycle usage card with a segmented storage bar, clean quota meters and a spend limit dialog.",
    zh: "含分段存储占比条、简洁配额进度行与消费上限弹窗的账期用量面板，支持加载、空态与延迟恢复四态。"
  },
  tags: ["stats", "quota", "usage", "billing", "progress", "storage"],
  reference: {
    url: "https://vercel.com/docs/pricing/manage-and-optimize-usage",
    note: "Segmented storage bar paired with minimal single-row quota meters and spend limit control"
  },
  defaultSkin: "vercel",
  defaultMode: "light"
};
