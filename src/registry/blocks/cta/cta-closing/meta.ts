import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "cta-closing",
  category: "cta",
  title: { en: "Closing call to action with a share panel", zh: "带分享面板的收尾行动区" },
  description: {
    en: "A large centered headline, one line and two actions, with a single piece of product UI below: a share-deck panel with slide thumbnails, a copy-link field and viewer avatars. A compact variant fits a band at the end of a blog post.",
    zh: "居中的大标题、一句话和两个按钮，下方只放一块产品界面：带幻灯片缩略图、复制链接和查看者头像的分享面板。紧凑版本适合放在文章末尾。"
  },
  tags: ["cta", "closing", "light", "share", "presentation"],
  reference: {
    url: "https://www.framer.com",
    note: "Borrowed the centered oversized headline, the short line and button pair, and the single product visual below it. The share panel is original."
  },
  defaultSkin: "framer",
  defaultMode: "light"
};
