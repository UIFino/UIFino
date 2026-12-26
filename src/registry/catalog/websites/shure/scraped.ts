import type { CatalogScrapedData } from "@/core/design-md";

export const shureScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1232px",
  pages: [
    {
      id: "home",
      titleZh: "声学首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.shure.com/",
      desktopImg: "/catalog/shure/pages/home-desktop.webp",
      mobileImg: "/catalog/shure/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗黑荧光绿徽标顶栏",
          nameEn: "Obsidian & Acid-Lime Header",
          layoutZh: "黑底单行顶栏",
          layoutEn: "Dark Single Nav",
          noteZh: "95px 纯黑顶栏底衬 1px #333335 细线，左侧醒目荧光酸绿 SHURE 徽标，右置精简工具入口。",
          noteEn: "95px #000000 header bordered by a 1px #333335 hairline, anchoring the acid-lime SHURE logo.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.95 },
            mobile: { topPct: 0, heightPct: 1.05 }
          }
        },
        {
          index: "02",
          nameZh: "会议声学全幅首屏",
          nameEn: "Full-Bleed Audio Hero",
          layoutZh: "全幅暗调主屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "低照度录音棚与会议麦克风全幅场景，左置 64px 高对比白字大标与 #B2FF33 荧光绿直角按钮。",
          noteEn: "Moody studio microphone hero pairing 64px stark white headline with #B2FF33 acid-lime CTA.",
          bounds: {
            desktop: { topPct: 1.95, heightPct: 13.25 },
            mobile: { topPct: 1.05, heightPct: 13.45 }
          }
        },
        {
          index: "03",
          nameZh: "暗底品类缩略图矩阵",
          nameEn: "Dark Category Tile Matrix",
          layoutZh: "暗格品类矩阵",
          layoutEn: "Category Tile Grid",
          noteZh: "深黑底色整齐排布麦克风、无线系统、入耳监听等硬件实拍方卡，克制微边框突出设备轮廓。",
          noteEn: "Grid of hardware silhouettes on dark matte tiles covering microphones, wireless, and IEM systems.",
          bounds: {
            desktop: { topPct: 15.2, heightPct: 13.8 },
            mobile: { topPct: 14.5, heightPct: 19.5 }
          }
        },
        {
          index: "04",
          nameZh: "三列行业洞察卡片墙",
          nameEn: "3-Col Shure Insights Row",
          layoutZh: "三列资讯卡片",
          layoutEn: "3-Col Insights",
          noteZh: "横向三列深色案例卡展示演播室与巡演音频实战故事，顶配分类标签与荧光绿阅读按钮。",
          noteEn: "Three-column dark editorial cards spotlighting broadcast and live-tour case studies.",
          bounds: {
            desktop: { topPct: 29.0, heightPct: 20.0 },
            mobile: { topPct: 34.0, heightPct: 16.0 }
          }
        },
        {
          index: "05",
          nameZh: "品牌理念暗调双栏",
          nameEn: "Brand Story Split Banner",
          layoutZh: "图文双栏分屏",
          layoutEn: "50/50 Dark Split",
          noteZh: "左置现场演出光影大片，右置暗灰说明区块与高对比酸绿按钮，强化百年音频品牌信念。",
          noteEn: "Alternating split band pairing dramatic stage photography with concise brand manifesto copy.",
          bounds: {
            desktop: { topPct: 49.0, heightPct: 13.5 },
            mobile: { topPct: 50.0, heightPct: 15.0 }
          }
        },
        {
          index: "06",
          nameZh: "最新动态与支持双卡",
          nameEn: "News Grid & Support Duo",
          layoutZh: "三列加双入口",
          layoutEn: "News + Support",
          noteZh: "三列新品动态下方衔接两张深灰圆角服务入口卡，直达客服咨询与固件维修支持。",
          noteEn: "Latest product news row followed by dual high-contrast support and warranty entry panels.",
          bounds: {
            desktop: { topPct: 62.5, heightPct: 23.72 },
            mobile: { topPct: 65.0, heightPct: 23.47 }
          }
        },
        {
          index: "07",
          nameZh: "酸绿强调与多列页脚",
          nameEn: "Acid-Lime Newsletter Footer",
          layoutZh: "黑底多列页脚",
          layoutEn: "Dark Mega Footer",
          noteZh: "纯黑页脚左置荧光绿订阅呼吁块与 SHURE 标识，右侧四列整齐展开产品、支持与公司索引。",
          noteEn: "Obsidian footer featuring acid-lime newsletter CTA and four crisp sitemap columns.",
          bounds: {
            desktop: { topPct: 86.22, heightPct: 13.78 },
            mobile: { topPct: 88.47, heightPct: 11.53 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "shure-sec-01",
      index: "01",
      nameZh: "黑底酸绿品牌顶栏",
      nameEn: "Dark Acid-Lime Header",
      selector: "<header>",
      bbox: "1440 × 95px (y: 0px)",
      img: "/catalog/shure/sections/01-header.webp",
      noteZh: "95px 纯黑顶栏配 1px #333335 底线，左侧荧光绿 SHURE 标识瞬间定调。",
      noteEn: "95px #000000 header with 1px #333335 border anchoring the signature lime SHURE mark."
    },
    {
      id: "shure-sec-02",
      index: "02",
      nameZh: "全幅声学主视觉屏",
      nameEn: "Full-Bleed Audio Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 95px)",
      img: "/catalog/shure/sections/02-div.webp",
      noteZh: "暗调工作室实拍满宽铺展，粗体白字叠加左下方与高饱和荧光绿行动按钮。",
      noteEn: "Dark studio photography spanning full width with crisp white display headline and acid-lime CTA."
    },
    {
      id: "shure-sec-03",
      index: "03",
      nameZh: "暗黑多列站脚与订阅",
      nameEn: "Obsidian Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 672px (y: 4205px)",
      img: "/catalog/shure/sections/03-footer.webp",
      noteZh: "黑底页脚保持清晰栅格与高对比链接层级，左侧酸绿按钮引导订阅。",
      noteEn: "Structured #000000 footer balancing crisp sitemap columns with a signature lime newsletter trigger."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑暗房舞台底色",
      roleEn: "Obsidian Studio Black",
      cssVar: "--shure-canvas",
      hex: "#000000",
      share: "74.0%"
    },
    {
      roleZh: "签名荧光酸绿主色",
      roleEn: "Signature Acid Lime",
      cssVar: "--shure-accent",
      hex: "#B2FF33",
      share: "2.4%"
    },
    {
      roleZh: "深炭灰卡片容器底色",
      roleEn: "Matte Charcoal Surface",
      cssVar: "--shure-surface",
      hex: "#141416",
      share: "16.8%"
    },
    {
      roleZh: "发丝描边深灰分割线",
      roleEn: "Graphite Hairline Border",
      cssVar: "--shure-border",
      hex: "#333335",
      share: "2.1%"
    },
    {
      roleZh: "纯白高对比主标题字",
      roleEn: "Pure White Ink",
      cssVar: "--shure-ink",
      hex: "#FFFFFF",
      share: "3.2%"
    },
    {
      roleZh: "冷灰辅助说明文字",
      roleEn: "Cool Slate Muted",
      cssVar: "--shure-muted",
      hex: "#A1A1AA",
      share: "1.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "OstrichProperBold",
      freeAlternative: "Archivo",
      size: "64px",
      weight: "700",
      lineHeight: "64px (1.00)",
      tracking: "-0.01em",
      cssSnippet:
        'font-family: "Archivo", sans-serif; font-size: 64px; font-weight: 700; line-height: 1.0; letter-spacing: -0.01em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "dinBold",
      freeAlternative: "Space Grotesk",
      size: "32px",
      weight: "600",
      lineHeight: "38.2px (1.19)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Space Grotesk", sans-serif; font-size: 32px; font-weight: 600; line-height: 1.19; color: #FFFFFF;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "dinBold",
      freeAlternative: "Space Grotesk",
      size: "24px",
      weight: "600",
      lineHeight: "28.8px (1.20)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Space Grotesk", sans-serif; font-size: 24px; font-weight: 600; line-height: 1.2; color: #FFFFFF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "sans-serif",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "24px (1.60)",
      tracking: "0.02em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 15px; font-weight: 400; line-height: 1.6; letter-spacing: 0.02em; color: #A1A1AA;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "荧光酸绿微圆角主按钮",
      targetEn: "Acid-Lime Primary Button",
      radius: "3px",
      border: "none",
      shadow: "none",
      extra: "height: 48px · #000000 ink",
      cssSnippet:
        "height: 48px; padding: 0 20px; border-radius: 3px; background: #B2FF33; color: #000000; font-weight: 700;"
    },
    {
      targetZh: "暗底硬朗品类方卡",
      targetEn: "Matte Dark Hardware Tile",
      radius: "4px",
      border: "1px solid #333335",
      shadow: "none",
      extra: "background: #141416",
      cssSnippet:
        "border-radius: 4px; background: #141416; border: 1px solid #333335; box-shadow: none;"
    },
    {
      targetZh: "顶栏细线分割底边",
      targetEn: "Header Hairline Rule",
      radius: "0px",
      border: "1px solid #333335",
      shadow: "none",
      extra: "height: 95px",
      cssSnippet: "height: 95px; background: #000000; border-bottom: 1px solid #333335;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "荧光绿主行动按钮",
      targetEn: "Acid-Lime CTA Button",
      restBg: "#B2FF33",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#C9FF66",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "all 300ms ease",
      cssSnippet:
        ".shure-btn { background: #B2FF33; color: #000000; border-radius: 3px; transition: all 300ms ease; }\n.shure-btn:hover { background: #C9FF66; }"
    },
    {
      targetZh: "暗底硬件分类与洞察卡片",
      targetEn: "Dark Hardware & Insight Card",
      restBg: "#141416",
      restBorder: "#333335",
      restColor: "#FFFFFF",
      hoverBg: "#1E1E22",
      hoverBorder: "#B2FF33",
      hoverColor: "#FFFFFF",
      transition: "border-color 220ms ease, background-color 220ms ease",
      cssSnippet:
        ".shure-card { background: #141416; border: 1px solid #333335; transition: border-color 220ms ease; }\n.shure-card:hover { background: #1E1E22; border-color: #B2FF33; }"
    }
  ]
};
