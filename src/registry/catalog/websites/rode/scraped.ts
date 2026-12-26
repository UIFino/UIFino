import type { CatalogScrapedData } from "@/core/design-md";

export const rodeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "音频首页",
      titleEn: "Home",
      path: "/",
      url: "https://rode.com/",
      desktopImg: "/catalog/rode/pages/home-desktop.webp",
      mobileImg: "/catalog/rode/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "黑底居中极简顶栏",
          nameEn: "Minimal Dark Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "81px 纯黑通栏顶栏，左置白色 RØDE 标志，居中分布核心品类导航，右侧配置搜索与地区入口。",
          noteEn: "81px obsidian header with crisp white RØDE wordmark, centered product navigation, and compact search icon.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.69 },
            mobile: { topPct: 0, heightPct: 1.6 }
          }
        },
        {
          index: "02",
          nameZh: "暗调旗舰耳机主视觉",
          nameEn: "NTH-50 Wireless Dark Hero",
          layoutZh: "暗调双栏主屏",
          layoutEn: "Dark Split Hero",
          noteZh: "Studio Sound, Unbound 旗舰无线耳机全宽深色影棚大片，右置粗体白字标题与双行动按钮。",
          noteEn: "Full-bleed dark studio stage for NTH-50 Wireless pairing portrait lighting with right-aligned CTAs.",
          bounds: {
            desktop: { topPct: 1.69, heightPct: 13.62 },
            mobile: { topPct: 1.6, heightPct: 14.8 }
          }
        },
        {
          index: "03",
          nameZh: "纯白悬臂支架特写",
          nameEn: "LPA1 Studio Arm Showcase",
          layoutZh: "浅底单品特写",
          layoutEn: "Light Studio Band",
          noteZh: "高反差切入纯白画布展示 LPA1 悬臂支架工业轮廓，极简居中字排版与深炭灰直角按钮。",
          noteEn: "High-contrast switch to pure #FFFFFF canvas highlighting LPA1 silhouette with compact centered copy.",
          bounds: {
            desktop: { topPct: 15.31, heightPct: 13.99 },
            mobile: { topPct: 16.4, heightPct: 14.8 }
          }
        },
        {
          index: "04",
          nameZh: "纯黑导播台硬件屏",
          nameEn: "RØDECaster Video Stage",
          layoutZh: "黑底硬件展屏",
          layoutEn: "Dark Hardware Band",
          noteZh: "再次回归纯黑影棚聚焦 RØDECaster Video 导播面板，以微距接口光影建立专业广电气质。",
          noteEn: "Low-key #000000 stage showcasing RØDECaster Video hardware console with subtle specular rim lighting.",
          bounds: {
            desktop: { topPct: 29.3, heightPct: 13.9 },
            mobile: { topPct: 31.2, heightPct: 14.6 }
          }
        },
        {
          index: "05",
          nameZh: "领夹无线麦暗房特写",
          nameEn: "Wireless Micro Feature Band",
          layoutZh: "暗棚微距横幅",
          layoutEn: "Macro Dark Band",
          noteZh: "深黑背景托起微型无线发射器与充电盒，左文右图保持 50/50 呼吸平衡。",
          noteEn: "Balanced 50/50 darkroom showcase isolating the Wireless Micro transmitter and compact charging case.",
          bounds: {
            desktop: { topPct: 43.2, heightPct: 15.8 },
            mobile: { topPct: 45.8, heightPct: 14.2 }
          }
        },
        {
          index: "06",
          nameZh: "浅底套装组合展示",
          nameEn: "RØDE Kits Bundle Row",
          layoutZh: "白底俯拍套装",
          layoutEn: "Flatlay Bundle",
          noteZh: "明亮桌面俯拍创作者全套声学装备，干净留白突出硬件阵列秩序。",
          noteEn: "Bright overhead flatlay presenting curated creator kits with airy whitespace and crisp product spacing.",
          bounds: {
            desktop: { topPct: 59.0, heightPct: 15.2 },
            mobile: { topPct: 60.0, heightPct: 14.0 }
          }
        },
        {
          index: "07",
          nameZh: "三列新闻与更新墙",
          nameEn: "News & Firmware 3-Col Grid",
          layoutZh: "三列图文资讯",
          layoutEn: "3-Col News Grid",
          noteZh: "三等列无边框图文卡片呈现固件升级与新品动态，保持统一横图比例与短标题。",
          noteEn: "Clean borderless three-column editorial grid covering firmware updates and studio releases.",
          bounds: {
            desktop: { topPct: 74.2, heightPct: 14.9 },
            mobile: { topPct: 74.0, heightPct: 15.24 }
          }
        },
        {
          index: "08",
          nameZh: "纯黑订阅与多列页脚",
          nameEn: "Dark Newsletter & Footer",
          layoutZh: "黑底三列页脚",
          layoutEn: "Dark Footer",
          noteZh: "纯黑页脚上方集成邮件订阅框，下方展开产品、支持与公司链接列并居中品牌徽标。",
          noteEn: "Obsidian footer combining compact newsletter signup with structured link columns and centered mark.",
          bounds: {
            desktop: { topPct: 89.1, heightPct: 10.9 },
            mobile: { topPct: 89.24, heightPct: 10.76 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "rode-sec-01",
      index: "01",
      nameZh: "纯黑品牌顶栏",
      nameEn: "Obsidian Brand Header",
      selector: "<header>",
      bbox: "1440 × 81px (y: 0px)",
      img: "/catalog/rode/sections/01-header.webp",
      noteZh: "81px 纯黑通栏导航，白字对比鲜明，无装饰边线。",
      noteEn: "81px pure black navigation bar with sharp white wordmark and uncluttered horizontal links."
    },
    {
      id: "rode-sec-02",
      index: "02",
      nameZh: "无线耳机首屏主舞台",
      nameEn: "Wireless Headphone Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 81px)",
      img: "/catalog/rode/sections/02-div.webp",
      noteZh: "全宽人物与硬件融合大片，左侧突出佩戴轮廓，右侧清晰呈现产品标题与双按钮。",
      noteEn: "Full-bleed portrait and hardware composition framing the headline and dual rectangular CTAs on the right."
    },
    {
      id: "rode-sec-03",
      index: "03",
      nameZh: "纯黑多列站脚区",
      nameEn: "Dark Multi-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 521px (y: 4261px)",
      img: "/catalog/rode/sections/03-footer.webp",
      noteZh: "低噪点深黑收尾区，清晰整合订阅入口、三组链接导航与社媒图标。",
      noteEn: "Minimal #000000 footer integrating newsletter input, three link columns, and monochrome social icons."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白商品展示画布",
      roleEn: "Pure White Canvas",
      cssVar: "--rode-canvas",
      hex: "#FFFFFF",
      share: "53.0%"
    },
    {
      roleZh: "纯黑影棚舞台底色",
      roleEn: "Obsidian Stage Black",
      cssVar: "--rode-obsidian",
      hex: "#000000",
      share: "41.7%"
    },
    {
      roleZh: "深炭黑主按钮与墨色",
      roleEn: "Graphite Charcoal Ink",
      cssVar: "--rode-ink",
      hex: "#14181A",
      share: "5.3%"
    },
    {
      roleZh: "次级金属中性银灰",
      roleEn: "Brushed Silver Muted",
      cssVar: "--rode-muted",
      hex: "#B8BABA",
      share: "0.8%"
    },
    {
      roleZh: "浅灰卡片与分割衬底",
      roleEn: "Soft Neutral Surface",
      cssVar: "--rode-surface",
      hex: "#F4F5F6",
      share: "1.2%"
    },
    {
      roleZh: "发丝边框中性灰",
      roleEn: "Hairline Neutral Border",
      cssVar: "--rode-border",
      hex: "#E2E4E6",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "700",
      lineHeight: "52.8px (1.10)",
      tracking: "-0.02em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 48px; font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "26px",
      weight: "600",
      lineHeight: "31.2px (1.20)",
      tracking: "-0.01em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 26px; font-weight: 600; line-height: 1.2; letter-spacing: -0.01em; color: #FFFFFF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #14181A;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "冷峻微圆角主行动按钮（Shop Now）",
      targetEn: "Primary Graphite CTA Button",
      radius: "4px",
      border: "2px solid #14181A",
      shadow: "none",
      extra: "height: 44px · padding: 0 24px",
      cssSnippet:
        "height: 44px; padding: 0 24px; border-radius: 4px; background: #14181A; color: #FFFFFF; border: 2px solid #14181A;"
    },
    {
      targetZh: "纯黑无框通栏导航条",
      targetEn: "Frameless Black Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 81px",
      cssSnippet: "height: 81px; background: #000000; color: #FFFFFF; border: none;"
    },
    {
      targetZh: "无框横图资讯卡片",
      targetEn: "Borderless Editorial Card",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "aspect-ratio: 16 / 9",
      cssSnippet: "border-radius: 0px; border: none; box-shadow: none; background: transparent;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主行动按钮（Shop Now）",
      targetEn: "Primary Shop Button",
      restBg: "#14181A",
      restBorder: "#14181A",
      restColor: "#FFFFFF",
      hoverBg: "#2C3337",
      hoverBorder: "#2C3337",
      hoverColor: "#FFFFFF",
      transition: "all 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".rode-btn { background: #14181A; color: #FFFFFF; border-radius: 4px; transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.rode-btn:hover { background: #2C3337; }"
    },
    {
      targetZh: "深底反白描边按钮（Learn More）",
      targetEn: "Inverse Outlined Button",
      restBg: "transparent",
      restBorder: "#FFFFFF",
      restColor: "#FFFFFF",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#14181A",
      transition: "all 160ms ease",
      cssSnippet:
        ".rode-btn-ghost { background: transparent; border: 1px solid #FFFFFF; color: #FFFFFF; transition: all 160ms ease; }\n.rode-btn-ghost:hover { background: #FFFFFF; color: #14181A; }"
    }
  ]
};
