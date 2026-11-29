import {
  CATALOG_DOMAIN_CATEGORIES,
  type CatalogDomainCategory,
  filterActiveCatalogDomains
} from "@/core/design-md";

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
