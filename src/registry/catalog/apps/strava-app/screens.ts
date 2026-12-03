import type { CatalogAppScreenSet } from "@/core/design-md";

export const stravaAppScreens: CatalogAppScreenSet = {
  capturedAt: "2026-12-03",
  storeUrl: "https://apps.apple.com/us/app/strava-run-bike-walk/id426826309",
  developer: "Strava Inc.",
  coverScreenId: "01-home",
  screens: [
    {
      id: "01-home",
      type: "home",
      titleZh: "动态首页",
      titleEn: "Feed",
      img: "/catalog/apps/strava-app/screens/01-home.jpg",
      width: 750,
      height: 1625,
      theme: "light",
      partial: false,
      source: "store-preview-video"
    },
    {
      id: "02-detail",
      type: "detail",
      titleZh: "活动讨论",
      titleEn: "Discussion",
      img: "/catalog/apps/strava-app/screens/02-detail.jpg",
      width: 746,
      height: 1281,
      theme: "dark",
      partial: false,
      source: "store-screenshot"
    },
    {
      id: "03-detail",
      type: "detail",
      titleZh: "训练详情",
      titleEn: "Workout",
      img: "/catalog/apps/strava-app/screens/03-detail.jpg",
      width: 746,
      height: 1619,
      theme: "dark",
      partial: false,
      source: "store-screenshot"
    },
    {
      id: "04-dashboard",
      type: "dashboard",
      titleZh: "进度统计",
      titleEn: "Progress",
      img: "/catalog/apps/strava-app/screens/04-dashboard.jpg",
      width: 750,
      height: 1625,
      theme: "light",
      partial: false,
      source: "store-preview-video"
    },
    {
      id: "05-map",
      type: "map",
      titleZh: "路线发现",
      titleEn: "Routes",
      img: "/catalog/apps/strava-app/screens/05-map.jpg",
      width: 746,
      height: 1619,
      theme: "dark",
      partial: false,
      source: "store-screenshot"
    },
    {
      id: "06-map",
      type: "map",
      titleZh: "开始记录",
      titleEn: "Record",
      img: "/catalog/apps/strava-app/screens/06-map.jpg",
      width: 750,
      height: 1625,
      theme: "light",
      partial: false,
      source: "store-preview-video"
    },
    {
      id: "07-sheet",
      type: "sheet",
      titleZh: "选择运动",
      titleEn: "Choose a sport",
      img: "/catalog/apps/strava-app/screens/07-sheet.jpg",
      width: 750,
      height: 1625,
      theme: "light",
      partial: false,
      source: "store-preview-video"
    },
    {
      id: "08-list",
      type: "list",
      titleZh: "排行榜",
      titleEn: "Leaderboard",
      img: "/catalog/apps/strava-app/screens/08-list.jpg",
      width: 750,
      height: 1625,
      theme: "light",
      partial: false,
      source: "store-preview-video"
    }
  ]
};
