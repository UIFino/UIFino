import type { QuotaCycleData, QuotaUsageLabels } from "../quota-usage-card";

export interface QuotaUsageBundle {
  readonly ready: QuotaCycleData;
  readonly error: QuotaCycleData;
  readonly labels: QuotaUsageLabels;
}

const enCycle: QuotaCycleData = {
  title: "Usage",
  plan: "Pro",
  period: "Dec 1 – Dec 31",
  currentSpend: "$42.00",
  storageLabel: "Storage",
  storageSummary: "38.4 / 50 GB",
  defaultLimitValue: "100",
  defaultPauseOnLimit: true,
  limitOptions: [
    { value: "50", label: "$50" },
    { value: "100", label: "$100" },
    { value: "250", label: "$250" }
  ],
  segments: [
    { id: "db", label: "Database", used: "22.0 GB", percent: 44, slot: 1 },
    { id: "media", label: "Media", used: "11.6 GB", percent: 23.2, slot: 2 },
    { id: "backups", label: "Backups", used: "4.8 GB", percent: 9.6, slot: 3 }
  ],
  meters: [
    {
      id: "bandwidth",
      label: "Bandwidth",
      used: "74",
      limit: "100 GB",
      percent: 74
    },
    {
      id: "requests",
      label: "Edge Requests",
      used: "6.4M",
      limit: "10M",
      percent: 64
    },
    {
      id: "builds",
      label: "Build Minutes",
      used: "640",
      limit: "600 min",
      percent: 100,
      overage: true
    }
  ]
};

const zhCycle: QuotaCycleData = {
  title: "用量",
  plan: "Pro",
  period: "12月1日 – 12月31日",
  currentSpend: "¥298.00",
  storageLabel: "存储",
  storageSummary: "38.4 / 50 GB",
  defaultLimitValue: "700",
  defaultPauseOnLimit: true,
  limitOptions: [
    { value: "350", label: "¥350" },
    { value: "700", label: "¥700" },
    { value: "1800", label: "¥1,800" }
  ],
  segments: [
    { id: "db", label: "数据库", used: "22.0 GB", percent: 44, slot: 1 },
    { id: "media", label: "媒体", used: "11.6 GB", percent: 23.2, slot: 2 },
    { id: "backups", label: "备份", used: "4.8 GB", percent: 9.6, slot: 3 }
  ],
  meters: [
    {
      id: "bandwidth",
      label: "带宽",
      used: "74",
      limit: "100 GB",
      percent: 74
    },
    {
      id: "requests",
      label: "边缘请求",
      used: "640 万",
      limit: "1,000 万",
      percent: 64
    },
    {
      id: "builds",
      label: "构建时长",
      used: "640",
      limit: "600 分钟",
      percent: 100,
      overage: true
    }
  ]
};

export const content: Record<"en" | "zh", QuotaUsageBundle> = {
  en: {
    ready: enCycle,
    error: {
      ...enCycle,
      errorMessage: "Metering sync delayed by 15m."
    },
    labels: {
      spendLimit: "Spend limit",
      dialogTitle: "Spend limit",
      amountLabel: "Monthly cap",
      pauseLabel: "Pause deployments at limit",
      cancel: "Cancel",
      save: "Save",
      emptyTitle: "No usage recorded",
      emptyDescription: "Metrics appear once traffic hits your project.",
      emptyAction: "Load sample",
      retry: "Refresh"
    }
  },
  zh: {
    ready: zhCycle,
    error: {
      ...zhCycle,
      errorMessage: "用量统计同步延迟约 15 分钟。"
    },
    labels: {
      spendLimit: "消费上限",
      dialogTitle: "消费上限",
      amountLabel: "月度上限",
      pauseLabel: "达上限后暂停部署",
      cancel: "取消",
      save: "保存",
      emptyTitle: "暂无用量记录",
      emptyDescription: "项目产生请求或构建后将在此展示用量。",
      emptyAction: "载入示例",
      retry: "刷新"
    }
  }
};
