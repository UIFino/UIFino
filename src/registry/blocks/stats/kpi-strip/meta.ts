import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "kpi-strip",
  category: "stats",
  title: { en: "KPI strip", zh: "指标卡条" },
  description: {
    en: "Three KPI cards with a range switch, hover-scrub sparklines, delta badges, and loading, empty and error states.",
    zh: "三张指标卡：时间范围切换、可悬停读数的趋势线、涨跌标记，以及加载 / 空数据 / 出错状态。"
  },
  tags: ["stats", "kpi", "metrics", "sparkline", "dashboard"]
};
