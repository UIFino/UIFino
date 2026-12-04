import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "quota-usage-card",
  category: "stats",
  title: { en: "Segmented quota & usage card", zh: "配额分段用量面板" },
  description: {
    en: "Billing-cycle resource panel with a proportional multi-segment storage bar, per-quota threshold alerts, configurable spend cap dialog and four operational states.",
    zh: "含多段占比存储条、席位与算力分项预警、月度超额封顶设置弹窗的账期配额面板，配齐加载、空态与异常恢复四态。"
  },
  tags: ["stats", "quota", "usage", "billing", "progress", "storage"],
  reference: {
    url: "https://vercel.com/docs/pricing/manage-and-optimize-usage",
    note: "Segmented cycle usage breakdown with inline spend cap controls and threshold badges"
  },
  defaultSkin: "vercel",
  defaultMode: "light"
};
