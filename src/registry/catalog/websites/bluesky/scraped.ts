import type { CatalogScrapedData } from "@/core/design-md";

export const blueskyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/about",
      url: "https://bsky.social/about",
      desktopImg: "/catalog/bluesky/pages/home-desktop.webp",
      mobileImg: "/catalog/bluesky/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "晴空蓝主视觉首屏",
          nameEn: "Sky Blue Hero Stage",
          layoutZh: "居中主视觉",
          layoutEn: "Centered Hero",
          noteZh: "满幅晴空蓝底板承托蝴蝶徽标、76px 主标题“Welcome to the social internet.”与应用界面卡片。",
          noteEn: "Full-bleed sky-blue canvas highlighting the butterfly emblem, 76px headline, and product preview card.",
          bounds: {
            desktop: { topPct: 0, heightPct: 14.25 },
            mobile: { topPct: 0, heightPct: 9.47 }
          }
        },
        {
          index: "02",
          nameZh: "开放社交核心宣言",
          nameEn: "Open Social Manifesto",
          layoutZh: "左对齐引言",
          layoutEn: "Manifesto Band",
          noteZh: "紧凑宽幅白字阐述“社交媒体不应被少数巨头控制”的开源使命。",
          noteEn: "Concise bold statement articulating why open protocols matter for public conversation.",
          bounds: {
            desktop: { topPct: 14.25, heightPct: 3.52 },
            mobile: { topPct: 9.47, heightPct: 2.39 }
          }
        },
        {
          index: "03",
          nameZh: "自定义时间线卖点",
          nameEn: "Your Timeline Choice",
          layoutZh: "双栏图文带",
          layoutEn: "Split Feature",
          noteZh: "左侧展示多频道算法选择卡片，右侧精炼说明信息流掌控权。",
          noteEn: "Left feed-picker UI card paired with crisp copy explaining algorithmic choice.",
          bounds: {
            desktop: { topPct: 17.77, heightPct: 8.87 },
            mobile: { topPct: 11.86, heightPct: 6.32 }
          }
        },
        {
          index: "04",
          nameZh: "自主内容浏览控制",
          nameEn: "Control Your Scroll",
          layoutZh: "双栏图文带",
          layoutEn: "Split Feature",
          noteZh: "左右对调呈现审核标签与个性化屏蔽设置界面。",
          noteEn: "Mirrored split framing moderation labels and custom filtering controls.",
          bounds: {
            desktop: { topPct: 26.64, heightPct: 8.71 },
            mobile: { topPct: 18.18, heightPct: 6.5 }
          }
        },
        {
          index: "05",
          nameZh: "无广告轻量社交体验",
          nameEn: "Less Noise Showcase",
          layoutZh: "双栏图文带",
          layoutEn: "Split Feature",
          noteZh: "突出自定义域名身份、好友互动与清爽阅读体验。",
          noteEn: "Highlights custom domain handles, direct conversations, and clutter-free reading.",
          bounds: {
            desktop: { topPct: 35.35, heightPct: 10.28 },
            mobile: { topPct: 24.68, heightPct: 6.79 }
          }
        },
        {
          index: "06",
          nameZh: "权威科技媒体背书条",
          nameEn: "Press Logos Strip",
          layoutZh: "单行徽标墙",
          layoutEn: "Logo Strip",
          noteZh: "TechCrunch、The Verge、Engadget 等媒体单色反白徽标横向排列。",
          noteEn: "Monochrome white press marks including TechCrunch, The Verge, and Engadget.",
          bounds: {
            desktop: { topPct: 45.63, heightPct: 5.12 },
            mobile: { topPct: 31.47, heightPct: 2.36 }
          }
        },
        {
          index: "07",
          nameZh: "白底未来规划矩阵",
          nameEn: "Future & Ecosystem Grid",
          layoutZh: "彩卡编辑墙",
          layoutEn: "Bento Editorial",
          noteZh: "回归纯白底板，以翠绿与暖橙渐变故事卡介绍新功能与社区动向。",
          noteEn: "Clean white band pairing emerald and warm amber gradient cards for platform updates.",
          bounds: {
            desktop: { topPct: 50.75, heightPct: 20.11 },
            mobile: { topPct: 33.83, heightPct: 18.1 }
          }
        },
        {
          index: "08",
          nameZh: "深石板协议展厅与页脚",
          nameEn: "Protocol Band & Footer",
          layoutZh: "暗底加页脚",
          layoutEn: "Dark & Footer",
          noteZh: "切换至 #252B37 深石板蓝展示 AT Protocol 开发者生态、媒体评价与简洁页脚。",
          noteEn: "Deep #252B37 slate showcasing AT Protocol tooling, press quotes, and global footer links.",
          bounds: {
            desktop: { topPct: 70.86, heightPct: 29.14 },
            mobile: { topPct: 51.93, heightPct: 48.07 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "bluesky-sec-01",
      index: "01",
      nameZh: "晴空蓝主视觉首屏",
      nameEn: "Sky Blue Hero Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/bluesky/sections/01-section.webp",
      noteZh: "晴空蓝满幅首屏配蝴蝶徽标与 76px 几何无衬线标题，通透轻盈。",
      noteEn: "Full-bleed #0A7AFF hero with butterfly mark and crisp 76px Inter display headline."
    },
    {
      id: "bluesky-sec-02",
      index: "02",
      nameZh: "开放协议核心宣言",
      nameEn: "Open Protocol Statement",
      selector: "<div>",
      bbox: "1440 × 272px (y: 1102px)",
      img: "/catalog/bluesky/sections/02-div.webp",
      noteZh: "简练有力的大字宣言阐明 Bluesky 的开放互联网理念。",
      noteEn: "Bold left-aligned statement underscoring Bluesky's open-protocol mission."
    },
    {
      id: "bluesky-sec-03",
      index: "03",
      nameZh: "信息流自由选择模块",
      nameEn: "Feed Choice Feature",
      selector: "<section>",
      bbox: "1440 × 686px (y: 1374px)",
      img: "/catalog/bluesky/sections/03-section.webp",
      noteZh: "双栏展示可切换算法时间线的轻量 UI 卡片与核心说明。",
      noteEn: "Two-column split pairing custom feed picker mockups with crisp benefit copy."
    },
    {
      id: "bluesky-sec-04",
      index: "04",
      nameZh: "浏览控制与筛选模块",
      nameEn: "Scroll Control Feature",
      selector: "<section>",
      bbox: "1440 × 673px (y: 2060px)",
      img: "/catalog/bluesky/sections/04-section.webp",
      noteZh: "反向分栏呈现用户可控的内容标签与偏好过滤面板。",
      noteEn: "Mirrored layout presenting user-owned moderation labels and filter switches."
    },
    {
      id: "bluesky-sec-05",
      index: "05",
      nameZh: "纯粹社区体验模块",
      nameEn: "Community Quality Band",
      selector: "<section>",
      bbox: "1440 × 795px (y: 2733px)",
      img: "/catalog/bluesky/sections/05-section.webp",
      noteZh: "强调真实对话、域名认证与极简社交噪音控制。",
      noteEn: "Emphasizes authentic conversations, custom handles, and reduced feed noise."
    },
    {
      id: "bluesky-sec-06",
      index: "06",
      nameZh: "科技媒体报道徽标条",
      nameEn: "Press Logos Strip",
      selector: "<section>",
      bbox: "1440 × 396px (y: 3528px)",
      img: "/catalog/bluesky/sections/06-section.webp",
      noteZh: "横向陈列多家知名科技媒体反白标识，增强公信力。",
      noteEn: "Horizontal row of monochrome press wordmarks reinforcing platform credibility."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白画布",
      roleEn: "Pure White Canvas",
      cssVar: "--bg-canvas",
      hex: "#FFFFFF",
      share: "39.4%"
    },
    {
      roleZh: "冷雾灰边框",
      roleEn: "Cool Fog Border",
      cssVar: "--bg-fog",
      hex: "#D6DBDC",
      share: "37.8%"
    },
    {
      roleZh: "晴空蓝主色",
      roleEn: "Sky Blue Accent",
      cssVar: "--color-accent",
      hex: "#0A7AFF",
      share: "12.0%"
    },
    {
      roleZh: "深石板背景",
      roleEn: "Deep Slate Surface",
      cssVar: "--bg-slate",
      hex: "#252B37",
      share: "10.4%"
    },
    {
      roleZh: "冰蓝浅衬底",
      roleEn: "Ice Blue Surface",
      cssVar: "--bg-ice",
      hex: "#F2F9FF",
      share: "8.9%"
    },
    {
      roleZh: "淡晴空高光",
      roleEn: "Soft Sky Elevated",
      cssVar: "--bg-sky-soft",
      hex: "#E6F2FF",
      share: "3.3%"
    },
    {
      roleZh: "深炭黑墨水",
      roleEn: "Ink Charcoal",
      cssVar: "--color-ink",
      hex: "#1C2228",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "76px",
      weight: "500",
      lineHeight: "90px",
      tracking: "-3px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 76px; font-weight: 500; line-height: 1.18; letter-spacing: -0.04em;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "40px",
      weight: "500",
      lineHeight: "48px",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 40px; font-weight: 500; line-height: 1.2;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "40px",
      weight: "600",
      lineHeight: "48px",
      tracking: "-0.56px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 40px; font-weight: 600; line-height: 1.2; letter-spacing: -0.014em;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "22px",
      weight: "400",
      lineHeight: "26px",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 22px; font-weight: 400; line-height: 1.18;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "主操作按钮",
      targetEn: "Primary Action Button",
      radius: "10px",
      border: "0px none",
      shadow: "none",
      extra: "height: 35px; padding: 0 24px",
      cssSnippet:
        "height: 35px; padding: 0 24px; border-radius: 10px; background: #1C2228; color: #FFFFFF; box-shadow: none;"
    },
    {
      targetZh: "功能展示卡片",
      targetEn: "Feature Preview Card",
      radius: "16px",
      border: "1px solid #D6DBDC",
      shadow: "none",
      extra: "container-max: 1200px",
      cssSnippet:
        "border-radius: 16px; border: 1px solid #D6DBDC; background: #FFFFFF; box-shadow: none;"
    },
    {
      targetZh: "生态叙事彩卡",
      targetEn: "Editorial Bento Card",
      radius: "24px",
      border: "0px none",
      shadow: "none",
      extra: "padding: 32px",
      cssSnippet: "border-radius: 24px; padding: 32px; background: #F2F9FF; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭黑主按钮",
      targetEn: "Primary Dark Button",
      restBg: "#1C2228",
      restBorder: "0px none",
      restColor: "#FFFFFF",
      hoverBg: "#0A7AFF",
      hoverBorder: "0px none",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.3s ease, color 0.3s ease",
      cssSnippet: ".btn-primary:hover { background: #0A7AFF; color: #FFFFFF; }"
    },
    {
      targetZh: "白底次级入口",
      targetEn: "Light Outline Link",
      restBg: "#FFFFFF",
      restBorder: "1px solid #D6DBDC",
      restColor: "#1C2228",
      hoverBg: "#E6F2FF",
      hoverBorder: "1px solid #0A7AFF",
      hoverColor: "#0A7AFF",
      transition: "background-color 0.25s ease, border-color 0.25s ease",
      cssSnippet:
        ".btn-secondary:hover { background: #E6F2FF; border-color: #0A7AFF; color: #0A7AFF; }"
    }
  ]
};
