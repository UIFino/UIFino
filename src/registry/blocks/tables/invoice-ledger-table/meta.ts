import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "invoice-ledger-table",
  category: "tables",
  title: { en: "Invoice ledger table", zh: "账单明细表" },
  description: {
    en: "Responsive invoice table with status filter, summary totals, sortable tabular currency amounts, batch selection export and four states.",
    zh: "响应式账单表格，支持状态筛选、三栏金额汇总、等宽金额排序、多选批量导出及四种状态。"
  },
  tags: ["tables", "invoices", "billing", "sort", "filter", "export"],
  reference: {
    url: "https://dashboard.stripe.com/invoices",
    note: "Clean SaaS invoice list with summary totals, status filter and right-aligned tabular amounts"
  },
  defaultSkin: "vercel",
  defaultMode: "light"
};
