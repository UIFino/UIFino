import type { BlockCategory } from "./types";

export const BLOCK_CATEGORIES: readonly BlockCategory[] = [
  { id: "hero", kind: "section", title: { en: "Hero", zh: "首屏" } },
  { id: "bento", kind: "section", title: { en: "Bento", zh: "便当格" } },
  { id: "pricing", kind: "section", title: { en: "Pricing", zh: "定价表" } },
  { id: "reviews", kind: "section", title: { en: "Reviews", zh: "客户评价" } },
  { id: "faq", kind: "section", title: { en: "FAQ", zh: "常见问题" } },
  { id: "cta", kind: "section", title: { en: "CTA", zh: "行动号召" } },
  { id: "footers", kind: "section", title: { en: "Footers", zh: "页脚" } },
  { id: "ai-chat", kind: "block", title: { en: "AI Chat", zh: "智能对话" } },
  { id: "auth", kind: "block", title: { en: "Auth", zh: "登录注册" } },
  { id: "command", kind: "block", title: { en: "Command", zh: "命令搜索" } },
  { id: "stats", kind: "block", title: { en: "Stats", zh: "统计卡片" } },
  { id: "tables", kind: "block", title: { en: "Tables", zh: "数据表格" } },
  { id: "forms", kind: "block", title: { en: "Forms", zh: "表单弹窗" } },
  { id: "navbars", kind: "block", title: { en: "Navbars", zh: "导航栏" } },
  { id: "sidebars", kind: "block", title: { en: "Sidebars", zh: "侧边栏" } },
  { id: "empty", kind: "block", title: { en: "Empty", zh: "空状态" } },
  { id: "counters", kind: "motion", title: { en: "Counters", zh: "数字滚动" } },
  { id: "reveal", kind: "motion", title: { en: "Reveal", zh: "入场动画" } },
  { id: "hover", kind: "motion", title: { en: "Hover", zh: "悬停动效" } },
  { id: "spotlight", kind: "motion", title: { en: "Spotlight", zh: "聚光卡片" } },
  { id: "accordion", kind: "motion", title: { en: "Accordion", zh: "折叠展开" } }
];
