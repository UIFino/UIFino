import type { BlockCategory, BlockKind, LocalizedText } from "./types";

export const BLOCK_KIND_LABELS: Readonly<Record<BlockKind, LocalizedText>> = {
  section: { en: "Sections", zh: "官网区块" },
  block: { en: "App blocks", zh: "功能模块" },
  motion: { en: "Motion", zh: "交互动效" }
};

export const BLOCK_CATEGORIES: readonly BlockCategory[] = [
  {
    id: "hero",
    kind: "section",
    title: { en: "Hero", zh: "首屏" },
    description: { en: "Above-the-fold sections that show the product, not just say it.", zh: "第一屏：把产品摆出来，而不只是说出来。" }
  },
  {
    id: "bento",
    kind: "section",
    title: { en: "Bento", zh: "便当格" },
    description: { en: "Feature grids where each tile carries a piece of real product UI.", zh: "特性网格，每一格放一小块真实的产品界面。" }
  },
  {
    id: "pricing",
    kind: "section",
    title: { en: "Pricing", zh: "定价表" },
    description: { en: "Plan tables with billing switches and plan-by-plan differences.", zh: "带付费周期切换、讲清各档差别的定价表。" }
  },
  {
    id: "reviews",
    kind: "section",
    title: { en: "Reviews", zh: "客户评价" },
    description: { en: "Customer quotes and logo walls.", zh: "客户评价与品牌墙。" }
  },
  {
    id: "faq",
    kind: "section",
    title: { en: "FAQ", zh: "常见问题" },
    description: { en: "Question and answer sections.", zh: "问答区块。" }
  },
  {
    id: "cta",
    kind: "section",
    title: { en: "CTA", zh: "行动号召" },
    description: { en: "Closing conversion bands.", zh: "页面收尾的转化区块。" }
  },
  {
    id: "footers",
    kind: "section",
    title: { en: "Footers", zh: "页脚" },
    description: { en: "Site footers and sitemaps.", zh: "站点页脚与站点地图。" }
  },
  {
    id: "ai-chat",
    kind: "block",
    title: { en: "AI Chat", zh: "智能对话" },
    description: { en: "Agent threads with reasoning, tool calls and a composer.", zh: "带推理过程、工具调用和输入框的对话流。" }
  },
  {
    id: "auth",
    kind: "block",
    title: { en: "Auth", zh: "登录注册" },
    description: { en: "Sign-in and sign-up flows with their in-flight and error states.", zh: "登录注册流程，含进行中和出错状态。" }
  },
  {
    id: "command",
    kind: "block",
    title: { en: "Command", zh: "命令搜索" },
    description: { en: "Keyboard-first command palettes.", zh: "键盘优先的命令面板。" }
  },
  {
    id: "stats",
    kind: "block",
    title: { en: "Stats", zh: "统计卡片" },
    description: { en: "Metric cards with trends.", zh: "带趋势的指标卡片。" }
  },
  {
    id: "tables",
    kind: "block",
    title: { en: "Tables", zh: "数据表格" },
    description: { en: "Data tables with search, filters and selection.", zh: "带搜索、筛选和多选的数据表格。" }
  },
  {
    id: "forms",
    kind: "block",
    title: { en: "Forms", zh: "表单弹窗" },
    description: { en: "Settings forms and dialogs.", zh: "设置表单与弹窗。" }
  },
  {
    id: "navbars",
    kind: "block",
    title: { en: "Navbars", zh: "导航栏" },
    description: { en: "Site and app top bars.", zh: "官网与应用的顶部导航。" }
  },
  {
    id: "sidebars",
    kind: "block",
    title: { en: "Sidebars", zh: "侧边栏" },
    description: { en: "App and docs sidebars.", zh: "应用与文档侧栏。" }
  },
  {
    id: "empty",
    kind: "block",
    title: { en: "Empty", zh: "空状态" },
    description: { en: "Empty, first-run and recovery views.", zh: "空结果、首次使用与恢复视图。" }
  },
  {
    id: "counters",
    kind: "motion",
    title: { en: "Counters", zh: "数字滚动" },
    description: { en: "Numbers that animate when they change.", zh: "数值变化时滚动的数字。" }
  },
  {
    id: "reveal",
    kind: "motion",
    title: { en: "Reveal", zh: "入场动画" },
    description: { en: "Entrance and scroll-linked motion.", zh: "入场与滚动联动的动效。" }
  },
  {
    id: "hover",
    kind: "motion",
    title: { en: "Hover", zh: "悬停动效" },
    description: { en: "Pointer feedback on interactive elements.", zh: "可交互元素的指针反馈。" }
  },
  {
    id: "spotlight",
    kind: "motion",
    title: { en: "Spotlight", zh: "聚光卡片" },
    description: { en: "Cursor-following light on surfaces.", zh: "跟随光标的表面光效。" }
  },
  {
    id: "accordion",
    kind: "motion",
    title: { en: "Accordion", zh: "折叠展开" },
    description: { en: "Disclosure panels with smooth height.", zh: "高度平滑过渡的折叠面板。" }
  }
];
