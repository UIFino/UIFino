import type {
  InlineDisclosureBadgeTone,
  InlineDisclosureTrailingTone
} from "../inline-disclosure-list";

interface TransactionSeed {
  readonly id: string;
  readonly title: string;
  readonly trailing: string;
  readonly trailingTone?: InlineDisclosureTrailingTone;
  readonly badge?: string;
  readonly badgeTone?: InlineDisclosureBadgeTone;
  readonly details: readonly { readonly label: string; readonly value: string; readonly mono?: boolean }[];
  readonly actionLabel: string;
  readonly feedbackText: string;
}

export const transactionsData: Record<
  "en" | "zh",
  {
    readonly heading: string;
    readonly expandAll: string;
    readonly collapseAll: string;
    readonly items: readonly TransactionSeed[];
  }
> = {
  en: {
    heading: "Transactions",
    expandAll: "Expand all",
    collapseAll: "Collapse all",
    items: [
      {
        id: "tx-stripe",
        title: "Stripe Payout",
        trailing: "+$4,200.00",
        trailingTone: "positive",
        details: [
          { label: "Date", value: "Dec 4" },
          { label: "Method", value: "ACH" },
          { label: "Reference", value: "STR-4821", mono: true }
        ],
        actionLabel: "Receipt",
        feedbackText: "Opened receipt STR-4821"
      },
      {
        id: "tx-linear",
        title: "Linear",
        trailing: "-$96.00",
        details: [
          { label: "Date", value: "Dec 3" },
          { label: "Method", value: "Card ••4021" },
          { label: "Reference", value: "LIN-1094", mono: true }
        ],
        actionLabel: "Receipt",
        feedbackText: "Opened receipt LIN-1094"
      },
      {
        id: "tx-vercel",
        title: "Vercel",
        trailing: "-$40.00",
        details: [
          { label: "Date", value: "Dec 1" },
          { label: "Method", value: "Card ••4021" },
          { label: "Reference", value: "VCL-7732", mono: true }
        ],
        actionLabel: "Receipt",
        feedbackText: "Opened receipt VCL-7732"
      },
      {
        id: "tx-aws",
        title: "AWS",
        trailing: "-$312.40",
        badge: "Pending",
        badgeTone: "warning",
        details: [
          { label: "Date", value: "Nov 29" },
          { label: "Method", value: "Auto-debit" },
          { label: "Reference", value: "AWS-9310", mono: true }
        ],
        actionLabel: "Receipt",
        feedbackText: "Opened receipt AWS-9310"
      }
    ]
  },
  zh: {
    heading: "近期交易",
    expandAll: "全部展开",
    collapseAll: "全部收起",
    items: [
      {
        id: "tx-stripe",
        title: "Stripe 结算入账",
        trailing: "+$4,200.00",
        trailingTone: "positive",
        details: [
          { label: "日期", value: "12 月 4 日" },
          { label: "方式", value: "ACH 转账" },
          { label: "单号", value: "STR-4821", mono: true }
        ],
        actionLabel: "回单",
        feedbackText: "已打开回单 STR-4821"
      },
      {
        id: "tx-linear",
        title: "Linear",
        trailing: "-$96.00",
        details: [
          { label: "日期", value: "12 月 3 日" },
          { label: "方式", value: "企业卡 ••4021" },
          { label: "单号", value: "LIN-1094", mono: true }
        ],
        actionLabel: "回单",
        feedbackText: "已打开回单 LIN-1094"
      },
      {
        id: "tx-vercel",
        title: "Vercel",
        trailing: "-$40.00",
        details: [
          { label: "日期", value: "12 月 1 日" },
          { label: "方式", value: "企业卡 ••4021" },
          { label: "单号", value: "VCL-7732", mono: true }
        ],
        actionLabel: "回单",
        feedbackText: "已打开回单 VCL-7732"
      },
      {
        id: "tx-aws",
        title: "AWS",
        trailing: "-$312.40",
        badge: "处理中",
        badgeTone: "warning",
        details: [
          { label: "日期", value: "11 月 29 日" },
          { label: "方式", value: "自动扣款" },
          { label: "单号", value: "AWS-9310", mono: true }
        ],
        actionLabel: "回单",
        feedbackText: "已打开回单 AWS-9310"
      }
    ]
  }
};

export const systemChecks = {
  en: {
    heading: "System checks",
    items: [
      {
        id: "api-gateway",
        title: "API Gateway",
        trailing: "14 ms",
        trailingTone: "muted" as const,
        badge: "Healthy",
        badgeTone: "positive" as const,
        details: [
          { label: "Region", value: "us-east-1", mono: true },
          { label: "P95", value: "28 ms", mono: true },
          { label: "Last check", value: "12s ago" }
        ]
      },
      {
        id: "primary-db",
        title: "Primary DB",
        trailing: "4 ms",
        trailingTone: "muted" as const,
        badge: "Healthy",
        badgeTone: "positive" as const,
        details: [
          { label: "Region", value: "us-east-1", mono: true },
          { label: "P95", value: "9 ms", mono: true },
          { label: "Last check", value: "12s ago" }
        ]
      },
      {
        id: "webhook-queue",
        title: "Webhook Queue",
        trailing: "180 ms",
        badge: "Degraded",
        badgeTone: "warning" as const,
        details: [
          { label: "Region", value: "eu-west-1", mono: true },
          { label: "P95", value: "340 ms", mono: true },
          { label: "Last check", value: "8s ago" }
        ]
      }
    ]
  },
  zh: {
    heading: "服务检查",
    items: [
      {
        id: "api-gateway",
        title: "API 网关",
        trailing: "14 ms",
        trailingTone: "muted" as const,
        badge: "正常",
        badgeTone: "positive" as const,
        details: [
          { label: "区域", value: "us-east-1", mono: true },
          { label: "P95", value: "28 ms", mono: true },
          { label: "最近探测", value: "12 秒前" }
        ]
      },
      {
        id: "primary-db",
        title: "主数据库",
        trailing: "4 ms",
        trailingTone: "muted" as const,
        badge: "正常",
        badgeTone: "positive" as const,
        details: [
          { label: "区域", value: "us-east-1", mono: true },
          { label: "P95", value: "9 ms", mono: true },
          { label: "最近探测", value: "12 秒前" }
        ]
      },
      {
        id: "webhook-queue",
        title: "回调队列",
        trailing: "180 ms",
        badge: "延迟偏高",
        badgeTone: "warning" as const,
        details: [
          { label: "区域", value: "eu-west-1", mono: true },
          { label: "P95", value: "340 ms", mono: true },
          { label: "最近探测", value: "8 秒前" }
        ]
      }
    ]
  }
} as const;
