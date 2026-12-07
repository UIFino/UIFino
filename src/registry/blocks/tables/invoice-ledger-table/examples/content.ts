import type { InvoiceLedgerLabels, InvoiceRow } from "../invoice-ledger-table";

export interface InvoiceLedgerContent {
  readonly title: string;
  readonly rows: readonly InvoiceRow[];
  readonly labels: InvoiceLedgerLabels;
}

const enRows: readonly InvoiceRow[] = [
  { id: "inv-2048", number: "INV-2048", customer: "Brightlane · Pro", status: "paid", dueDate: "Dec 15", amountCents: 240000 },
  { id: "inv-2047", number: "INV-2047", customer: "Vela Systems · Scale", status: "paid", dueDate: "Dec 12", amountCents: 192000 },
  { id: "inv-2046", number: "INV-2046", customer: "Kanso Studio · Pro", status: "open", dueDate: "Dec 20", amountCents: 140000 },
  { id: "inv-2045", number: "INV-2045", customer: "Northstar Labs · Growth", status: "paid", dueDate: "Dec 04", amountCents: 180000 },
  { id: "inv-2044", number: "INV-2044", customer: "Solace Cloud · Pro", status: "overdue", dueDate: "Nov 28", amountCents: 90000 },
  { id: "inv-2043", number: "INV-2043", customer: "Fieldwork · Starter", status: "void", dueDate: "Nov 19", amountCents: 48000 }
];

const zhRows: readonly InvoiceRow[] = [
  { id: "inv-2048", number: "INV-2048", customer: "Brightlane · 专业版", status: "paid", dueDate: "12月15日", amountCents: 240000 },
  { id: "inv-2047", number: "INV-2047", customer: "Vela Systems · 旗舰版", status: "paid", dueDate: "12月12日", amountCents: 192000 },
  { id: "inv-2046", number: "INV-2046", customer: "Kanso Studio · 专业版", status: "open", dueDate: "12月20日", amountCents: 140000 },
  { id: "inv-2045", number: "INV-2045", customer: "Northstar Labs · 成长版", status: "paid", dueDate: "12月04日", amountCents: 180000 },
  { id: "inv-2044", number: "INV-2044", customer: "Solace Cloud · 专业版", status: "overdue", dueDate: "11月28日", amountCents: 90000 },
  { id: "inv-2043", number: "INV-2043", customer: "Fieldwork · 基础版", status: "void", dueDate: "11月19日", amountCents: 48000 }
];

export const content: Record<"en" | "zh", InvoiceLedgerContent> = {
  en: {
    title: "Invoices",
    rows: enRows,
    labels: {
      search: "Search invoices",
      clearSearch: "Clear search",
      filter: "Status",
      all: "All",
      paid: "Paid",
      open: "Open",
      overdue: "Overdue",
      voided: "Void",
      export: "Export",
      exportCsv: "Export CSV",
      exportedSuffix: "invoices exported",
      total: "Total",
      colInvoice: "Invoice",
      colStatus: "Status",
      colDue: "Due",
      colAmount: "Amount",
      selectAll: "Select all invoices",
      selectRow: "Select",
      selected: "selected",
      clear: "Clear",
      emptyTitle: "No invoices yet",
      emptyDescription: "Issued customer invoices will appear here.",
      noMatchTitle: "No invoices found",
      noMatchDescription: "Nothing matches your search or filter.",
      resetFilters: "Clear filters",
      errorTitle: "Couldn't load invoices",
      errorDescription: "The billing API didn't respond. Try again in a moment.",
      retry: "Try again"
    }
  },
  zh: {
    title: "账单",
    rows: zhRows,
    labels: {
      search: "搜索账单",
      clearSearch: "清除搜索",
      filter: "状态",
      all: "全部",
      paid: "已付",
      open: "待付",
      overdue: "逾期",
      voided: "作废",
      export: "导出",
      exportCsv: "导出 CSV",
      exportedSuffix: "张账单已导出",
      total: "总计",
      colInvoice: "账单",
      colStatus: "状态",
      colDue: "到期日",
      colAmount: "金额",
      selectAll: "全选账单",
      selectRow: "选择",
      selected: "项已选",
      clear: "清除",
      emptyTitle: "暂无账单",
      emptyDescription: "签发后的客户账单会显示在这里。",
      noMatchTitle: "没有找到账单",
      noMatchDescription: "没有符合搜索或筛选条件的账单。",
      resetFilters: "清除筛选",
      errorTitle: "账单加载失败",
      errorDescription: "计费接口未响应，请稍后重试。",
      retry: "重试"
    }
  }
};
