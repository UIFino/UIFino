import {
  CATALOG_DOMAIN_CATEGORIES,
  type CatalogAppScreenType,
  type CatalogDomainCategory,
  filterActiveCatalogDomains
} from "@/core/design-md";

export const APP_SCREEN_TYPE_LABELS: Record<
  CatalogAppScreenType,
  { readonly zh: string; readonly en: string }
> = {
  onboarding: { zh: "引导", en: "Onboarding" },
  auth: { zh: "登录", en: "Sign in" },
  home: { zh: "首页", en: "Home" },
  dashboard: { zh: "数据", en: "Dashboard" },
  list: { zh: "列表", en: "List" },
  calendar: { zh: "日程", en: "Calendar" },
  detail: { zh: "详情", en: "Detail" },
  map: { zh: "地图", en: "Map" },
  chat: { zh: "对话", en: "Chat" },
  activity: { zh: "进行中", en: "In progress" },
  media: { zh: "媒体", en: "Media" },
  compose: { zh: "新建编辑", en: "Compose" },
  sheet: { zh: "弹层", en: "Sheet" },
  search: { zh: "搜索", en: "Search" },
  profile: { zh: "个人页", en: "Profile" },
  settings: { zh: "设置", en: "Settings" },
  paywall: { zh: "付费", en: "Paywall" },
  empty: { zh: "空状态", en: "Empty" },
  widget: { zh: "小组件", en: "Widget" }
};

export type CatalogCategoryFilter = "All" | CatalogDomainCategory;

export const CATALOG_CATEGORIES: readonly CatalogCategoryFilter[] = [
  "All",
  ...CATALOG_DOMAIN_CATEGORIES
];

export const CATALOG_CATEGORY_LABELS: Record<
  CatalogCategoryFilter,
  { readonly zh: string; readonly en: string }
> = {
  All: { zh: "全部", en: "All" },
  "AI & LLM": { zh: "人工智能", en: "AI" },
  DevTools: { zh: "开发工具", en: "DevTools" },
  Infra: { zh: "数据基建", en: "Infra" },
  Productivity: { zh: "效率办公", en: "Productivity" },
  Enterprise: { zh: "企业服务", en: "Enterprise" },
  Security: { zh: "安全合规", en: "Security" },
  Fintech: { zh: "金融支付", en: "Fintech" },
  Crypto: { zh: "加密前沿", en: "Crypto" },
  Design: { zh: "设计创意", en: "Design" },
  "Content & Community": { zh: "内容社区", en: "Community" },
  Media: { zh: "媒体出版", en: "Media" },
  Commerce: { zh: "电商零售", en: "Commerce" },
  Hardware: { zh: "智能硬件", en: "Hardware" },
  "Consumer & Travel": { zh: "生活出行", en: "Travel" },
  Health: { zh: "医疗健康", en: "Health" },
  Education: { zh: "教育科研", en: "Education" }
};

export function getActiveCatalogCategories(
  items: readonly { readonly category: CatalogDomainCategory }[]
): readonly CatalogCategoryFilter[] {
  return ["All", ...filterActiveCatalogDomains(items)];
}
