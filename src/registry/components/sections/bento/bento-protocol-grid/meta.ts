import type { ComponentAssetMeta } from "@/core/codegen";
import { BentoProtocolGridDemo } from "./demo";
import { filesSource as bentoProtocolGridFiles } from "./source";

export const bentoProtocolGridMeta: ComponentAssetMeta = {
  id: "bento-protocol-grid",
  name: "Product Capabilities Bento Grid",
  nameZh: "精密产品特性便当格",
  subcat: "Asymmetric",
  layout: "bento-grid",
  archetype: "bento-grid",
  tags: ["bento", "features", "grid", "interactive", "collaboration", "saas"],
  descEn:
    "Asymmetric 5-tile 12-column product bento featuring an interactive review queue switcher, live guardrail toggles, keyboard workflow preview, visual token diff, and release archive.",
  descZh:
    "不对称 12 列五宫格产品特性矩阵，内嵌可切换阶段的评审流转队列、实时规范开关、快捷键预览、变量差异对比与版本归档，全面响应 17 项动态皮肤与圆角密度令牌。",
  references: [
    {
      name: "Vercel Recently Shipped Bento",
      url: "https://vercel.com",
      noteZh: "借鉴极简 1px 细框、克制留白节奏与不对称跨列微缩产品界面构图",
      noteEn: "Inspired by 1px hairline compartments, restrained copy, and asymmetric embedded product previews"
    },
    {
      name: "Linear Product System",
      url: "https://linear.app",
      noteZh: "借鉴真实研发协作编号、增删行数统计与静谧高密度任务流视觉层次",
      noteEn: "Inspired by issue codes, diff counts, and calm high-density collaboration queue hierarchy"
    },
    {
      name: "Raycast Shortcuts Stage",
      url: "https://raycast.com",
      noteZh: "借鉴精致物理键帽排版与紧凑操作说明回显",
      noteEn: "Inspired by tactile keycap grouping and concise shortcut feedback"
    }
  ],
  contract: [
    "Bind all colors, radii, stage/card padding, grid gaps, shadows, and highlights strictly to --ui-* CSS variables with zero dark boolean props.",
    "Apply overflow-hidden on every bento cell so 16px rounded corners never suffer inner corner bleed.",
    "Collapse the 12-column asymmetric bento cleanly to a single column below @md via Tailwind @container queries with zero horizontal scroll.",
    "Preserve tabular-nums on diff counters, coverage percentages, and release dates, with keyboard-accessible tabs and role=switch controls."
  ],
  contractZh: [
    "颜色、圆角、内边距、栅格间距、阴影与顶光全部绑定 --ui-* 语义变量，彻底移除手动暗黑布尔开关。",
    "所有便当格与内嵌预览框统一启用 overflow-hidden，确保 16px 大圆角下无尖角穿模。",
    "通过 @container 容器查询在窄屏自动收拢为单列垂直堆叠，390px 手机画布零横向溢出。",
    "增删行数、规则覆盖率与版本日期统一开启等宽数字，页签与开关均具备语义角色与清晰焦点环。"
  ],
  DemoComponent: BentoProtocolGridDemo,
  filesSource: bentoProtocolGridFiles,
  dependencies: ["lucide-react"],
  propsSpec: [
    {
      name: "title",
      type: "string",
      defaultValue: "required",
      descEn: "Section headline displayed above the 5-tile bento grid.",
      descZh: "五宫格便当矩阵顶部展示的主标题。"
    },
    {
      name: "stages",
      type: "readonly BentoReviewStage[]",
      defaultValue: "required",
      descEn: "Interactive workflow stages rendered inside the primary 7-column queue tile.",
      descZh: "主大格评审队列的可切换阶段与条目数据数组。"
    },
    {
      name: "rules",
      type: "readonly BentoGuardrailRule[]",
      defaultValue: "required",
      descEn: "Toggleable workspace quality rules with live coverage progress readout.",
      descZh: "右侧规范校验格的可开关规则列表与覆盖率计算源。"
    },
    {
      name: "shortcuts",
      type: "readonly BentoShortcutItem[]",
      defaultValue: "required",
      descEn: "Selectable keyboard shortcut presets with keycap sequences.",
      descZh: "快捷键工作流格的可点选键帽组合与动作说明。"
    },
    {
      name: "diffLines",
      type: "readonly BentoDiffLine[]",
      defaultValue: "required",
      descEn: "Structured context/add/remove lines for the visual token diff card.",
      descZh: "版本变量对比格的结构化增删代码行数据。"
    },
    {
      name: "archives",
      type: "readonly BentoArchiveEntry[]",
      defaultValue: "required",
      descEn: "Versioned release archive rows rendered in the fifth bento cell.",
      descZh: "版本归档格展示的历史发布记录列表。"
    },
    {
      name: "onRuleToggle",
      type: "(ruleId: string, enabled: boolean) => void",
      defaultValue: "undefined",
      descEn: "Callback fired whenever a user toggles a guardrail rule switch.",
      descZh: "切换任意规范校验开关时触发的回调函数。"
    },
    {
      name: "compact",
      type: "boolean",
      defaultValue: "false",
      descEn: "Compact 4-cell composition tailored for 16:10 gallery cards.",
      descZh: "紧凑四格精简构图模式，适配二级画廊 16:10 缩略图卡片。"
    }
  ]
};
