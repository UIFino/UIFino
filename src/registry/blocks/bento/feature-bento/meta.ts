import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "feature-bento",
  category: "bento",
  title: { en: "Feature bento with live product tiles", zh: "带真实产品界面的特性网格" },
  description: {
    en: "A left-aligned heading above a two-over-three grid of hairline tiles. Each tile is a small working piece of an analytics product (retention chart, plain-language query, funnel, alert rules, saved cohorts) with its title and one line underneath.",
    zh: "左对齐标题下方是两行共五格的细线网格，每格是分析产品的一小块真实界面（留存图、自然语言查询、漏斗、告警规则、人群），界面下方只配标题和一句话。"
  },
  tags: ["bento", "features", "analytics", "product-ui"],
  reference: {
    url: "https://resend.com",
    note: "Borrowed the hairline-bordered tile grid, product UI on top with title and one line below, and the restrained dark palette. Tile contents are original."
  },
  defaultSkin: "linear",
  defaultMode: "dark"
};
