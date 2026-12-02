import type { ComponentAssetMeta } from "@/core/codegen";
import { TableTelemetryDirectoryDemo } from "./demo";
import { filesSource as tableTelemetryDirectoryFiles } from "./source";

export const tableTelemetryDirectoryMeta: ComponentAssetMeta = {
  id: "table-telemetry-directory",
  name: "Telemetry Directory Table",
  nameZh: "等宽遥测筛选数据表",
  subcat: "Audit Log",
  layout: "data-table",
  archetype: "data-table",
  tags: ["table", "logs", "audit", "filter", "sort", "dashboard", "devtools"],
  descEn:
    "High-density hairline telemetry table featuring live keyword search, status filter capsules, sortable tabular-nums metric columns, row inspection, and skeleton/empty/error states.",
  descZh:
    "配备关键词实时搜索、状态胶囊筛选、可点击表头排序、等宽数值右对齐与骨架/空记录/报错三态的高密度细线遥测数据表。",
  contract: [
    "Wrap the table in a horizontal scroll container so narrow viewports never clip or crush columns.",
    "Right-align numeric P99 latency, error rate, and throughput columns with tabular-nums.",
    "Expose aria-sort on sortable headers and aria-pressed on status filter capsules.",
    "Render table-shaped skeleton rows while loading and an actionable empty state when zero rows match."
  ],
  contractZh: [
    "表格外层包裹横向滚动容器，窄屏设备下不强行挤压或裁切列信息。",
    "P99 延迟、错误率与每分钟请求数等数值列统一右对齐并强制启用等宽数字（tabular-nums）。",
    "可排序表头标注 aria-sort，状态筛选胶囊标注 aria-pressed，保证键盘与读屏无障碍。",
    "加载时渲染贴合真实列结构的骨架行，搜索无匹配时展示可一键重置筛选的空状态。"
  ],
  DemoComponent: TableTelemetryDirectoryDemo,
  filesSource: tableTelemetryDirectoryFiles,
  dependencies: ["lucide-react"],
  propsSpec: [
    {
      name: "title",
      type: "string",
      defaultValue: "required",
      descEn: "Directory table heading shown in the top toolbar.",
      descZh: "顶栏左侧展示的数据表标题。"
    },
    {
      name: "rows",
      type: "readonly TelemetryServiceRow[]",
      defaultValue: "required",
      descEn: "Structured telemetry service entries rendered in the grid.",
      descZh: "结构化服务遥测记录数组，支持实时搜索与排序。"
    },
    {
      name: "status",
      type: '"ready" | "loading" | "error"',
      defaultValue: '"ready"',
      descEn: "Switches between live rows, matching skeleton rows, and error recovery state.",
      descZh: "控制表格的正常数据、骨架加载与拉取失败状态。"
    },
    {
      name: "searchPlaceholder",
      type: "string",
      defaultValue: '"Filter by service…"',
      descEn: "Placeholder copy inside the keyword search input.",
      descZh: "关键词筛选输入框的占位提示文本。"
    },
    {
      name: "statusLabels",
      type: "Record<TelemetryServiceStatus | 'all', string>",
      defaultValue: "DEFAULT_STATUS_LABELS",
      descEn: "Localized display labels for status filter pills and badges.",
      descZh: "状态筛选胶囊与状态徽章的多语言文案映射。"
    },
    {
      name: "columnLabels",
      type: "{ service; region; status; p99; errorRate; throughput }",
      defaultValue: "DEFAULT_COLUMN_LABELS",
      descEn: "Customizable column header labels.",
      descZh: "各表格列标题的可定制文案对象。"
    },
    {
      name: "onRowSelect",
      type: "(row: TelemetryServiceRow) => void",
      defaultValue: "undefined",
      descEn: "Callback fired whenever a user selects a service row.",
      descZh: "点击任意服务行时触发的回调事件。"
    },
    {
      name: "onRetry",
      type: "() => void",
      defaultValue: "undefined",
      descEn: "Retry handler wired to the error state recovery button.",
      descZh: "错误状态下点击重新拉取按钮的回调函数。"
    },
    {
      name: "compact",
      type: "boolean",
      defaultValue: "false",
      descEn: "Condensed 3-row thumbnail mode hiding toolbar controls.",
      descZh: "紧凑缩略图模式，收起顶部筛选条仅展示核心 3 行。"
    }
  ]
};
