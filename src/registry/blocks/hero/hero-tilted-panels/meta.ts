import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "hero-tilted-panels",
  category: "hero",
  title: { en: "Hero with tilted layered panels", zh: "透视双层面板首屏" },
  description: {
    en: "Left-aligned hero with two product panels in perspective: a ticket inbox behind and an AI reply draft in front, with the inbox fading out at the right and bottom edges. Flat and stacked on narrow containers.",
    zh: "左对齐首屏，下方两块透视摆放的产品面板：后面是工单收件箱，前面是 AI 回复草稿，收件箱向右侧和底部渐隐。窄容器下取消倾斜，改为叠放。"
  },
  tags: ["hero", "landing", "product-ui", "3d", "support"],
  reference: {
    url: "https://linear.app/agents",
    note: "Left-aligned headline over panels that bleed off the edges. Borrowed the composition and restraint only; the tilt and the product UI are original"
  },
  defaultSkin: "linear",
  defaultMode: "dark"
};
