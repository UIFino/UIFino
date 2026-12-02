import type { SiteHeaderProps } from "../site-header";

export const content = {
  en: {
    brand: "Tidewater",
    menus: [
      {
        id: "destinations",
        label: "Destinations",
        items: [
          { title: "Coast", description: "Fishing villages and quiet bays, 42 stays", icon: "coast", href: "#" },
          { title: "Mountains", description: "Timber lodges with woodstoves, 28 stays", icon: "mountain", href: "#" },
          { title: "Countryside", description: "Farmhouses and orchards, 35 stays", icon: "forest", href: "#" },
          { title: "Cities", description: "Small hotels on walkable streets, 51 stays", icon: "city", href: "#" }
        ],
        featured: {
          eyebrow: "Stay of the month",
          title: "The Salt House, Cornwall",
          description: "A converted net loft above the harbour, with a breakfast room that opens at seven.",
          facts: ["9 rooms", "From $180 a night"],
          cta: "See the stay",
          href: "#"
        }
      },
      {
        id: "experiences",
        label: "Experiences",
        items: [
          { title: "Local guides", description: "Walks led by people who live there", icon: "guide", href: "#" },
          { title: "Dinner at the table", description: "Shared meals cooked by your host", icon: "food", href: "#" },
          { title: "Garden days", description: "Pick, press and pot with the gardener", icon: "garden", href: "#" },
          { title: "Winter retreats", description: "Fireside weekends from November", icon: "fire", href: "#" }
        ]
      }
    ],
    links: [
      { label: "Journal", href: "#" },
      { label: "Gift cards", href: "#" }
    ],
    labels: {
      signIn: "Sign in",
      action: "Book a stay",
      openMenu: "Open menu",
      menuTitle: "Menu",
      menuDescription: "Browse destinations, experiences and account links"
    }
  },
  zh: {
    brand: "潮汐小筑",
    menus: [
      {
        id: "destinations",
        label: "目的地",
        items: [
          { title: "海边", description: "渔村与安静的海湾，42 处住所", icon: "coast", href: "#" },
          { title: "山里", description: "带壁炉的木屋，28 处住所", icon: "mountain", href: "#" },
          { title: "乡野", description: "农舍与果园，35 处住所", icon: "forest", href: "#" },
          { title: "城市", description: "适合步行的小型酒店，51 处住所", icon: "city", href: "#" }
        ],
        featured: {
          eyebrow: "本月之选",
          title: "康沃尔的盐屋",
          description: "由旧渔网仓改建，坐落在港口上方，早餐间七点开门。",
          facts: ["9 间客房", "每晚 1300 元起"],
          cta: "查看住处",
          href: "#"
        }
      },
      {
        id: "experiences",
        label: "体验",
        items: [
          { title: "本地向导", description: "由当地人带你走一走", icon: "guide", href: "#" },
          { title: "围桌晚餐", description: "房东亲手做的家常饭", icon: "food", href: "#" },
          { title: "花园日", description: "跟园丁一起采摘、压花、种盆栽", icon: "garden", href: "#" },
          { title: "冬日小住", description: "十一月起的炉边周末", icon: "fire", href: "#" }
        ]
      }
    ],
    links: [
      { label: "旅行札记", href: "#" },
      { label: "礼品卡", href: "#" }
    ],
    labels: {
      signIn: "登录",
      action: "预订住处",
      openMenu: "打开菜单",
      menuTitle: "菜单",
      menuDescription: "浏览目的地、体验和账户入口"
    }
  }
} satisfies Record<"en" | "zh", SiteHeaderProps>;
