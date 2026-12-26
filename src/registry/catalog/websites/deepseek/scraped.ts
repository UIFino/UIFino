import type { CatalogScrapedData } from "@/core/design-md";

export const deepseekScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1080px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.deepseek.com/",
      desktopImg: "/catalog/deepseek/pages/home-desktop.webp",
      mobileImg: "/catalog/deepseek/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简雾白顶部导航栏",
          nameEn: "Minimal Mist Top Navbar",
          layoutZh: "单行两端式",
          layoutEn: "Split Header",
          noteZh: "实测约 64px 高，左侧蓝色鲸鱼标志与字标，右侧轻量产品与语言切换链接。",
          noteEn: "Airy ~64px top bar displaying the blue whale emblem and minimal product/language controls.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.25 },
            mobile: { topPct: 0, heightPct: 2.77 }
          }
        },
        {
          index: "02",
          nameZh: "探索未知居中对话首屏",
          nameEn: "Into the Unknown Prompt Hero",
          layoutZh: "居中搜索框",
          layoutEn: "Prompt Hero",
          noteZh: "50px 深海墨蓝常规体标题居中悬浮于柔和蓝晕雾白底之上，核心圆角输入框下方附快捷入口胶囊。",
          noteEn: "Centered 50px navy regular-weight headline over a soft blue glow and rounded prompt card with quick-launch chips.",
          bounds: {
            desktop: { topPct: 4.25, heightPct: 55.51 },
            mobile: { topPct: 2.77, heightPct: 38.91 }
          }
        },
        {
          index: "03",
          nameZh: "清爽多栏开源模型页脚",
          nameEn: "Clean Open-Model Footer",
          layoutZh: "四列目录格",
          layoutEn: "4-Col Footer",
          noteZh: "纯净白底规整罗列 DeepSeek-V4/R1/V3 等模型矩阵、API 文档、法务条款及社交媒体图标。",
          noteEn: "Crisp multi-column footer indexing Products, Research model versions, Legal & Security, and Join Us links.",
          bounds: {
            desktop: { topPct: 59.76, heightPct: 40.24 },
            mobile: { topPct: 41.68, heightPct: 58.32 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "deepseek-sec-01",
      index: "01",
      nameZh: "探索未知居中对话首屏",
      nameEn: "Into the Unknown Prompt Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/deepseek/sections/01-section.webp",
      noteZh: "整屏雾白配淡蓝径向光晕，中央仅留标题、大圆角对话卡片与三个快捷胶囊。",
      noteEn: "Full-bleed mist-white hero with soft cerulean wash, calm headline, rounded prompt box, and three quick chips."
    },
    {
      id: "deepseek-sec-02",
      index: "02",
      nameZh: "清爽四栏站点页脚",
      nameEn: "Four-Column Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 606px (y: 900px)",
      img: "/catalog/deepseek/sections/02-footer.webp",
      noteZh: "纯白底配极淡分隔线，清晰分类开源模型代际、API 平台与开发者入口。",
      noteEn: "Pure white footer with subtle hairline structure organizing products, models, and docs."
    }
  ],
  measuredColors: [
    {
      roleZh: "雾白极净主画布",
      roleEn: "Mist White Canvas",
      cssVar: "--ds-canvas",
      hex: "#F9F8F8",
      share: "96.9%"
    },
    {
      roleZh: "纯白输入框表层",
      roleEn: "Pure White Input Surface",
      cssVar: "--ds-surface",
      hex: "#FFFFFF",
      share: "3%"
    },
    {
      roleZh: "深海鲸蓝品牌色",
      roleEn: "Signature Whale Blue",
      cssVar: "--ds-accent",
      hex: "#4176E6",
      share: "0.5%"
    },
    {
      roleZh: "深海墨蓝主标题",
      roleEn: "Deep Ocean Title Ink",
      cssVar: "--ds-title",
      hex: "#152443",
      share: "0.4%"
    },
    {
      roleZh: "石墨深灰正文字",
      roleEn: "Graphite Body Ink",
      cssVar: "--ds-ink",
      hex: "#1E232C",
      share: "0.8%"
    },
    {
      roleZh: "微灰细框边框色",
      roleEn: "Whisper Hairline Border",
      cssVar: "--ds-border",
      hex: "#DCE1EB",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Montserrat",
      freeAlternative: "Plus Jakarta Sans",
      size: "50px",
      weight: "400",
      lineHeight: "77.5px (1.55)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 50px; font-weight: 400; line-height: 1.55; color: #152443;"
    },
    {
      level: "Body Copy",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "14px",
      weight: "500",
      lineHeight: "21px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 14px; font-weight: 500; line-height: 1.5; color: #1E232C;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 400; line-height: 1.5; color: #525B6E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "鲸蓝描边胶囊按钮（Search）",
      targetEn: "Whale-Blue Pill Toggle",
      radius: "18px",
      border: "1px solid rgba(65,118,230,0.30)",
      shadow: "none",
      extra: "height: 34px · padding: 0 12px",
      cssSnippet:
        "height: 34px; padding: 0 12px; border-radius: 18px; border: 1px solid rgba(65,118,230,0.3); color: #2B5FD9; background: rgba(65,118,230,0.08);"
    },
    {
      targetZh: "中央悬浮对话输入框",
      targetEn: "Floating Prompt Input Box",
      radius: "24px",
      border: "1px solid rgba(0,0,0,0.08)",
      shadow: "0 8px 32px rgba(18,28,49,0.05)",
      extra: "background: #FFFFFF · max-width: 720px",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid rgba(0,0,0,0.08); border-radius: 24px; box-shadow: 0 8px 32px rgba(18,28,49,0.05);"
    },
    {
      targetZh: "快捷入口微灰胶囊",
      targetEn: "Quick-Launch Action Chip",
      radius: "9999px",
      border: "1px solid rgba(0,0,0,0.06)",
      shadow: "none",
      extra: "background: #FFFFFF · padding: 8px 16px",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid rgba(0,0,0,0.06); border-radius: 9999px; padding: 8px 16px; color: #1E232C;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "鲸蓝快捷操作胶囊（Search）",
      targetEn: "Whale-Blue Action Pill",
      restBg: "rgba(65,118,230,0.08)",
      restBorder: "rgba(65,118,230,0.30)",
      restColor: "#2B5FD9",
      hoverBg: "#2B5FD9",
      hoverBorder: "#2B5FD9",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet:
        ".ds-pill { background: rgba(65,118,230,0.08); border: 1px solid rgba(65,118,230,0.3); color: #2B5FD9; border-radius: 18px; transition: all 200ms ease; }\n.ds-pill:hover { background: #2B5FD9; border-color: #2B5FD9; color: #FFFFFF; }"
    },
    {
      targetZh: "极简导航文字按钮",
      targetEn: "Minimal Nav Ghost Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#1E232C",
      hoverBg: "#F1F3F7",
      hoverBorder: "transparent",
      hoverColor: "#121C31",
      transition: "180ms ease",
      cssSnippet:
        ".ds-nav-link { color: #1E232C; border-radius: 10px; transition: background-color 180ms ease; }\n.ds-nav-link:hover { background: #F1F3F7; color: #121C31; }"
    }
  ]
};
