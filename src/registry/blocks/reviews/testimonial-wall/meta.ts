import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "testimonial-wall",
  category: "reviews",
  title: { en: "Testimonial wall of real life changes", zh: "记录真实生活变化的用户评价墙" },
  description: {
    en: "A centered heading, one large featured quote, and a staggered wall of short quotes. Each quote names one concrete change in someone's life, with initials avatars and a role or city. No photos, star rows or rating totals.",
    zh: "居中标题，下方一条放大的主推评价，再接一面高低错落的短评墙。每条评价只讲一个具体的生活变化，配首字母头像和身份城市，没有照片、星级和评分总数。"
  },
  tags: ["reviews", "testimonials", "wellness", "light"],
  reference: {
    url: "https://www.raycast.com",
    note: "Borrowed the short centered two-line heading, the quiet quote-then-person identity row and the generous vertical rhythm of its 'Built for professionals' section. The wall layout, copy and warm light palette are original."
  },
  defaultSkin: "oura",
  defaultMode: "light"
};
