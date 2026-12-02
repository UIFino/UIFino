import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "site-footer",
  category: "footers",
  title: { en: "Magazine footer with newsletter signup", zh: "带订阅表单的杂志页脚" },
  description: {
    en: "An editorial footer for an independent architecture magazine: masthead, a working newsletter form with invalid, failed and subscribed states, three link columns and a legal row with the issue line.",
    zh: "独立建筑杂志的编辑风页脚：刊名、可用的订阅表单（含格式错误、失败、订阅成功三种状态）、三列链接，以及带期号的法律链接行。"
  },
  tags: ["footer", "newsletter", "editorial", "form", "magazine"],
  reference: {
    url: "https://ghost.org",
    note: "Borrowed the split between a brand and message block on the left and quiet link columns on the right, a hairline, then a slim bottom row. Magazine sections, copy and the form are our own."
  },
  defaultSkin: "editorial-serif",
  defaultMode: "light"
};
