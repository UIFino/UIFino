import type { QuotaCycleData, QuotaUsageLabels } from "../quota-usage-card";

export interface QuotaUsageBundle {
  readonly ready: QuotaCycleData;
  readonly error: QuotaCycleData;
  readonly labels: QuotaUsageLabels;
}

const enCycle: QuotaCycleData = {
  title: "OrthoGrid · Cycle Quotas",
  planBadge: "Survey Team",
  cycleWindow: "Billing cycle Nov 12 – Dec 12, 2026 · 8\u00A0days\u00A0remaining",
  currentBill: "$284.40",
  billBreakdown: "$248.00 base + $36.40 GPU overage",
  storageTitle: "Geospatial raster & point-cloud storage",
  storageSummary: "418.6 GB / 500 GB (83.7%)",
  defaultCapValue: "150",
  defaultHardStop: true,
  capOptions: [
    { value: "50", label: "$50 / mo" },
    { value: "150", label: "$150 / mo" },
    { value: "400", label: "$400 / mo" }
  ],
  segments: [
    {
      id: "seg-ortho",
      label: "COG Orthomosaics",
      usedText: "246.0 GB",
      percent: 49.2,
      slot: 1
    },
    {
      id: "seg-lidar",
      label: "LAZ LiDAR Tiles",
      usedText: "124.2 GB",
      percent: 24.8,
      slot: 2
    },
    {
      id: "seg-dem",
      label: "DEM Contours",
      usedText: "48.4 GB",
      percent: 9.7,
      slot: 3
    }
  ],
  meters: [
    {
      id: "m-gpu",
      title: "GPU Aerotriangulation Hours",
      detail: "Dense mesh reconstruction on A10G worker nodes ($4.55/hr\u00A0overage)",
      usedText: "48.0 hrs",
      limitText: "40 hrs",
      percent: 100,
      statusLabel: "8.0 hrs overage",
      tone: "warning"
    },
    {
      id: "m-tiles",
      title: "XYZ Map Tile Edge Requests",
      detail: "Cached WMTS & Mapbox Vector Tile delivery across field\u00A0tablets",
      usedText: "6.42M",
      limitText: "10M reqs",
      percent: 64.2,
      statusLabel: "Within quota",
      tone: "normal"
    },
    {
      id: "m-seats",
      title: "Licensed Photogrammetrist Seats",
      detail: "Active RTK ground-control and QA\u00A0review\u00A0accounts",
      usedText: "11",
      limitText: "12 seats",
      percent: 91.6,
      statusLabel: "1 seat free",
      tone: "normal"
    }
  ]
};

const zhCycle: QuotaCycleData = {
  title: "正射图云 · 账期资源配额与用量",
  planBadge: "测绘团队版",
  cycleWindow: "计费周期 2026-11-12 至 12-12 · 距账单结算还剩 8 天",
  currentBill: "¥2,060.00",
  billBreakdown: "¥1,800 基础套餐 + ¥260 算力按量",
  storageTitle: "实景三维与正射影像存储分项",
  storageSummary: "418.6 GB / 500 GB（已用 83.7%）",
  defaultCapValue: "1000",
  defaultHardStop: true,
  capOptions: [
    { value: "300", label: "¥300 / 月" },
    { value: "1000", label: "¥1,000 / 月" },
    { value: "3000", label: "¥3,000 / 月" }
  ],
  segments: [
    {
      id: "seg-ortho",
      label: "COG 正射影像切片",
      usedText: "246.0 GB",
      percent: 49.2,
      slot: 1
    },
    {
      id: "seg-lidar",
      label: "LAZ 机载激光点云",
      usedText: "124.2 GB",
      percent: 24.8,
      slot: 2
    },
    {
      id: "seg-dem",
      label: "等高线与高程模型",
      usedText: "48.4 GB",
      percent: 9.7,
      slot: 3
    }
  ],
  meters: [
    {
      id: "m-gpu",
      title: "GPU 空三加密与倾斜重建机时",
      detail: "A10G 算力集群密集匹配机时（超出套餐按 ¥32.5 / 小时计费）",
      usedText: "48.0 小时",
      limitText: "含 40 小时",
      percent: 100,
      statusLabel: "已超额 8.0 小时",
      tone: "warning"
    },
    {
      id: "m-tiles",
      title: "WMTS 瓦片边缘分发请求",
      detail: "外业平板端与业主审图链接的全球边缘节点切片拉取量",
      usedText: "642 万次",
      limitText: "1,000 万次",
      percent: 64.2,
      statusLabel: "余量充足",
      tone: "normal"
    },
    {
      id: "m-seats",
      title: "内业解算与像控刺点席位",
      detail: "已激活 RTK 像控点校核与成果质检权限的成员数",
      usedText: "11 人",
      limitText: "12 席位",
      percent: 91.6,
      statusLabel: "剩余 1 席",
      tone: "normal"
    }
  ]
};

export const content: Record<"en" | "zh", QuotaUsageBundle> = {
  en: {
    ready: enCycle,
    error: {
      ...enCycle,
      errorTitle: "Hourly metering rollup delayed",
      errorDetail:
        "GPU worker telemetry from eu-central-2 has been queued since 08:15 UTC. Displayed figures reflect the last verified snapshot; no jobs have been\u00A0throttled."
    },
    labels: {
      manageCap: "Spend cap",
      capActiveBadge: "Cap",
      capDialogTitle: "Configure monthly overage cap",
      capDialogDescription: "Control how GPU reconstruction jobs behave once included hours are exhausted.",
      capBudgetLabel: "Monthly overage ceiling",
      hardStopTitle: "Pause new GPU jobs at ceiling",
      hardStopHint: "Tile serving and surveyor logins remain active when batch jobs pause.",
      cancel: "Cancel",
      saveCap: "Save limit",
      emptyTitle: "No survey usage recorded this cycle",
      emptyDescription: "Upload drone imagery or LiDAR flight logs to begin tracking storage and GPU reconstruction\u00A0hours.",
      emptyAction: "Preview sample usage",
      retryAction: "Refresh metering snapshot"
    }
  },
  zh: {
    ready: zhCycle,
    error: {
      ...zhCycle,
      errorTitle: "小时级计量汇总队列延迟",
      errorDetail:
        "自 08:15 UTC 起算力集群计量回传出现积压，当前展示最近一次核定快照，在途空三解算任务未受限流影响。"
    },
    labels: {
      manageCap: "超额封顶",
      capActiveBadge: "超额封顶",
      capDialogTitle: "设置月度按量超额封顶",
      capDialogDescription: "控制在套餐内机时用尽后，新增倾斜摄影重建任务的自动熔断上限。",
      capBudgetLabel: "月度超额预算上限",
      hardStopTitle: "触达上限后暂停新提交算力任务",
      hardStopHint: "触发算力熔断时，外业瓦片浏览与已有成果下载保持正常开放。",
      cancel: "取消",
      saveCap: "保存设置",
      emptyTitle: "本账期尚无航测用量记录",
      emptyDescription: "上传无人机航片架次或激光雷达原始包后，此处将实时汇总各图层存储占比与解算机时。",
      emptyAction: "查看示例账期用量",
      retryAction: "刷新计量快照"
    }
  }
};
