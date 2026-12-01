import type { UiStyleSpec } from "@/core/styles";
import { CleanSaasShowcase } from "./showcase";
import { cleanSaasSpecimenUniverse } from "./specimen-data";

export const cleanSaasStyle: UiStyleSpec = {
  id: "clean-saas",
  slug: "clean-saas",
  name: "Clean",
  nameZh: "清爽商务",
  group: "minimal",
  primaryTone: "light",
  scenarios: ["dashboard", "landing", "ai-workspace"],
  swatch: ["#F8FAFC", "#4F46E5"],
  summaryEn:
    "Cool slate paper canvas (#F8FAFC) lifting pure white cards (#FFFFFF), 1px crisp borders, gentle downward shadows, 8px corners, and high-trust indigo actions.",
  summaryZh:
    "冷灰蓝底板（#F8FAFC）托起纯白卡片（#FFFFFF），配合 1px 细腻浅灰边、克制向下轻阴影、8px 均衡圆角与沉稳靛蓝焦点，呈现清爽可信的企业级商务质感。",
  defaultRadius: 8,
  radiusLabelEn: "8px Balanced Card",
  radiusLabelZh: "8px 均衡商务圆角",
  borderSpec: "1px solid #E2E8F0",
  shadowSpec: "0 8px 20px rgba(15,23,42,0.08)",
  surfaceEffect: "soft-shadow",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  light: {
    canvas: "#F8FAFC",
    surface: "#FFFFFF",
    elevated: "#F1F5F9",
    border: "#E2E8F0",
    ink: "#0F172A",
    muted: "#52627A",
    accent: "#4F46E5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0F19",
    surface: "#111827",
    elevated: "#1E293B",
    border: "#263248",
    ink: "#F8FAFC",
    muted: "#94A3B8",
    accent: "#818CF8",
    accentFg: "#0B0F19"
  },
  goodForEn: [
    "Corporate treasury, cross-border payments, and multi-currency B2B fintech platforms",
    "Enterprise CRM, billing operations, and workflow SaaS requiring calm daily legibility",
    "Procurement approvals, audit compliance, and financial reporting workspaces"
  ],
  goodForZh: [
    "跨境企业司库、多币种清结算、企业卡费控与现代金融基础设施官网",
    "客户关系管理、订阅计费与高频日常办公企业级后台",
    "注重审批确定性、长时阅读不疲劳的财务对账与合规审计工作台"
  ],
  notForEn: [
    "Avant-garde underground music zines or experimental brutalist art campaigns",
    "Immersive 3D gaming portals relying on neon glow and heavy glassmorphism"
  ],
  notForZh: [
    "追求强烈街头视觉冲击的先锋地下音乐节或实验艺术海报站",
    "依赖大面积霓虹光晕与重度炫光特效的娱乐游戏门户"
  ],
  dosEn: [
    "Separate pure white content cards (#FFFFFF) cleanly against a cool slate canvas (#F8FAFC).",
    "Right-align multi-currency amounts in tabular numerals and reserve indigo fills strictly for primary conversions."
  ],
  dosZh: [
    "用微冷灰蓝画布（#F8FAFC）托起纯白业务卡片（#FFFFFF），靠轻柔向下的低透明阴影自然分层。",
    "多币种金额统一启用等宽制表数字右对齐，高对比靛蓝实心色仅保留给核心主操作。"
  ],
  dontsEn: [
    "Avoid heavy dark borders around cards in light mode; let 1px #E2E8F0 + subtle shadow work together.",
    "Avoid scattering rainbow status colors across dense tables—keep semantic pills muted and high-contrast."
  ],
  dontsZh: [
    "亮色模式下避免深黑粗描边，交由 1px 浅蓝灰细边与低透明度轻投影共同塑造悬浮感。",
    "避免在密集财务表格里堆砌刺眼高饱和彩虹底色，状态胶囊应保持低饱和底配高对比字。"
  ],
  references: [
    "stripe.com",
    "mercury.com",
    "ramp.com",
    "brex.com"
  ],
  relatedBrandIds: ["stripe", "mercury", "ramp", "brex"],
  covers: {
    dark: "/styles/clean-saas/cover-dark.jpg",
    light: "/styles/clean-saas/cover-light.jpg",
    enDark: "/styles/clean-saas/cover-en-dark.jpg",
    enLight: "/styles/clean-saas/cover-en-light.jpg"
  },
  tags: ["saas", "enterprise", "fintech", "treasury", "indigo", "clean"],
  specimenUniverse: cleanSaasSpecimenUniverse,
  Showcase: CleanSaasShowcase
};
