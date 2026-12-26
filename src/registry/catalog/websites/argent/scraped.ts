import type { CatalogScrapedData } from "@/core/design-md";

export const argentScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.argent.xyz/",
      desktopImg: "/catalog/argent/pages/home-desktop.webp",
      mobileImg: "/catalog/argent/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简顶部导航栏",
          nameEn: "Clean Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "64px Topbar",
          noteZh: "64px 纯白顶栏，左置 Ready 标志，右置 Partners 与蓝色下载胶囊。",
          noteEn: "64px crisp white header pairing the Ready mark with navigation links and a rounded CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.46 },
            mobile: { topPct: 0, heightPct: 1.0 }
          }
        },
        {
          index: "02",
          nameZh: "超粗标题与钱包首屏",
          nameEn: "Bold Wallet Hero",
          layoutZh: "左文右机框",
          layoutEn: "2-Col Hero",
          noteZh: "顶部置入品牌焕新通告条，左侧 96px 超粗窄体大标题对应右侧真实手机余额界面。",
          noteEn: "Rebrand banner above a 96px condensed uppercase headline paired with a dark mobile wallet frame.",
          bounds: {
            desktop: { topPct: 1.46, heightPct: 20.14 },
            mobile: { topPct: 1.0, heightPct: 23.0 }
          }
        },
        {
          index: "03",
          nameZh: "摄影横带与三步流程",
          nameEn: "Photo Strip & Steps",
          layoutZh: "满幅图三列",
          layoutEn: "Banner & 3-Col",
          noteZh: "满幅社区狂欢摄影横切画面，紧接三等列说明选社区、支团队与解锁奖励步骤。",
          noteEn: "Full-bleed crowd photography above a sharp three-column onboarding flow.",
          bounds: {
            desktop: { topPct: 21.6, heightPct: 16.14 },
            mobile: { topPct: 24.0, heightPct: 14.0 }
          }
        },
        {
          index: "04",
          nameZh: "限量权益与实景图集",
          nameEn: "Exclusive Rewards Band",
          layoutZh: "图集拼贴带",
          layoutEn: "Media Collage",
          noteZh: "双排高质感周边球衣与线下见面会摄影拼贴展示非金钱类社区特权。",
          noteEn: "Editorial collage showcasing signed merch, VIP passes, and community gatherings.",
          bounds: {
            desktop: { topPct: 37.74, heightPct: 23.2 },
            mobile: { topPct: 38.0, heightPct: 25.5 }
          }
        },
        {
          index: "05",
          nameZh: "多币种支付功能讲解",
          nameEn: "Payment Features Split",
          layoutZh: "左列右机框",
          layoutEn: "Split Features",
          noteZh: "左侧清晰列举美元储蓄、低费率全球消费与秒级转账，右侧搭配浅色卡片样机。",
          noteEn: "Feature list for digital dollars and global spending balanced beside a clean mobile UI mockup.",
          bounds: {
            desktop: { topPct: 60.94, heightPct: 19.32 },
            mobile: { topPct: 63.5, heightPct: 18.0 }
          }
        },
        {
          index: "06",
          nameZh: "纯黑下载转化总页脚",
          nameEn: "Dark Download Footer",
          layoutZh: "黑底双徽章",
          layoutEn: "Dark Footer",
          noteZh: "底端切入纯黑画布，珊瑚橙强调标语旁并列双端应用商店徽章与法律条款。",
          noteEn: "High-contrast #000000 footer pairing coral display text with App Store and Google Play badges.",
          bounds: {
            desktop: { topPct: 80.26, heightPct: 19.74 },
            mobile: { topPct: 81.5, heightPct: 18.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "header",
      index: "01",
      nameZh: "纯白极简顶部导航栏",
      nameEn: "Clean Top Navbar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/argent/sections/01-header.webp",
      noteZh: "64px 轻巧纯白导航条清晰隔开品牌标志与操作入口。",
      noteEn: "Compact 64px pure white navigation bar framing the Ready brand mark and menu items."
    },
    {
      id: "hero",
      index: "02",
      nameZh: "超粗标题与钱包首屏",
      nameEn: "Bold Wallet Hero",
      selector: "<section>",
      bbox: "1440 × 886px (y: 64px)",
      img: "/catalog/argent/sections/02-hero.webp",
      noteZh: "含 Argent 更名 Ready 通知条、96px 超粗窄体全大写口号与手机钱包样机。",
      noteEn: "Features the Argent-to-Ready banner, 96px condensed headline, and mobile balance screen."
    },
    {
      id: "gallery",
      index: "03",
      nameZh: "摄影横带与三步流程",
      nameEn: "Photo Strip & 3-Step Flow",
      selector: "<section>",
      bbox: "1440 × 710px (y: 950px)",
      img: "/catalog/argent/sections/03-gallery.webp",
      noteZh: "满幅粉丝活动照片下方无缝衔接三等列极简步骤文案。",
      noteEn: "Full-bleed event photography transitioning directly into three bold onboarding steps."
    },
    {
      id: "rewards",
      index: "04",
      nameZh: "限量权益与实景图集",
      nameEn: "Rewards Media Collage",
      selector: "<section>",
      bbox: "1440 × 1020px (y: 1660px)",
      img: "/catalog/argent/sections/04-rewards.webp",
      noteZh: "高质感暗调球衣与社群实拍照片凸显真实消费场景价值。",
      noteEn: "Moody editorial photography illustrating physical merch drops and backstage fan access."
    },
    {
      id: "features",
      index: "05",
      nameZh: "多币种支付功能讲解",
      nameEn: "More Than a Way to Pay",
      selector: "<section>",
      bbox: "1440 × 850px (y: 2680px)",
      img: "/catalog/argent/sections/05-features.webp",
      noteZh: "浅灰底色左右分栏，左侧精炼图标列表配合右侧明朗钱包卡片样机。",
      noteEn: "Asymmetric split highlighting core wallet perks beside a crisp white card preview."
    },
    {
      id: "footer",
      index: "06",
      nameZh: "纯黑下载转化总页脚",
      nameEn: "Dark Download Footer",
      selector: "<footer>",
      bbox: "1440 × 868px (y: 3530px)",
      img: "/catalog/argent/sections/06-footer.webp",
      noteZh: "纯黑背景反衬白橙双色下载口号、双端商店按钮与三栏协议链接。",
      noteEn: "Stark #000000 closing band carrying dual app store badges and clean legal columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖白主舞台画布底色",
      roleEn: "Warm Off-White Canvas",
      cssVar: "--brand-canvas",
      hex: "#F9F9F9",
      share: "71.2%"
    },
    {
      roleZh: "纯黑摄影底与总页脚",
      roleEn: "Stark Black Footer",
      cssVar: "--brand-dark",
      hex: "#000000",
      share: "12.9%"
    },
    {
      roleZh: "纯白导航与卡片表面",
      roleEn: "Pure White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "12.4%"
    },
    {
      roleZh: "电蓝辅助链接强调色",
      roleEn: "Electric Blue Action",
      cssVar: "--brand-blue",
      hex: "#1179F4",
      share: "1.9%"
    },
    {
      roleZh: "品牌珊瑚橙标志点缀",
      roleEn: "Ready Coral Accent",
      cssVar: "--brand-accent",
      hex: "#FF6A3D",
      share: "1.2%"
    },
    {
      roleZh: "核心超粗标题深墨色",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#171717",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Barlow Condensed",
      freeAlternative: "Archivo",
      size: "96px",
      weight: "900",
      lineHeight: "86.4px (0.90)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Archivo", system-ui, sans-serif; font-size: 96px; font-weight: 900; line-height: 0.9; text-transform: uppercase; color: #171717;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Barlow Condensed",
      freeAlternative: "Archivo",
      size: "68px",
      weight: "900",
      lineHeight: "61.2px (0.90)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Archivo", system-ui, sans-serif; font-size: 68px; font-weight: 900; line-height: 0.9; text-transform: uppercase; color: #171717;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Barlow",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "21.6px (1.20)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 18px; line-height: 1.2; color: #171717;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电蓝导航主操作圆角钮",
      targetEn: "Rounded Blue Nav CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "background: #1179F4",
      cssSnippet: "padding: 8px 16px; border-radius: 8px; background: #1179F4; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "满幅圆角摄影拼贴框",
      targetEn: "Editorial Photo Frame",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "object-fit: cover",
      cssSnippet: "border-radius: 12px; overflow: hidden; object-fit: cover;"
    },
    {
      targetZh: "纯黑页脚商店下载徽章",
      targetEn: "App Store Badge Button",
      radius: "8px",
      border: "1px solid #333333",
      shadow: "none",
      extra: "background: #000000",
      cssSnippet: "background: #000000; border: 1px solid #333333; border-radius: 8px; padding: 10px 18px; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电蓝导航下载胶囊",
      targetEn: "Blue Download Button",
      restBg: "#1179F4",
      restBorder: "#1179F4",
      restColor: "#FFFFFF",
      hoverBg: "#0D63CC",
      hoverBorder: "#0D63CC",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".ready-blue { background: #1179F4; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.ready-blue:hover { background: #0D63CC; }"
    },
    {
      targetZh: "珊瑚橙主视觉强调钮",
      targetEn: "Coral Highlight Button",
      restBg: "#FF6A3D",
      restBorder: "#FF6A3D",
      restColor: "#0A0A0A",
      hoverBg: "#FF875B",
      hoverBorder: "#FF875B",
      hoverColor: "#0A0A0A",
      transition: "180ms ease",
      cssSnippet: ".ready-coral { background: #FF6A3D; color: #0A0A0A; border-radius: 8px; transition: background-color 180ms ease; }\n.ready-coral:hover { background: #FF875B; }"
    }
  ]
};
