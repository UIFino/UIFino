import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "site-header",
  category: "navbars",
  title: { en: "Site header with destination menu", zh: "带目的地菜单的站点顶栏" },
  description: {
    en: "Navigation bar for a boutique hotel booking site: logo, a two-column dropdown with regions and a featured stay, plain links, sign-in and a booking action. Collapses to a sheet menu on narrow containers.",
    zh: "精品酒店预订站的顶部导航：Logo、带地区列表和精选住处的两栏下拉菜单、普通链接、登录与预订按钮；容器变窄时折叠成侧滑菜单。"
  },
  tags: ["navbar", "header", "navigation-menu", "sheet", "travel"],
  reference: {
    url: "https://stripe.com",
    note: "Left-aligned logo with triggers beside it, sign-in and primary action pinned right, and a dropdown that pairs a list of icon-led items with a tinted side panel. Menus, copy and the featured stay are our own."
  },
  defaultSkin: "airbnb",
  defaultMode: "light"
};
