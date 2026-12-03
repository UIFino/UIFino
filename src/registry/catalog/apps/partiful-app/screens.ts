import type { CatalogAppScreenSet } from "@/core/design-md";

export const partifulAppScreens: CatalogAppScreenSet = {
  capturedAt: "2026-12-03",
  storeUrl: "https://apps.apple.com/us/app/partiful-party-invite-maker/id1662982304",
  developer: "Partiful Co.",
  coverScreenId: "01-compose",
  screens: [
    {
      id: "01-compose",
      type: "compose",
      titleZh: "新建活动",
      titleEn: "New event",
      img: "/catalog/apps/partiful-app/screens/01-compose.jpg",
      width: 750,
      height: 1625,
      theme: "dark",
      partial: false,
      source: "store-preview-video"
    },
    {
      id: "02-compose",
      type: "compose",
      titleZh: "活动特效",
      titleEn: "Effects",
      img: "/catalog/apps/partiful-app/screens/02-compose.jpg",
      width: 750,
      height: 1625,
      theme: "dark",
      partial: false,
      source: "store-preview-video"
    },
    {
      id: "03-sheet",
      type: "sheet",
      titleZh: "分享链接",
      titleEn: "Share link",
      img: "/catalog/apps/partiful-app/screens/03-sheet.jpg",
      width: 750,
      height: 1625,
      theme: "light",
      partial: false,
      source: "store-preview-video"
    },
    {
      id: "04-chat",
      type: "chat",
      titleZh: "群发短信",
      titleEn: "Text blast",
      img: "/catalog/apps/partiful-app/screens/04-chat.jpg",
      width: 750,
      height: 1326,
      theme: "light",
      partial: true,
      source: "store-screenshot"
    },
    {
      id: "05-chat",
      type: "chat",
      titleZh: "短信里的照片",
      titleEn: "Text blast photos",
      img: "/catalog/apps/partiful-app/screens/05-chat.jpg",
      width: 750,
      height: 1625,
      theme: "light",
      partial: false,
      source: "store-preview-video"
    }
  ]
};
