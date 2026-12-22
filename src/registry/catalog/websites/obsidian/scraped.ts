import type { CatalogScrapedData } from "@/core/design-md";

export const obsidianScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "1120px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://obsidian.md/",
      desktopImg: "/catalog/obsidian/pages/home-desktop.jpg",
      mobileImg: "/catalog/obsidian/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全站导航栏",
          nameEn: "Site navigation",
          layoutZh: "横向导航",
          layoutEn: "Navigation bar",
          noteZh: "紫色晶石标志靠左，桌面并列产品入口，手机折叠为菜单。",
          noteEn:
            "The crystal mark leads a row of product links; mobile reduces the links to a menu.",
          bounds: {
            desktop: { topPct: 0.0, heightPct: 1.3353 },
            mobile: { topPct: 0.0, heightPct: 0.6425 }
          }
        },
        {
          index: "02",
          nameZh: "下载与笔记工作台",
          nameEn: "Download and workspace",
          layoutZh: "主图叠层",
          layoutEn: "Layered stage",
          noteZh:
            "下载按钮下展示桌面编辑器、关系图和手机界面；随后用简明段落说明隐私与文件所有权。",
          noteEn:
            "The download leads into a working note, its graph and a phone view, followed by privacy and file-ownership principles.",
          bounds: {
            desktop: { topPct: 1.3353, heightPct: 26.9881 },
            mobile: { topPct: 0.6425, heightPct: 22.8611 }
          }
        },
        {
          index: "03",
          nameZh: "四种笔记工具",
          nameEn: "Four note tools",
          layoutZh: "演示网格",
          layoutEn: "Demo grid",
          noteZh: "链接、关系图、画布和插件各有自己的演示框，桌面双栏，手机逐张浏览。",
          noteEn:
            "Links, Graph, Canvas and Plugins each get a distinct visual example. The two columns collapse into a vertical sequence.",
          bounds: {
            desktop: { topPct: 28.3234, heightPct: 23.5609 },
            mobile: { topPct: 23.5036, heightPct: 28.9324 }
          }
        },
        {
          index: "04",
          nameZh: "设备间同步",
          nameEn: "Cross-device sync",
          layoutZh: "图文对照",
          layoutEn: "Text and UI",
          noteZh: "紫底示例列出共享笔记库的协作者，左侧列出同步能力并链接至 Sync 产品页。",
          noteEn:
            "A violet-backed Shared vaults panel lists collaborators beside the sync feature list and a link to the Sync product page.",
          bounds: {
            desktop: { topPct: 51.8843, heightPct: 10.6083 },
            mobile: { topPct: 52.436, heightPct: 12.678 }
          }
        },
        {
          index: "05",
          nameZh: "公开发布",
          nameEn: "Web publishing",
          layoutZh: "产品样例",
          layoutEn: "Product sample",
          noteZh: "笔记网站预览把发布后的阅读体验放在宣传文案旁边。",
          noteEn:
            "A preview of a published notes site shows the reading experience alongside the pitch.",
          bounds: {
            desktop: { topPct: 62.4926, heightPct: 19.7181 },
            mobile: { topPct: 65.114, heightPct: 14.1986 }
          }
        },
        {
          index: "06",
          nameZh: "下载与社区",
          nameEn: "Download and community",
          layoutZh: "资源入口",
          layoutEn: "Action links",
          noteZh: "再次提供下载，并把用户引向社区和帮助入口。",
          noteEn:
            "The closing invitation repeats the download and groups routes to community and help.",
          bounds: {
            desktop: { topPct: 82.2107, heightPct: 8.5905 },
            mobile: { topPct: 79.3126, heightPct: 8.2878 }
          }
        },
        {
          index: "07",
          nameZh: "网站页脚",
          nameEn: "Site footer",
          layoutZh: "分组链接",
          layoutEn: "Grouped links",
          noteZh: "产品、社区和资源分组列出，宽屏并排，窄屏自然折行。",
          noteEn:
            "Product, community and resource links share a broad footer and wrap into groups on small screens.",
          bounds: {
            desktop: { topPct: 90.8012, heightPct: 9.1988 },
            mobile: { topPct: 87.6004, heightPct: 12.3996 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价与服务",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://obsidian.md/pricing",
      desktopImg: "/catalog/obsidian/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/obsidian/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全站导航栏",
          nameEn: "Site navigation",
          layoutZh: "横向导航",
          layoutEn: "Navigation bar",
          noteZh: "紫色晶石标志靠左，桌面并列产品入口，手机折叠为菜单。",
          noteEn:
            "The crystal mark leads a row of product links; mobile reduces the links to a menu.",
          bounds: {
            desktop: { topPct: 0.0, heightPct: 2.4116 },
            mobile: { topPct: 0.0, heightPct: 1.1806 }
          }
        },
        {
          index: "02",
          nameZh: "免费应用与计费周期",
          nameEn: "Free app and billing period",
          layoutZh: "主题陈述",
          layoutEn: "Intro statement",
          noteZh: "先说明应用免费且无需注册，再用开关切换年付与月付。",
          noteEn:
            "The free, no-sign-up app appears before the yearly/monthly switch, separate from optional services.",
          bounds: {
            desktop: { topPct: 2.4116, heightPct: 17.9528 },
            mobile: { topPct: 1.1806, heightPct: 12.0032 }
          }
        },
        {
          index: "03",
          nameZh: "同步与发布方案",
          nameEn: "Sync and Publish add-ons",
          layoutZh: "方案卡片",
          layoutEn: "Plan cards",
          noteZh: "Sync 与 Publish 并排比较；手机先显示 Sync，再显示 Publish。",
          noteEn:
            "Sync and Publish sit side by side on desktop, and in that order down the mobile page.",
          bounds: {
            desktop: { topPct: 20.3644, heightPct: 18.8103 },
            mobile: { topPct: 13.1838, heightPct: 23.6521 }
          }
        },
        {
          index: "04",
          nameZh: "主动支持",
          nameEn: "Optional support",
          layoutZh: "支持卡片",
          layoutEn: "Support cards",
          noteZh: "Catalyst 与 Commercial 两张卡片解释如何支持开发，与功能附加服务分组。",
          noteEn:
            "Catalyst and Commercial support have their own cards, separate from feature add-ons.",
          bounds: {
            desktop: { topPct: 39.1747, heightPct: 21.865 },
            mobile: { topPct: 36.8359, heightPct: 25.0689 }
          }
        },
        {
          index: "05",
          nameZh: "购买问答",
          nameEn: "Purchase questions",
          layoutZh: "问答列表",
          layoutEn: "FAQ list",
          noteZh: "问题按行组织，覆盖商用、退款和折扣等具体购买疑问。",
          noteEn: "Rows separate questions about commercial use, refunds and discounts.",
          bounds: {
            desktop: { topPct: 61.0397, heightPct: 22.3472 },
            mobile: { topPct: 61.9048, heightPct: 15.3089 }
          }
        },
        {
          index: "06",
          nameZh: "网站页脚",
          nameEn: "Site footer",
          layoutZh: "分组链接",
          layoutEn: "Grouped links",
          noteZh: "产品、社区和资源分组列出，宽屏并排，窄屏自然折行。",
          noteEn:
            "Product, community and resource links share a broad footer and wrap into groups on small screens.",
          bounds: {
            desktop: { topPct: 83.3869, heightPct: 16.6131 },
            mobile: { topPct: 77.2137, heightPct: 22.7863 }
          }
        }
      ]
    },
    {
      id: "sync",
      titleZh: "同步产品",
      titleEn: "Sync",
      path: "/sync",
      url: "https://obsidian.md/sync",
      desktopImg: "/catalog/obsidian/pages/sync-desktop.jpg",
      mobileImg: "/catalog/obsidian/pages/sync-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全站导航栏",
          nameEn: "Site navigation",
          layoutZh: "横向导航",
          layoutEn: "Navigation bar",
          noteZh: "紫色晶石标志靠左，桌面并列产品入口，手机折叠为菜单。",
          noteEn:
            "The crystal mark leads a row of product links; mobile reduces the links to a menu.",
          bounds: {
            desktop: { topPct: 0.0, heightPct: 1.6863 },
            mobile: { topPct: 0.0, heightPct: 0.9453 }
          }
        },
        {
          index: "02",
          nameZh: "多端同步首屏",
          nameEn: "Multi-device hero",
          layoutZh: "主题陈述",
          layoutEn: "Intro statement",
          noteZh: "独立的同步产品页以统一访问笔记为主张，不重复首页的下载首屏。",
          noteEn: "A focused cross-device pitch replaces the general app download hero.",
          bounds: {
            desktop: { topPct: 1.6863, heightPct: 11.1674 },
            mobile: { topPct: 0.9453, heightPct: 10.0363 }
          }
        },
        {
          index: "03",
          nameZh: "隐私与历史",
          nameEn: "Privacy and history",
          layoutZh: "功能分组",
          layoutEn: "Feature group",
          noteZh: "加密与版本恢复放在同一段，用具体能力说明数据保护。",
          noteEn:
            "Encryption and version history turn a broad privacy promise into specific capabilities.",
          bounds: {
            desktop: { topPct: 12.8537, heightPct: 16.8446 },
            mobile: { topPct: 10.9816, heightPct: 18.1503 }
          }
        },
        {
          index: "04",
          nameZh: "同步设置",
          nameEn: "Sync settings",
          layoutZh: "配置样例",
          layoutEn: "Settings sample",
          noteZh: "展示文件类型和设置控制，使允许哪些内容同步变得直观。",
          noteEn:
            "A settings example explains which files and preferences can travel between devices.",
          bounds: {
            desktop: { topPct: 29.6983, heightPct: 13.3034 },
            mobile: { topPct: 29.1319, heightPct: 21.522 }
          }
        },
        {
          index: "05",
          nameZh: "共享笔记库",
          nameEn: "Shared vaults",
          layoutZh: "协作说明",
          layoutEn: "Team use",
          noteZh: "从个人设置转向共享笔记库，说明小组如何一起使用。",
          noteEn: "The story shifts from personal control to working together in a shared vault.",
          bounds: {
            desktop: { topPct: 43.0017, heightPct: 19.9363 },
            mobile: { topPct: 50.6539, heightPct: 5.2308 }
          }
        },
        {
          index: "06",
          nameZh: "同步订阅",
          nameEn: "Sync subscriptions",
          layoutZh: "方案对照",
          layoutEn: "Plan comparison",
          noteZh: "以 Standard 和 Plus 两档呈现同步容量与使用范围。",
          noteEn: "Standard and Plus plans compare the scope of the sync service.",
          bounds: {
            desktop: { topPct: 62.938, heightPct: 19.0744 },
            mobile: { topPct: 55.8847, heightPct: 20.3245 }
          }
        },
        {
          index: "07",
          nameZh: "数据自主权",
          nameEn: "Data ownership",
          layoutZh: "收尾行动",
          layoutEn: "Closing action",
          noteZh: "订阅方案之后，用独立的行动区重申数据控制权。",
          noteEn:
            "A distinct closing action follows the plan table and returns to control of personal data.",
          bounds: {
            desktop: { topPct: 82.0124, heightPct: 6.3706 },
            mobile: { topPct: 76.2092, heightPct: 5.546 }
          }
        },
        {
          index: "08",
          nameZh: "网站页脚",
          nameEn: "Site footer",
          layoutZh: "分组链接",
          layoutEn: "Grouped links",
          noteZh: "产品、社区和资源分组列出，宽屏并排，窄屏自然折行。",
          noteEn:
            "Product, community and resource links share a broad footer and wrap into groups on small screens.",
          bounds: {
            desktop: { topPct: 88.383, heightPct: 11.617 },
            mobile: { topPct: 81.7552, heightPct: 18.2448 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "header",
      index: "01",
      nameZh: "全站导航",
      nameEn: "Site navigation",
      selector: "header.header",
      bbox: "1440 × 90px @ y=0px",
      img: "/catalog/obsidian/sections/01-header.jpg",
      noteZh: "桌面导航的原始高度与链接留白。",
      noteEn: "The complete desktop header with its original link spacing."
    },
    {
      id: "hero",
      index: "02",
      nameZh: "下载首屏",
      nameEn: "Download hero",
      selector: "h1",
      bbox: "1440 × 427px @ y=90px",
      img: "/catalog/obsidian/sections/02-hero.jpg",
      noteZh: "左对齐标题与下载主次动作。",
      noteEn: "The left-aligned introduction and primary and secondary download actions."
    },
    {
      id: "features",
      index: "03",
      nameZh: "笔记功能网格",
      nameEn: "Note feature grid",
      selector: "h2.text-title",
      bbox: "1440 × 860px @ y=1870px",
      img: "/catalog/obsidian/sections/03-features.jpg",
      noteZh: "功能标题下方，双栏示例用真实笔记与节点解释链接和关系图。",
      noteEn: "The section title leads into two working examples of links and the graph."
    },
    {
      id: "sync",
      index: "04",
      nameZh: "跨端同步",
      nameEn: "Cross-device sync",
      selector: "h2.text-title",
      bbox: "1440 × 660px @ y=3440px",
      img: "/catalog/obsidian/sections/04-sync.jpg",
      noteZh: "同步文案与产品样例形成一组。",
      noteEn: "Product evidence sits next to the sync pitch."
    },
    {
      id: "footer",
      index: "05",
      nameZh: "网站页脚",
      nameEn: "Site footer",
      selector: "footer.container",
      bbox: "1440 × 620px @ y=6120px",
      img: "/catalog/obsidian/sections/05-footer.jpg",
      noteZh: "分组资源链接与底部品牌信息。",
      noteEn: "Grouped resource links and the closing brand information."
    }
  ],
  measuredColors: [
    {
      roleZh: "页面画布",
      roleEn: "Page canvas",
      cssVar: "html",
      hex: "#0F0F0F",
      share: "root canvas"
    },
    {
      roleZh: "工作面板",
      roleEn: "Workspace surface",
      cssVar: ".theme-dark",
      hex: "#1F1F1F",
      share: "37.7% sampled background area"
    },
    {
      roleZh: "暗色卡片",
      roleEn: "Dark card",
      cssVar: ".bg-gray-900",
      hex: "#171717",
      share: "19% sampled background area"
    },
    {
      roleZh: "正文与标题",
      roleEn: "Text and headings",
      cssVar: "h1.text-title, h2.text-title",
      hex: "#EEEEEE",
      share: "137 sampled text nodes"
    },
    {
      roleZh: "次级文案",
      roleEn: "Secondary copy",
      cssVar: ".text-muted",
      hex: "#BCBCBC",
      share: "40 sampled text nodes"
    },
    {
      roleZh: "结构边框",
      roleEn: "Panel borders",
      cssVar: ".border-gray-800",
      hex: "#262626",
      share: "6 sampled borders"
    },
    {
      roleZh: "下载主操作",
      roleEn: "Download action",
      cssVar: ".button-primary",
      hex: "#7C3AED",
      share: "primary CTA fill"
    },
    {
      roleZh: "辅助链接",
      roleEn: "Accent links",
      cssVar: ".text-accent",
      hex: "#A78BFA",
      share: "secondary action text"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "60px",
      weight: "600",
      lineHeight: "60px",
      tracking: "-1.2px",
      cssSnippet: "font: 600 60px/60px ui-sans-serif; letter-spacing: -1.2px;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "60px",
      weight: "600",
      lineHeight: "60px",
      tracking: "-1.2px",
      cssSnippet: "font: 600 60px/60px ui-sans-serif; letter-spacing: -1.2px;"
    },
    {
      level: "Hero lead",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "36px",
      weight: "400",
      lineHeight: "40px",
      tracking: "normal",
      cssSnippet: "font: 400 36px/40px ui-sans-serif; letter-spacing: normal;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "19.5px",
      tracking: "normal",
      cssSnippet: "font: 400 12px/19.5px ui-monospace; letter-spacing: normal;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全站导航栏",
      targetEn: "Site header",
      radius: "0px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "90px desktop; 60px mobile",
      cssSnippet: "height: 90px; border-bottom: 1px solid transparent;"
    },
    {
      targetZh: "导航入口",
      targetEn: "Navigation link",
      radius: "8px",
      border: "0",
      shadow: "none",
      extra: "padding: 8px 12px",
      cssSnippet: "border-radius: 8px; padding: 8px 12px;"
    },
    {
      targetZh: "下载主按钮",
      targetEn: "Download button",
      radius: "8px",
      border: "0",
      shadow:
        "rgb(255, 255, 255) 0px 0px 0px 0px inset, rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px",
      extra: "padding: 16px 24px",
      cssSnippet: "border-radius: 8px; padding: 16px 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "下载按钮",
      targetEn: "Primary download",
      restBg: "#7C3AED",
      restBorder: "none",
      restColor: "#FFFFFF",
      hoverBg: "#8B5CF6",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "background-color: #8B5CF6; color: #FFFFFF;"
    },
    {
      targetZh: "定价导航",
      targetEn: "Pricing navigation",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#BCBCBC",
      hoverBg: "#262626",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "0s",
      cssSnippet: "background-color: #262626; color: #FFFFFF;"
    },
    {
      targetZh: "其他平台",
      targetEn: "Other platforms",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#A78BFA",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#C4B5FD",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "background-color: transparent; color: #C4B5FD;"
    }
  ]
};
