import type { CatalogAppScreenSet } from "@/core/design-md";

export const gentlerStreakAppScreens: CatalogAppScreenSet = {
  capturedAt: "2026-12-03",
  storeUrl: "https://apps.apple.com/us/app/gentler-streak-workout-tracker/id1576857102",
  developer: "Gentler Stories d.o.o.",
  coverScreenId: "01-home",
  screens: [
    {
      id: "01-home",
      type: "home",
      titleZh: "健康首页",
      titleEn: "Health",
      img: "/catalog/apps/gentler-streak-app/screens/01-home.jpg",
      width: 750,
      height: 1634,
      theme: "light",
      partial: false,
      source: "store-screenshot"
    },
    {
      id: "02-home",
      type: "home",
      titleZh: "今日总结",
      titleEn: "Today",
      img: "/catalog/apps/gentler-streak-app/screens/02-home.jpg",
      width: 750,
      height: 1580,
      theme: "light",
      partial: false,
      source: "store-screenshot"
    },
    {
      id: "03-detail",
      type: "detail",
      titleZh: "状态反馈",
      titleEn: "Status",
      img: "/catalog/apps/gentler-streak-app/screens/03-detail.jpg",
      width: 750,
      height: 1385,
      theme: "light",
      partial: false,
      source: "store-screenshot"
    },
    {
      id: "04-dashboard",
      type: "dashboard",
      titleZh: "步数",
      titleEn: "Steps",
      img: "/catalog/apps/gentler-streak-app/screens/04-dashboard.jpg",
      width: 750,
      height: 1634,
      theme: "light",
      partial: false,
      source: "store-screenshot"
    },
    {
      id: "05-dashboard",
      type: "dashboard",
      titleZh: "睡眠",
      titleEn: "Sleep",
      img: "/catalog/apps/gentler-streak-app/screens/05-dashboard.jpg",
      width: 750,
      height: 1647,
      theme: "dark",
      partial: false,
      source: "store-screenshot"
    }
  ]
};
