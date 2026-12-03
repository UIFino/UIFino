import type { CatalogAppScreenSet } from "@/core/design-md";

export const bearAppScreens: CatalogAppScreenSet = {
  capturedAt: "2026-12-03",
  storeUrl: "https://apps.apple.com/us/app/bear-markdown-notes-journal/id1016366447",
  developer: "Shiny Frog Ltd.",
  coverScreenId: "03-detail",
  screens: [
    {
      id: "01-home",
      type: "home",
      titleZh: "工作区侧栏",
      titleEn: "Workspaces",
      img: "/catalog/apps/bear-app/screens/01-home.jpg",
      width: 750,
      height: 1275,
      theme: "light",
      partial: true,
      source: "store-screenshot"
    },
    {
      id: "02-list",
      type: "list",
      titleZh: "笔记列表",
      titleEn: "Locked notes",
      img: "/catalog/apps/bear-app/screens/02-list.jpg",
      width: 750,
      height: 1275,
      theme: "light",
      partial: true,
      source: "store-screenshot"
    },
    {
      id: "03-detail",
      type: "detail",
      titleZh: "笔记正文",
      titleEn: "Note",
      img: "/catalog/apps/bear-app/screens/03-detail.jpg",
      width: 750,
      height: 1274,
      theme: "light",
      partial: true,
      source: "store-screenshot"
    },
    {
      id: "04-detail",
      type: "detail",
      titleZh: "图表笔记",
      titleEn: "Note with diagram",
      img: "/catalog/apps/bear-app/screens/04-detail.jpg",
      width: 750,
      height: 1275,
      theme: "light",
      partial: true,
      source: "store-screenshot"
    },
    {
      id: "05-compose",
      type: "compose",
      titleZh: "深色编辑器",
      titleEn: "Dark editor",
      img: "/catalog/apps/bear-app/screens/05-compose.jpg",
      width: 750,
      height: 1275,
      theme: "dark",
      partial: true,
      source: "store-screenshot"
    },
    {
      id: "06-compose",
      type: "compose",
      titleZh: "手绘涂鸦",
      titleEn: "Sketch",
      img: "/catalog/apps/bear-app/screens/06-compose.jpg",
      width: 750,
      height: 1275,
      theme: "light",
      partial: true,
      source: "store-screenshot"
    },
    {
      id: "07-search",
      type: "search",
      titleZh: "文内查找",
      titleEn: "Find in note",
      img: "/catalog/apps/bear-app/screens/07-search.jpg",
      width: 750,
      height: 1274,
      theme: "light",
      partial: true,
      source: "store-screenshot"
    }
  ]
};
