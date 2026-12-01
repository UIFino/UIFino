import type { ComponentAssetMeta } from "@/core/codegen";
import { BentoProtocolGridDemo } from "./demo";
import { filesSource as bentoProtocolGridFiles } from "./source";

export const bentoProtocolGridMeta: ComponentAssetMeta = {
  id: "bento-protocol-grid",
  name: "Governance & Orchestration 2x2 Bento",
  nameZh: "治理与编排四宫格便当格",
  subcat: "Architectural 2x2",
  layout: "bento-grid",
  archetype: "bento-grid",
  tags: ["bento", "governance", "rbac", "orbital", "guardrails", "light-first", "double-bezel"],
  descEn:
    "Architectural 2x2 cross-hair bento featuring a double-bezel audit stream with right/bottom fade masks, 4-5-4 hatched-tile studio portrait access matrix, concentric orbital rings with tilted cards, and auto-cycling pastel guardrail engine.",
  descZh:
    "2×2 建筑共线四宫格治理与编排矩阵，完整集成双层嵌套槽审计动态流（右/底渐隐融底）、4-5-4 斜纹底格影棚人像权限矩阵、同心圆轨道 3D 悬浮斜卡编排，以及支持自动轮播与点击切换的柔和彩色护栏引擎。",
  defaultStageMode: "light",
  defaultSkin: "vercel",
  references: [
    {
      name: "Agenforce Governance & Orchestration Bento",
      url: "https://agenforce-marketing-template.vercel.app/",
      noteZh:
        "1:1 像素级复刻 2×2 共线细框留白节奏、双层嵌套槽审计活动流、4-5-4 斜纹空位配影棚人像矩阵、同心圆径向渐隐轨道叠卡，以及彩色微图标胶囊联动双层槽护栏卡。",
      noteEn:
        "1:1 pixel recreation of the 2x2 hairline cross-grid, double-bezel faded audit tray, 4-5-4 hatched studio portrait matrix, radial-masked concentric orbital cards, and pastel guardrail pill switcher."
    }
  ],
  contract: [
    "Default to architectural pure light presentation (defaultStageMode: 'light', defaultSkin: 'vercel') while seamlessly adapting all 17 --ui-* semantic tokens across dark Obsidian and editorial themes.",
    "Derive all double-bezel tray, tile, and inner card corner radii proportionally from --ui-radius-card so 16px editorial pill modes never distort rectangular panels into ovals.",
    "Collapse the 2x2 hairline grid cleanly to a single column below @2xl via Tailwind @container queries with zero horizontal overflow at 390px.",
    "Pause auto-cycling guardrail pills on hover and disable automatic cycling and hover transforms under prefers-reduced-motion; gracefully fall back to member initials if portrait images are unavailable."
  ],
  contractZh: [
    "默认以纯白建筑极简浅色皮肤亮相，同时全面响应 17 项 --ui-* 语义变量，在深色黑曜石与人文衬线大圆角皮肤下同样自然融底。",
    "所有双层嵌套槽、斜纹人像瓷砖与内嵌预览卡均按 --ui-radius-card 比例计算同心圆角，彻底杜绝 16px 大圆角皮肤下的椭圆畸变。",
    "基于 @container 容器查询在 @2xl 以下平滑收拢为单列堆叠，390px 窄屏画布与五列中排瓷砖零横向溢出。",
    "护栏胶囊支持悬停暂停轮播并遵循减弱动态偏好；成员头像加载异常或未传图时自动优雅回退为姓名首字徽章。"
  ],
  DemoComponent: BentoProtocolGridDemo,
  filesSource: bentoProtocolGridFiles,
  dependencies: ["lucide-react"],
  propsSpec: [
    {
      name: "auditEntries",
      type: "readonly BentoAuditEntry[]",
      defaultValue: "required",
      descEn: "Activity rows displayed inside the top-left double-bezel audit stream with colored icon badges and semantic status pills.",
      descZh: "左上格双层嵌套槽中展示的审计操作日志数组（含彩色图标、语义状态胶囊与摘要）。"
    },
    {
      name: "accessMembers",
      type: "readonly BentoAccessMember[]",
      defaultValue: "required",
      descEn: "Six team member profiles rendered inside the 4-5-4 hatched-tile role matrix with studio portrait URLs and initials fallback.",
      descZh: "右上格 4-5-4 斜纹瓷砖矩阵中的 6 位团队成员数据（支持高清头像与首字兜底）。"
    },
    {
      name: "orbitalCards",
      type: "readonly [BentoOrbitalCard, BentoOrbitalCard]",
      defaultValue: "required",
      descEn: "Two overlapping 3D-tilted workflow cards floating over the concentric radial orbital rings.",
      descZh: "左下格同心圆轨道右侧叠放的两张 3D 微倾悬浮流程卡片内容。"
    },
    {
      name: "guardrails",
      type: "readonly BentoGuardrailPreset[]",
      defaultValue: "required",
      descEn: "Interactive pastel guardrail pills that auto-cycle and drive the bottom-right double-bezel rule preview card.",
      descZh: "右下格可自动轮播与点击切换的五枚柔和彩色护栏胶囊及联动规则卡片数据。"
    },
    {
      name: "onGuardrailChange",
      type: "(presetId: string) => void",
      defaultValue: "undefined",
      descEn: "Callback fired when a user clicks one of the pastel guardrail pills.",
      descZh: "用户点击切换任一彩色护栏胶囊时触发的回调函数。"
    },
    {
      name: "compact",
      type: "boolean",
      defaultValue: "false",
      descEn: "Miniature 2x2 architectural preview preserving all four visual sculptures for 16:10 gallery cards.",
      descZh: "适配二级画廊 16:10 展框的微缩四宫格构图，完整保留四象限标志性视觉。"
    }
  ]
};
