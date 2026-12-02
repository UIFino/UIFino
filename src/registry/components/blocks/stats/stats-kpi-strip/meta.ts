import type { ComponentAssetMeta } from "@/core/codegen";
import { StatsKpiStripDemo } from "./demo";
import { filesSource as statsKpiStripFiles } from "./source";

export const statsKpiStripMeta: ComponentAssetMeta = {
  id: "stats-kpi-strip",
  name: "Executive KPI & Trend Cards",
  nameZh: "核心业务指标趋势卡",
  subcat: "KPI",
  layout: "bento-grid",
  archetype: "stats-kpi",
  tags: ["stats", "kpi", "metrics", "dashboard", "chart", "fintech", "shadcn"],
  descEn:
    "Three-column executive KPI cards with timeframe switching, interactive smooth Bezier area sparklines, soft semantic delta pills, executive footer insights, and skeleton/empty/error states.",
  descZh:
    "对标顶级 SaaS 仪表盘的三栏核心经营指标卡，支持时间周期联动、可悬浮擦洗的平滑渐变贝塞尔趋势曲线、柔和涨跌胶囊、双行经营洞察及加载/空态/异常三态。",
  contract: [
    "Render currency and rate readouts in clean sans-serif with tabular-nums to avoid jitter while scrubbing sparklines.",
    "Pair semantic delta pills with explicit + or - signs and directional trend icons.",
    "Keep card elevation restrained via subtle translucent borders, soft gradient sheen, and top-edge highlight in dark mode.",
    "Support matching 3-column loading skeleton, empty data range, and error retry states."
  ],
  contractZh: [
    "金额与比率统一使用清晰现代无衬线字体并开启等宽数字对齐，悬浮擦洗曲线读数时不跳位。",
    "涨跌胶囊同时携带柔和语义底色、方向箭头与明确的正负号，不只依赖单一色差传达含义。",
    "卡片采用低透明度柔和描边、微表面渐变与深色顶光建立层次，彻底告别厚重线框。",
    "完整覆盖等结构骨架加载、无数据空周期与数据源异常重试三种真实后台状态。"
  ],
  DemoComponent: StatsKpiStripDemo,
  filesSource: statsKpiStripFiles,
  dependencies: ["lucide-react"],
  propsSpec: [
    {
      name: "title",
      type: "string",
      defaultValue: "undefined",
      descEn: "Optional section heading aligned with the timeframe switcher.",
      descZh: "顶栏左侧可选的指标区块标题。"
    },
    {
      name: "timeframes",
      type: "readonly KpiTimeframePreset[]",
      defaultValue: "required",
      descEn: "Array of selectable timeframe buckets (e.g. 7d / 30d / 90d) with linked KPI cards and series.",
      descZh: "可切换时间窗口数组（如近 7/30/90 天），联动更新卡片读数与趋势曲线。"
    },
    {
      name: "status",
      type: '"ready" | "loading" | "empty" | "error"',
      defaultValue: '"ready"',
      descEn: "Controls normal cards, matching loading skeleton, empty state, or error recovery banner.",
      descZh: "控制指标组的正常展示、骨架加载、空周期与同步异常状态。"
    },
    {
      name: "dark",
      type: "boolean",
      defaultValue: "true",
      descEn: "Tunes card top-highlight and gradient opacity for dark vs light surfaces.",
      descZh: "按深色/浅色主题精细校准顶光、阴影与曲线渐变通透度。"
    },
    {
      name: "onRetry",
      type: "() => void",
      defaultValue: "undefined",
      descEn: "Callback fired when clicking the retry button in error state.",
      descZh: "异常状态下点击重新拉取按钮时触发的回调。"
    }
  ]
};
