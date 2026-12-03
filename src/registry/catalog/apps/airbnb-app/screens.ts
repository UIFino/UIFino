import type { CatalogAppScreenSet } from "@/core/design-md";

export const airbnbAppScreens: CatalogAppScreenSet = {
  capturedAt: "2026-12-03",
  storeUrl: "https://apps.apple.com/us/app/airbnb/id401626263",
  developer: "Airbnb, Inc.",
  coverScreenId: "01-home",
  screens: [
    {
      id: "01-home",
      type: "home",
      titleZh: "首页",
      titleEn: "Home",
      img: "/catalog/apps/airbnb-app/screens/01-home.jpg",
      width: 750,
      height: 1399,
      theme: "light",
      partial: true,
      source: "store-screenshot"
    },
    {
      id: "02-list",
      type: "list",
      titleZh: "酒店推荐",
      titleEn: "Hotels",
      img: "/catalog/apps/airbnb-app/screens/02-list.jpg",
      width: 750,
      height: 1398,
      theme: "light",
      partial: true,
      source: "store-screenshot"
    },
    {
      id: "03-list",
      type: "list",
      titleZh: "服务",
      titleEn: "Services",
      img: "/catalog/apps/airbnb-app/screens/03-list.jpg",
      width: 750,
      height: 1399,
      theme: "light",
      partial: true,
      source: "store-screenshot"
    },
    {
      id: "04-detail",
      type: "detail",
      titleZh: "体验详情",
      titleEn: "Experience",
      img: "/catalog/apps/airbnb-app/screens/04-detail.jpg",
      width: 750,
      height: 1398,
      theme: "light",
      partial: true,
      source: "store-screenshot"
    },
    {
      id: "05-map",
      type: "map",
      titleZh: "行程地图",
      titleEn: "Trip map",
      img: "/catalog/apps/airbnb-app/screens/05-map.jpg",
      width: 750,
      height: 1402,
      theme: "light",
      partial: true,
      source: "store-screenshot"
    },
    {
      id: "06-map",
      type: "map",
      titleZh: "旅行地图",
      titleEn: "Travel map",
      img: "/catalog/apps/airbnb-app/screens/06-map.jpg",
      width: 750,
      height: 1397,
      theme: "light",
      partial: true,
      source: "store-screenshot"
    }
  ]
};
