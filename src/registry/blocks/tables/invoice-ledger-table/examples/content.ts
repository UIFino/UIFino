import type {
  InvoiceLedgerData,
  InvoiceLedgerRow,
  InvoiceLedgerTableLabels
} from "../invoice-ledger-table";

export interface InvoiceLedgerTableBundle {
  readonly ready: InvoiceLedgerData;
  readonly empty: InvoiceLedgerData;
  readonly error: InvoiceLedgerData;
  readonly labels: InvoiceLedgerTableLabels;
}

const enRows: readonly InvoiceLedgerRow[] = [
  {
    id: "inv-1108",
    invoiceNumber: "INV-2026-1108",
    counterparty: "Maasvlakte II Container Terminal",
    referenceNote: "Voyage MV-418E · 42 reefers",
    cycle: "2026-11",
    cycleLabel: "Nov 2026",
    dueDate: "Dec 15, 2026",
    status: "open",
    amountMinor: 1842500
  },
  {
    id: "inv-1104",
    invoiceNumber: "INV-2026-1104",
    counterparty: "Elbe Pilotage Brotherhood Hamburg",
    referenceNote: "Port entry & ice-class tug",
    cycle: "2026-11",
    cycleLabel: "Nov 2026",
    dueDate: "Nov 28, 2026",
    status: "overdue",
    amountMinor: 648000
  },
  {
    id: "inv-1096",
    invoiceNumber: "INV-2026-1096",
    counterparty: "Port of Antwerp-Bruges Towage",
    referenceNote: "Berth K-734 wharfage",
    cycle: "2026-10",
    cycleLabel: "Oct 2026",
    dueDate: "Nov 14, 2026",
    status: "paid",
    amountMinor: 1290400
  },
  {
    id: "inv-1089",
    invoiceNumber: "INV-2026-1089",
    counterparty: "Skagerrak Marine Cold Survey",
    referenceNote: "USDA pulp probe certification",
    cycle: "2026-10",
    cycleLabel: "Oct 2026",
    dueDate: "Nov 05, 2026",
    status: "paid",
    amountMinor: 392000
  },
  {
    id: "inv-1081",
    invoiceNumber: "INV-2026-1081",
    counterparty: "Baltic Bunker Surcharge Memo",
    referenceNote: "Superseded by revised debit note",
    cycle: "2026-10",
    cycleLabel: "Oct 2026",
    dueDate: "Oct 30, 2026",
    status: "void",
    amountMinor: 215000
  }
];

const zhRows: readonly InvoiceLedgerRow[] = [
  {
    id: "inv-1108",
    invoiceNumber: "INV-2026-1108",
    counterparty: "鹿特丹马斯弗拉克特二期码头",
    referenceNote: "航次 MV-418E · 42 柜冷插吊装费",
    cycle: "2026-11",
    cycleLabel: "2026年11月",
    dueDate: "2026-12-15",
    status: "open",
    amountMinor: 14286000
  },
  {
    id: "inv-1104",
    invoiceNumber: "INV-2026-1104",
    counterparty: "汉堡易北河引航与破冰拖轮局",
    referenceNote: "夜间进港引水及靠泊护航费",
    cycle: "2026-11",
    cycleLabel: "2026年11月",
    dueDate: "2026-11-28",
    status: "overdue",
    amountMinor: 5024000
  },
  {
    id: "inv-1096",
    invoiceNumber: "INV-2026-1096",
    counterparty: "安特卫普布鲁日港务拖轮公司",
    referenceNote: "K-734 泊位停泊与岸电结算",
    cycle: "2026-10",
    cycleLabel: "2026年10月",
    dueDate: "2026-11-14",
    status: "paid",
    amountMinor: 9985000
  },
  {
    id: "inv-1089",
    invoiceNumber: "INV-2026-1089",
    counterparty: "斯卡格拉克海事公估检验行",
    referenceNote: "冷链果心探针铅封公估证书",
    cycle: "2026-10",
    cycleLabel: "2026年10月",
    dueDate: "2026-11-05",
    status: "paid",
    amountMinor: 3042000
  },
  {
    id: "inv-1081",
    invoiceNumber: "INV-2026-1081",
    counterparty: "波罗的海低硫燃油附加调整单",
    referenceNote: "已冲红并重开合并结算单",
    cycle: "2026-10",
    cycleLabel: "2026年10月",
    dueDate: "2026-10-30",
    status: "void",
    amountMinor: 1680000
  }
];

const enBase: InvoiceLedgerData = {
  title: "PortClear · Maritime Freight Ledger",
  subtitle: "Reconcile terminal handling invoices, pilotage disbursements and SEPA clearing statuses.",
  accountBadge: "EUR · SEPA camt.053",
  locale: "en-US",
  currencyCode: "EUR",
  cycleOptions: [
    { value: "all", label: "All cycles" },
    { value: "2026-11", label: "Nov 2026" },
    { value: "2026-10", label: "Oct 2026" }
  ],
  rows: enRows,
  fallbackRows: enRows,
  fallbackCycle: "2026-10"
};

const zhBase: InvoiceLedgerData = {
  title: "港航清分云 · 船东港杂与运费对账单",
  subtitle: "按航次账期核对码头装卸、引水拖轮应付发票与银企回单核销状态。",
  accountBadge: "CNY · 银企直连对账",
  locale: "zh-CN",
  currencyCode: "CNY",
  cycleOptions: [
    { value: "all", label: "全部账期" },
    { value: "2026-11", label: "2026年11月" },
    { value: "2026-10", label: "2026年10月" }
  ],
  rows: zhRows,
  fallbackRows: zhRows,
  fallbackCycle: "2026-10"
};

export const content: Record<"en" | "zh", InvoiceLedgerTableBundle> = {
  en: {
    ready: enBase,
    empty: {
      ...enBase,
      rows: [],
      fallbackRows: enRows,
      fallbackCycle: "2026-10"
    },
    error: {
      ...enBase,
      errorTitle: "SEPA statement sync delayed",
      errorDetail:
        "Deutsche Bank Frankfurt camt.053 intraday feed returned HTTP 502 (code SEPA_RECON_502). Showing last verified ledger snapshot from 06:30 UTC."
    },
    labels: {
      searchPlaceholder: "Search invoice, terminal or voyage…",
      clearSearch: "Clear search",
      cycleAria: "Billing cycle",
      statusAria: "Payment status",
      statusAll: "All statuses",
      statusPaid: "Settled",
      statusOpen: "Awaiting wire",
      statusOverdue: "Overdue",
      statusVoid: "Voided",
      exportAll: "Export CSV",
      exportSelectedPrefix: "Export selected",
      exportSuccessPrefix: "Exported ",
      exportSuccessSuffix: " reconciliation CSV rows",
      dismissNotice: "Dismiss",
      summaryBilled: "Net billed (excl. void)",
      summarySettled: "Settled via SEPA",
      summaryOverdue: "Overdue balance",
      colInvoice: "Invoice & terminal",
      colCycle: "Cycle",
      colStatus: "Status",
      colDue: "Due date",
      colAmount: "Amount",
      selectAll: "Select all visible",
      selectRow: "Select invoice",
      clearSelection: "Clear selection",
      selectedSuffix: "invoices selected",
      emptyCycleTitle: "No port disbursements booked in Dec 2026",
      emptyCycleDescription:
        "Terminal handling and pilotage EDI invoices appear automatically once vessel departure manifests close.",
      emptyCycleAction: "Load Oct 2026 ledger",
      noMatchTitle: "No matching invoices",
      noMatchDescription: "No ledger entries matched the current search term, billing cycle or status filter.",
      resetFilters: "Reset filters",
      retrySync: "Retry SEPA statement sync"
    }
  },
  zh: {
    ready: zhBase,
    empty: {
      ...zhBase,
      rows: [],
      fallbackRows: zhRows,
      fallbackCycle: "2026-10"
    },
    error: {
      ...zhBase,
      errorTitle: "银企直连回单流水同步中断",
      errorDetail:
        "跨境清分专线拉取日内回单超时（错误码 SEPA_RECON_502）。当前展示今日 06:30 核定的最近一次对账快照，可重试恢复同步。"
    },
    labels: {
      searchPlaceholder: "搜索发票号、码头或航次…",
      clearSearch: "清空搜索",
      cycleAria: "账期筛选",
      statusAria: "核销状态筛选",
      statusAll: "全部状态",
      statusPaid: "已核销",
      statusOpen: "待付款",
      statusOverdue: "已逾期",
      statusVoid: "已冲红",
      exportAll: "导出对账单",
      exportSelectedPrefix: "导出已选",
      exportSuccessPrefix: "已导出 ",
      exportSuccessSuffix: " 条 CSV 对账单明细",
      dismissNotice: "关闭",
      summaryBilled: "本期有效应付总额",
      summarySettled: "银企已核销金额",
      summaryOverdue: "逾期未付余额",
      colInvoice: "发票号与收款港务方",
      colCycle: "所属账期",
      colStatus: "付款状态",
      colDue: "到期日",
      colAmount: "结算金额",
      selectAll: "全选当前可见",
      selectRow: "勾选发票",
      clearSelection: "取消勾选",
      selectedSuffix: "张发票已选",
      emptyCycleTitle: "2026年12月账期暂无港杂发票",
      emptyCycleDescription: "船舶离港舱单签发后，码头装卸费与引水结算单会自动归集至本账本。",
      emptyCycleAction: "载入 10 月历史对账单",
      noMatchTitle: "未找到匹配的发票记录",
      noMatchDescription: "当前搜索词、所属账期或状态筛选下没有符合条件的发票明细。",
      resetFilters: "重置筛选条件",
      retrySync: "重试银企回单同步"
    }
  }
};
