import type { KpiItem, KpiPoint, KpiRange, KpiStripLabels } from "../kpi-strip";

type Lang = "en" | "zh";

const END = Date.UTC(2026, 10, 30);
const DAY = 86_400_000;

function dateLabel(lang: Lang, daysBack: number): string {
  const d = new Date(END - daysBack * DAY);
  const month = d.getUTCMonth() + 1;
  const day = d.getUTCDate();
  if (lang === "zh") return `${month}月${day}日`;
  return `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][month - 1]} ${day}`;
}

function series(lang: Lang, values: readonly number[], step: number, format: (v: number) => string): KpiPoint[] {
  return values.map((value, index) => ({
    label: dateLabel(lang, (values.length - 1 - index) * step),
    value,
    formatted: format(value)
  }));
}

const money = (v: number) => `$${v.toLocaleString("en-US")}`;
const count = (v: number) => v.toLocaleString("en-US");
const percent = (v: number) => `${v.toFixed(2)}%`;

interface Raw {
  readonly step: number;
  readonly mrr: readonly number[];
  readonly workspaces: readonly number[];
  readonly churn: readonly number[];
  readonly deltas: readonly [string, string, string];
}

const raw: Record<string, Raw> = {
  d7: {
    step: 1,
    mrr: [47_912, 47_980, 48_104, 48_071, 48_390, 48_615, 48_732],
    workspaces: [1_276, 1_277, 1_279, 1_278, 1_281, 1_283, 1_284],
    churn: [1.34, 1.31, 1.36, 1.29, 1.27, 1.24, 1.22],
    deltas: ["1.7%", "0.6%", "0.12 pt"]
  },
  d30: {
    step: 3,
    mrr: [45_208, 45_390, 45_811, 46_020, 46_377, 46_904, 47_315, 47_790, 48_203, 48_732],
    workspaces: [1_196, 1_209, 1_221, 1_228, 1_240, 1_251, 1_262, 1_270, 1_279, 1_284],
    churn: [1.58, 1.52, 1.55, 1.47, 1.43, 1.40, 1.33, 1.31, 1.26, 1.22],
    deltas: ["7.8%", "7.4%", "0.36 pt"]
  },
  d90: {
    step: 8,
    mrr: [38_640, 39_215, 40_102, 40_870, 41_955, 42_310, 43_488, 44_902, 46_377, 47_790, 48_732],
    workspaces: [1_041, 1_062, 1_088, 1_103, 1_139, 1_152, 1_183, 1_214, 1_240, 1_270, 1_284],
    churn: [1.92, 1.88, 1.84, 1.79, 1.71, 1.74, 1.62, 1.51, 1.43, 1.31, 1.22],
    deltas: ["26.1%", "23.3%", "0.70 pt"]
  }
};

const copy = {
  en: {
    title: "Subscription health",
    ranges: { d7: "7 days", d30: "30 days", d90: "90 days" },
    labels: ["Monthly recurring revenue", "Active workspaces", "Net revenue churn"],
    notes: {
      d7: ["61 new seats on Team plans", "8 net new workspaces", "Lowest since August"],
      d30: ["Annual upgrades added $1,486", "88 net new workspaces", "Down from 1.58% on Nov 3"],
      d90: ["Pro price change landed Oct 14", "243 net new workspaces", "Down from 1.92% on Sep 11"]
    },
    ui: {
      range: "Time range",
      empty: "No billing data for this range",
      emptyHint: "Metrics appear after the first invoice is paid.",
      error: "Could not load subscription metrics",
      errorHint: "The billing sync timed out. Your last snapshot is from 4 minutes ago.",
      retry: "Retry",
      vsPrevious: "vs previous period",
      improved: "Improved",
      worsened: "Worsened"
    }
  },
  zh: {
    title: "订阅健康度",
    ranges: { d7: "近 7 天", d30: "近 30 天", d90: "近 90 天" },
    labels: ["月度经常性收入", "活跃工作区", "净收入流失率"],
    notes: {
      d7: ["团队版新增 61 个席位", "净增 8 个工作区", "8 月以来最低"],
      d30: ["年付升级贡献 $1,486", "净增 88 个工作区", "11 月 3 日为 1.58%"],
      d90: ["专业版调价于 10 月 14 日生效", "净增 243 个工作区", "9 月 11 日为 1.92%"]
    },
    ui: {
      range: "时间范围",
      empty: "该时段没有账单数据",
      emptyHint: "首张发票支付后会出现指标。",
      error: "订阅指标加载失败",
      errorHint: "账单同步超时，当前显示的是 4 分钟前的快照。",
      retry: "重试",
      vsPrevious: "对比上一周期",
      improved: "向好",
      worsened: "变差"
    }
  }
} as const;

function build(lang: Lang) {
  const c = copy[lang];
  const ranges: KpiRange[] = (["d7", "d30", "d90"] as const).map((id) => {
    const r = raw[id]!;
    const notes = c.notes[id];
    const items: KpiItem[] = [
      { id: "mrr", featured: true, label: c.labels[0], value: money(r.mrr.at(-1)!), delta: r.deltas[0], direction: "up", good: true, note: notes[0], series: series(lang, r.mrr, r.step, money) },
      { id: "workspaces", label: c.labels[1], value: count(r.workspaces.at(-1)!), delta: r.deltas[1], direction: "up", good: true, note: notes[1], series: series(lang, r.workspaces, r.step, count) },
      { id: "churn", label: c.labels[2], value: percent(r.churn.at(-1)!), delta: r.deltas[2], direction: "down", good: true, note: notes[2], series: series(lang, r.churn, r.step, percent) }
    ];
    return { id, label: c.ranges[id], items };
  });
  const labels: KpiStripLabels = c.ui;
  return { title: c.title, ranges, labels, defaultRangeId: "d30" };
}

export const content = { en: build("en"), zh: build("zh") } as const;
