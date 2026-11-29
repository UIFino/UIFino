import {
  filterActiveStyleGroups,
  filterActiveStyleScenarios,
  STYLE_GROUPS,
  STYLE_SCENARIOS,
  type StyleGroup,
  type StyleScenario,
  type StyleTone
} from "@/core/styles";

export type StyleGroupFilter = "all" | StyleGroup;
export type StyleToneFilter = "all" | StyleTone;
export type StyleScenarioFilter = "all" | StyleScenario;

export const STYLE_GROUP_FILTERS: readonly StyleGroupFilter[] = ["all", ...STYLE_GROUPS];
export const STYLE_TONE_FILTERS: readonly StyleToneFilter[] = ["all", "dark", "light"];
export const STYLE_SCENARIO_FILTERS: readonly StyleScenarioFilter[] = ["all", ...STYLE_SCENARIOS];

export const STYLE_GROUP_LABELS: Record<
  StyleGroup,
  { readonly zh: string; readonly en: string }
> = {
  minimal: { zh: "现代克制", en: "Minimal" },
  expressive: { zh: "质感先锋", en: "Expressive" },
  editorial: { zh: "纸媒出版", en: "Editorial" },
  cyber: { zh: "暗黑科技", en: "Cyber" },
  organic: { zh: "自然人文", en: "Organic" },
  playful: { zh: "波普潮流", en: "Playful" },
  luxury: { zh: "高奢商业", en: "Luxury" },
  system: { zh: "企业工程", en: "System" }
};

export const STYLE_GROUP_FILTER_LABELS: Record<
  StyleGroupFilter,
  { readonly zh: string; readonly en: string }
> = {
  all: { zh: "全部族系", en: "All" },
  ...STYLE_GROUP_LABELS
};

export const STYLE_TONE_LABELS: Record<
  StyleToneFilter,
  { readonly zh: string; readonly en: string }
> = {
  all: { zh: "全部", en: "All" },
  dark: { zh: "深色系", en: "Dark" },
  light: { zh: "浅色系", en: "Light" }
};

export const STYLE_SCENARIO_LABELS: Record<
  StyleScenarioFilter,
  { readonly zh: string; readonly en: string }
> = {
  all: { zh: "全部场景", en: "All" },
  landing: { zh: "宣传官网", en: "Landing" },
  dashboard: { zh: "数据后台", en: "Dashboard" },
  "ai-workspace": { zh: "智能工作台", en: "AI Studio" },
  docs: { zh: "文档阅读", en: "Docs" },
  commerce: { zh: "电商消费", en: "Commerce" },
  community: { zh: "内容社区", en: "Community" }
};

export function getActiveStyleGroupFilters(
  items: readonly { readonly group: StyleGroup }[]
): readonly StyleGroupFilter[] {
  return ["all", ...filterActiveStyleGroups(items)];
}

export function getActiveStyleScenarioFilters(
  items: readonly { readonly scenarios: readonly StyleScenario[] }[]
): readonly StyleScenarioFilter[] {
  return ["all", ...filterActiveStyleScenarios(items)];
}
