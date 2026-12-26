import type { CatalogScrapedData } from "@/core/design-md";

export const ankiWebScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "986px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://apps.ankiweb.net/",
      desktopImg: "/catalog/anki-web/pages/home-desktop.webp",
      mobileImg: "/catalog/anki-web/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "简洁顶部导航栏",
          nameEn: "Global Top Header",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "桌面高 80px（移动 60px），左侧 Anki 蓝星字标，右侧导航链接与蓝色下载按钮。",
          noteEn: "80px desktop / 60px mobile bar uniting the star logo, clean links, and download CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.85 },
            mobile: { topPct: 0, heightPct: 1.07 }
          }
        },
        {
          index: "02",
          nameZh: "纯白极简首屏",
          nameEn: "Minimal Text Hero",
          layoutZh: "居中文案首屏",
          layoutEn: "Text Hero",
          noteZh: "48px 粗体标题与精炼副标直击核心价值，辅以胶囊徽标与下载直达。",
          noteEn: "48px Hanken Grotesk headline with concise value copy and direct download trigger.",
          bounds: {
            desktop: { topPct: 1.85, heightPct: 8.04 },
            mobile: { topPct: 1.07, heightPct: 6.75 }
          }
        },
        {
          index: "03",
          nameZh: "六大核心优势区",
          nameEn: "Advantages Grid",
          layoutZh: "三栏特性网",
          layoutEn: "3-Col Features",
          noteZh: "无边框图标清单整齐呈现同步、灵活、多媒体、轻量与开源扩展特性。",
          noteEn: "Open hairline-free icon grid detailing sync, flexibility, media support, and scale.",
          bounds: {
            desktop: { topPct: 9.89, heightPct: 12.05 },
            mobile: { topPct: 7.82, heightPct: 14.2 }
          }
        },
        {
          index: "04",
          nameZh: "学者用户口碑轮播",
          nameEn: "Testimonials Band",
          layoutZh: "居中引用带",
          layoutEn: "Quote Carousel",
          noteZh: "留白充裕的权威学者评语与左右翻页控件增强科学记忆信任背书。",
          noteEn: "Generously spaced endorsement quote from Michael A. Nielsen with arrow controls.",
          bounds: {
            desktop: { topPct: 21.94, heightPct: 15.49 },
            mobile: { topPct: 22.02, heightPct: 12.13 }
          }
        },
        {
          index: "05",
          nameZh: "牌组与复习概念图",
          nameEn: "Basic Concepts",
          layoutZh: "图文图解带",
          layoutEn: "UI Diagrams",
          noteZh: "左右交错的 Decks 与 Reviews 极简界面示意图直观解释核心学习机制。",
          noteEn: "Crisp hairline-framed diagrams explaining decks and spaced-repetition reviews.",
          bounds: {
            desktop: { topPct: 37.43, heightPct: 17.31 },
            mobile: { topPct: 34.15, heightPct: 20.92 }
          }
        },
        {
          index: "06",
          nameZh: "开源社区贡献入口",
          nameEn: "Contributing Band",
          layoutZh: "三栏链接带",
          layoutEn: "OSS Links",
          noteZh: "简明列出源码仓库、共享牌组与多语言翻译三大社区参与渠道。",
          noteEn: "Three concise columns linking to Open Source, Share Decks, and Translate Anki.",
          bounds: {
            desktop: { topPct: 54.74, heightPct: 11.12 },
            mobile: { topPct: 55.07, heightPct: 15.18 }
          }
        },
        {
          index: "07",
          nameZh: "全平台下载矩阵",
          nameEn: "Downloads Matrix",
          layoutZh: "平台下载表",
          layoutEn: "OS Downloads",
          noteZh: "蓝色主下载键领衔，下方分列 Windows、macOS、Linux 与移动端安装包。",
          noteEn: "Primary OS button flowing into structured Windows, macOS, Linux, and mobile links.",
          bounds: {
            desktop: { topPct: 65.86, heightPct: 31.73 },
            mobile: { topPct: 70.25, heightPct: 27.47 }
          }
        },
        {
          index: "08",
          nameZh: "极简商标版权页脚",
          nameEn: "Minimal Footer",
          layoutZh: "单行版权尾",
          layoutEn: "Legal Footer",
          noteZh: "单行细灰文字交代 Anki 商标说明与开源归属。",
          noteEn: "Ultra-clean single-band legal and trademark footer concluding the page.",
          bounds: {
            desktop: { topPct: 97.59, heightPct: 2.41 },
            mobile: { topPct: 97.72, heightPct: 2.28 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "anki-web-sec-01",
      index: "01",
      nameZh: "极简蓝星导航栏",
      nameEn: "Minimal Top Header",
      selector: "<header>",
      bbox: "1440 × 80px (y: 0px)",
      img: "/catalog/anki-web/sections/01-header.webp",
      noteZh: "80px 纯白通透顶栏，左侧经典蓝星徽标，右侧单行链接与蓝色下载按钮。",
      noteEn: "Airy 80px bar uniting the iconic Anki star mark, clean links, and primary CTA."
    },
    {
      id: "anki-web-sec-02",
      index: "02",
      nameZh: "纯白排版首屏区",
      nameEn: "Hero Statement Band",
      selector: "<div>",
      bbox: "1440 × 347px (y: 80px)",
      img: "/catalog/anki-web/sections/02-div.webp",
      noteZh: "纯文字居中排版依靠 Hanken Grotesk 字阶与大面积留白建立克制美感。",
      noteEn: "Typography-driven hero pairing bold Hanken Grotesk contrast with serene whitespace."
    },
    {
      id: "anki-web-sec-03",
      index: "03",
      nameZh: "核心优势三栏网格",
      nameEn: "Advantages Feature Grid",
      selector: "<section>",
      bbox: "1440 × 520px (y: 427px)",
      img: "/catalog/anki-web/sections/03-section.webp",
      noteZh: "六项优势摒弃繁杂卡片边框，凭借统一蓝灰线形图标与整齐间距清爽呈现。",
      noteEn: "Borderless 3-column feature list driven by clean iconography and rhythmic spacing."
    },
    {
      id: "anki-web-sec-04",
      index: "04",
      nameZh: "权威口碑引用区块",
      nameEn: "Testimonials Showcase",
      selector: "<section>",
      bbox: "1440 × 669px (y: 947px)",
      img: "/catalog/anki-web/sections/04-section.webp",
      noteZh: "宽裕留白衬托大段科学记忆评语，配合简洁左右箭头切换。",
      noteEn: "Generously padded endorsement quote featuring uncluttered pagination arrows."
    },
    {
      id: "anki-web-sec-05",
      index: "05",
      nameZh: "牌组与复习示意图",
      nameEn: "Concept UI Diagrams",
      selector: "<section>",
      bbox: "1440 × 747px (y: 1616px)",
      img: "/catalog/anki-web/sections/05-section.webp",
      noteZh: "细黑半透明描边线框图清晰展示 Decks 与 Reviews 的实际界面结构。",
      noteEn: "Hairline-bordered SVG interface diagrams demystifying Anki decks and reviews."
    },
    {
      id: "anki-web-sec-06",
      index: "06",
      nameZh: "社区贡献引导栏",
      nameEn: "Contributing Links Band",
      selector: "<section>",
      bbox: "1440 × 480px (y: 2363px)",
      img: "/catalog/anki-web/sections/06-section.webp",
      noteZh: "三栏简洁链接引导学生与开发者参与源码、牌组分享及翻译协作。",
      noteEn: "Crisp 3-column directory guiding contributions across code, shared decks, and i18n."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白极简画布",
      roleEn: "Pure White Canvas",
      cssVar: "--bg-white",
      hex: "#FFFFFF",
      share: "100%"
    },
    {
      roleZh: "深墨主文字",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--text-primary",
      hex: "#302F37",
      share: "text"
    },
    {
      roleZh: "次级暖灰文",
      roleEn: "Muted Neutral Ink",
      cssVar: "--text-muted",
      hex: "#555353",
      share: "text"
    },
    {
      roleZh: "Anki 天蓝链接",
      roleEn: "Anki Sky Blue",
      cssVar: "--brand-blue",
      hex: "#4291D7",
      share: "text"
    },
    {
      roleZh: "纯黑主标题",
      roleEn: "Hero Black Ink",
      cssVar: "--text-hero",
      hex: "#000000",
      share: "text"
    },
    {
      roleZh: "细灰框描边",
      roleEn: "Hairline Border",
      cssVar: "--border-hairline",
      hex: "#E1E5EA",
      share: "border"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Hanken Grotesk Variable",
      freeAlternative: "DM Sans",
      size: "48px",
      weight: "700",
      lineHeight: "56px",
      tracking: "0em",
      cssSnippet: "font: 700 48px/56px 'DM Sans', sans-serif;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Hanken Grotesk Variable",
      freeAlternative: "DM Sans",
      size: "40px",
      weight: "600",
      lineHeight: "54px",
      tracking: "-1px",
      cssSnippet: "font: 600 40px/54px 'DM Sans', sans-serif; letter-spacing: -1px;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Hanken Grotesk Variable",
      freeAlternative: "DM Sans",
      size: "20px",
      weight: "500",
      lineHeight: "28px",
      tracking: "0em",
      cssSnippet: "font: 500 20px/28px 'DM Sans', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Hanken Grotesk Variable",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "27.5px",
      tracking: "0em",
      cssSnippet: "font: 400 20px/27.5px 'Inter', sans-serif;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "蓝色下载主按钮",
      targetEn: "Primary Download CTA",
      radius: "8px",
      border: "0px none",
      shadow: "none",
      extra: "height: 40px; padding: 0 20px",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 8px; background: #1F6EB5; color: #FFFFFF;"
    },
    {
      targetZh: "概念示意图框",
      targetEn: "Diagram Frame",
      radius: "4px",
      border: "2px solid rgba(0,0,0,0.13)",
      shadow: "none",
      extra: "aspect-ratio: 5 / 3",
      cssSnippet: "border: 2px solid rgba(0,0,0,0.13); border-radius: 4px;"
    },
    {
      targetZh: "顶部标签胶囊",
      targetEn: "Eyebrow Pill",
      radius: "96px",
      border: "0px none",
      shadow: "none",
      extra: "height: 32px; padding: 0 12px",
      cssSnippet: "height: 32px; padding: 0 12px; border-radius: 96px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "蓝色下载主按钮",
      targetEn: "Download CTA Button",
      restBg: "#1F6EB5",
      restBorder: "0px none",
      restColor: "#FFFFFF",
      hoverBg: "#185994",
      hoverBorder: "0px none",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.15s ease",
      cssSnippet: ".btn-download:hover { background: #185994; }"
    },
    {
      targetZh: "蓝色平台链接",
      targetEn: "Mirror Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#1F6EB5",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#154D80",
      transition: "color 0.15s ease",
      cssSnippet: "a.mirror:hover { color: #154D80; text-decoration: underline; }"
    }
  ]
};
