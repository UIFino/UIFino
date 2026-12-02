import type { ComponentAssetMeta } from "@/core/codegen";
import { HeroTelemetryCounterDemo } from "./demo";
import { filesSource as heroTelemetryCounterFiles } from "./source";

export const heroTelemetryCounterMeta: ComponentAssetMeta = {
  id: "hero-telemetry-counter",
  name: "Telemetry Counter Hero",
  nameZh: "遥测计数主视觉",
  subcat: "Stats & Live Data",
  layout: "split-hero",
  archetype: "telemetry-hero",
  tags: ["hero", "counter", "stats", "telemetry", "dark", "saas"],
  descEn:
    "Centered architectural headline anchored by a 4-column tabular metric counter bar and an interactive multi-region latency inspector.",
  descZh:
    "紧凑负字距大标题配四栏等宽跳动指标与可切换区域的边缘遥测预览框，全面响应动态皮肤与圆角密度。",
  contract: [
    "Apply font-variant-numeric: tabular-nums on all animated metrics, percentiles, and latency readouts.",
    "Collapse the 4-column counter grid to 2x2 in narrow containers via @container without horizontal scroll.",
    "Skip count-up animation immediately when prefers-reduced-motion: reduce matches.",
    "Keep interactive region tabs and histogram bars keyboard-focusable with visible focus rings."
  ],
  contractZh: [
    "全部动态计数指标、分位延迟与请求耗时强制启用等宽数字（tabular-nums），消除数值跳动引起的位移抖动。",
    "通过容器查询在窄屏下将四栏指标自动折行成 2×2 共线网格，不产生横向溢出滚动条。",
    "检测到 prefers-reduced-motion: reduce 减弱动态偏好时跳过递增动画直接定格终值。",
    "区域切换标签与延迟柱状条均保持原生按钮语义、键盘可达与清晰焦点环。"
  ],
  DemoComponent: HeroTelemetryCounterDemo,
  filesSource: heroTelemetryCounterFiles,
  dependencies: ["lucide-react"],
  propsSpec: [
    {
      name: "title",
      type: "string",
      defaultValue: "required",
      descEn: "Primary hero headline rendered with tight display tracking.",
      descZh: "首屏核心主标题，采用紧凑负字距展示排版。"
    },
    {
      name: "eyebrow",
      type: "string",
      defaultValue: "undefined",
      descEn: "Optional release badge displayed above the headline.",
      descZh: "主标题上方可选的发布胶囊标签。"
    },
    {
      name: "description",
      type: "string",
      defaultValue: "undefined",
      descEn: "Concise supporting copy shown in full stage mode.",
      descZh: "标准预览模式下展示的精炼副标题导语。"
    },
    {
      name: "primaryLabel",
      type: "string",
      defaultValue: "required",
      descEn: "Primary call-to-action button label.",
      descZh: "主转化行动按钮文案。"
    },
    {
      name: "secondaryLabel",
      type: "string",
      defaultValue: "undefined",
      descEn: "Optional secondary button label for docs or CLI trigger.",
      descZh: "可选次级按钮文案（如查看文档）。"
    },
    {
      name: "metrics",
      type: "readonly HeroTelemetryMetric[]",
      defaultValue: "required",
      descEn: "Four-column animated tabular telemetry counters.",
      descZh: "四栏等宽跳动指标配置数组。"
    },
    {
      name: "regions",
      type: "readonly HeroTelemetryRegion[]",
      defaultValue: "[]",
      descEn: "Interactive multi-region latency histograms and recent trace logs.",
      descZh: "下方产品遥测框的多区域延迟分布与请求轨迹数据。"
    },
    {
      name: "compact",
      type: "boolean",
      defaultValue: "false",
      descEn: "Compact thumbnail mode hiding secondary telemetry console.",
      descZh: "紧凑展示模式，收起底部详表以适配缩略图或窄画布。"
    },
    {
      name: "replayKey",
      type: "number",
      defaultValue: "0",
      descEn: "Increment to replay count-up animations on demand.",
      descZh: "递增该键值即可重播数字滚动递增动效。"
    }
  ]
};
