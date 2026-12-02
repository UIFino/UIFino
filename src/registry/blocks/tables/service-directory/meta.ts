import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "service-directory",
  category: "tables",
  title: { en: "Service directory", zh: "服务目录" },
  description: {
    en: "Searchable, sortable table of running services with a status filter, row selection, and loading, empty and error states.",
    zh: "可搜索、可排序的服务列表：状态筛选、行选择，以及加载 / 空结果 / 出错三种状态。"
  },
  tags: ["table", "search", "sort", "filter", "observability"],
  reference: { url: "https://vercel.com/docs/observability", note: "Dense metrics table with a status filter" }
};
