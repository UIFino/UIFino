import type { ServiceDirectoryLabels, ServiceRow } from "../service-directory";

interface DirectoryContent {
  readonly title: string;
  readonly rows: readonly ServiceRow[];
  readonly labels: ServiceDirectoryLabels;
  readonly missQuery: string;
}

const rows: readonly ServiceRow[] = [
  { id: "auth-gateway", name: "auth-gateway", runtime: "Node 22", release: "v4.12.0", region: "iad1", status: "healthy", p99Ms: 12.4, errorRatePct: 0.01, rpm: 48200 },
  { id: "billing-meter", name: "billing-meter", runtime: "Node 22", release: "v2.9.4", region: "fra1", status: "degraded", p99Ms: 148.6, errorRatePct: 0.42, rpm: 19450 },
  { id: "webhook-relay", name: "webhook-relay", runtime: "Rust", release: "v3.4.1", region: "sin1", status: "healthy", p99Ms: 19.8, errorRatePct: 0.03, rpm: 31800 },
  { id: "search-index", name: "search-index", runtime: "Go 1.24", release: "v1.18.2", region: "sfo1", status: "healthy", p99Ms: 34.2, errorRatePct: 0.02, rpm: 14620 },
  { id: "report-exporter", name: "report-exporter", runtime: "Batch worker", release: "v1.2.0", region: "lhr1", status: "paused", p99Ms: 0, errorRatePct: 0, rpm: 0 },
  { id: "image-resizer", name: "image-resizer", runtime: "Go 1.24", release: "v2.1.7", region: "hnd1", status: "degraded", p99Ms: 112.3, errorRatePct: 0.18, rpm: 8730 }
];

export const content: Record<"en" | "zh", DirectoryContent> = {
  en: {
    title: "Services",
    rows,
    missQuery: "payments-v3",
    labels: {
      search: "Search services",
      clearSearch: "Clear search",
      filter: "Status",
      all: "All",
      healthy: "Healthy",
      degraded: "Degraded",
      paused: "Paused",
      service: "Service",
      region: "Region",
      status: "Status",
      p99: "P99",
      errorRate: "Errors",
      throughput: "Req/min",
      selectAll: "Select all services",
      selectRow: "Select",
      selected: "selected",
      clearSelection: "Clear",
      emptyTitle: "No services found",
      emptyDescription: "Nothing matches your search. Check the spelling or clear the filters.",
      resetFilters: "Clear filters",
      errorTitle: "Couldn't load services",
      errorDescription: "The metrics API didn't respond. Try again in a moment.",
      retry: "Try again",
      unitMs: "ms",
      noData: "No data"
    }
  },
  zh: {
    title: "服务",
    rows,
    missQuery: "payments-v3",
    labels: {
      search: "搜索服务",
      clearSearch: "清除搜索",
      filter: "状态",
      all: "全部",
      healthy: "正常",
      degraded: "降级",
      paused: "已暂停",
      service: "服务",
      region: "区域",
      status: "状态",
      p99: "P99 延迟",
      errorRate: "错误率",
      throughput: "每分钟请求",
      selectAll: "选择全部服务",
      selectRow: "选择",
      selected: "项已选",
      clearSelection: "取消选择",
      emptyTitle: "没有找到服务",
      emptyDescription: "没有符合搜索条件的服务，请检查拼写或清除筛选。",
      resetFilters: "清除筛选",
      errorTitle: "服务列表加载失败",
      errorDescription: "指标接口没有响应，请稍后重试。",
      retry: "重试",
      unitMs: "毫秒",
      noData: "暂无数据"
    }
  }
};
