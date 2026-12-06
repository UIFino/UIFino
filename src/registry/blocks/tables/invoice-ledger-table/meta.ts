import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "invoice-ledger-table",
  category: "tables",
  title: { en: "Invoice reconciliation ledger table", zh: "账单发票对账表" },
  description: {
    en: "Accounts payable invoice ledger with billing cycle and status filters, live summary totals, right-aligned tabular currency amounts, batch CSV export and four operational states.",
    zh: "支持账期与付款状态筛选、实时汇总栏、等宽右对齐金额排序、多选批量导出对账单及加载、空账期与银企同步异常四态的发票对账表。"
  },
  tags: ["tables", "invoices", "billing", "ledger", "finance", "export"],
  reference: {
    url: "https://dashboard.stripe.com/invoices",
    note: "Billing cycle and payment status filter bar above a right-aligned tabular currency invoice table with batch export"
  },
  defaultSkin: "vercel",
  defaultMode: "light"
};
