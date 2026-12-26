import type { CatalogScrapedData } from "@/core/design-md";

export const tellaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1340px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.tella.com/",
      desktopImg: "/catalog/tella/pages/home-desktop.jpg",
      mobileImg: "/catalog/tella/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "超紧凑顶部导航栏",
          nameEn: "Compact Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "仅 57px 高的极简透明顶栏，承载 Tella 标识、功能入口与 #5E51F8 胶囊注册按钮。",
          noteEn: "Crisp 57px header uniting the Tella mark, navigation links, and #5E51F8 pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.53 },
            mobile: { topPct: 0, heightPct: 0.59 }
          }
        },
        {
          index: "02",
          nameZh: "全能录屏首屏与演示窗",
          nameEn: "Video Creation Hero",
          layoutZh: "大图居中",
          layoutEn: "Hero Stage",
          noteZh: "极简无衬线主标题与鲜明实拍录屏画布构成清爽创作工作室氛围。",
          noteEn: "Crisp editorial headline sitting directly above a vivid live recording studio window.",
          bounds: {
            desktop: { topPct: 0.53, heightPct: 11.7 },
            mobile: { topPct: 0.59, heightPct: 7.8 }
          }
        },
        {
          index: "03",
          nameZh: "高制作水准价值宣言",
          nameEn: "Production Value Banner",
          layoutZh: "居中大字",
          layoutEn: "Value Banner",
          noteZh: "52px 大字传达轻松录制并产出专业视频的核心主张。",
          noteEn: "52px statement emphasizing studio-grade results with minimal editing effort.",
          bounds: {
            desktop: { topPct: 12.23, heightPct: 6.54 },
            mobile: { topPct: 8.39, heightPct: 2.12 }
          }
        },
        {
          index: "04",
          nameZh: "AI 视频代理与多轨录制",
          nameEn: "Video Agent & Recording",
          layoutZh: "分段演示",
          layoutEn: "Feature Tour",
          noteZh: "依次展示智能剪辑助手、多机位录屏与时间轴精控能力。",
          noteEn: "Alternates AI editing agent previews, multi-track recording, and precision timeline controls.",
          bounds: {
            desktop: { topPct: 18.77, heightPct: 25.46 },
            mobile: { topPct: 10.51, heightPct: 22.59 }
          }
        },
        {
          index: "05",
          nameZh: "一键发布与多端分享",
          nameEn: "Publish & Instant Share",
          layoutZh: "卡片矩阵",
          layoutEn: "Share + Cards",
          noteZh: "呈现 4K 导出、嵌入播放页、客户案例与完整多列站点地图页脚。",
          noteEn: "Covers 4K exports, instant share links, testimonials, and the full sitemap footer.",
          bounds: {
            desktop: { topPct: 44.23, heightPct: 55.77 },
            mobile: { topPct: 33.1, heightPct: 66.9 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.tella.com/pricing",
      desktopImg: "/catalog/tella/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/tella/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "超紧凑顶部导航栏",
          nameEn: "Compact Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与主站一致的 57px 顶栏导航。",
          noteEn: "Consistent 57px global top navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.62 },
            mobile: { topPct: 0, heightPct: 0.53 }
          }
        },
        {
          index: "02",
          nameZh: "三档套餐卡片",
          nameEn: "Pro, Premium & Enterprise",
          layoutZh: "三列定价卡",
          layoutEn: "Tier Cards",
          noteZh: "清晰对比 Pro、Premium 与 Enterprise 档位与 AI 剪辑权益。",
          noteEn: "Structured comparison of Pro, Premium, and Enterprise plans with iris highlights.",
          bounds: {
            desktop: { topPct: 0.62, heightPct: 10.33 },
            mobile: { topPct: 0.53, heightPct: 18.9 }
          }
        },
        {
          index: "03",
          nameZh: "全功能对照表与问答",
          nameEn: "Compare Matrix & FAQs",
          layoutZh: "细线对照表",
          layoutEn: "Matrix + FAQ",
          noteZh: "逐项展开录制、编辑、团队协作与安全项对照，附折叠问答。",
          noteEn: "Detailed hairline comparison matrix and accordion FAQs.",
          bounds: {
            desktop: { topPct: 10.95, heightPct: 81.63 },
            mobile: { topPct: 19.43, heightPct: 68.03 }
          }
        },
        {
          index: "04",
          nameZh: "多列站点地图页脚",
          nameEn: "Global Sitemap Footer",
          layoutZh: "多列页脚",
          layoutEn: "4-Col Footer",
          noteZh: "规整收尾的功能、资源、公司与法律链接栏。",
          noteEn: "Structured multi-column footer uniting product links and company details.",
          bounds: {
            desktop: { topPct: 92.58, heightPct: 7.42 },
            mobile: { topPct: 87.46, heightPct: 12.54 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/features",
      url: "https://www.tella.com/features",
      desktopImg: "/catalog/tella/pages/features-desktop.jpg",
      mobileImg: "/catalog/tella/pages/features-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "超紧凑顶部导航栏",
          nameEn: "Compact Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "统一的 57px 顶栏导航。",
          noteEn: "Consistent 57px global top navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.64 },
            mobile: { topPct: 0, heightPct: 0.49 }
          }
        },
        {
          index: "02",
          nameZh: "Core / Apps / Record / Edit 索引",
          nameEn: "Categorized Feature Catalog",
          layoutZh: "分组清单",
          layoutEn: "Catalog List",
          noteZh: "按核心、客户端、录制、剪辑与分享五大类细粒度索引全部能力。",
          noteEn: "Comprehensive hairline directory spanning Core, Apps, Record, Edit, and Share.",
          bounds: {
            desktop: { topPct: 0.64, heightPct: 91.66 },
            mobile: { topPct: 0.49, heightPct: 88.0 }
          }
        },
        {
          index: "03",
          nameZh: "多列站点地图页脚",
          nameEn: "Global Sitemap Footer",
          layoutZh: "多列页脚",
          layoutEn: "4-Col Footer",
          noteZh: "与定价页一致的完整底部导航栏。",
          noteEn: "Consistent multi-column sitemap footer matching the pricing page.",
          bounds: {
            desktop: { topPct: 92.3, heightPct: 7.7 },
            mobile: { topPct: 88.49, heightPct: 11.51 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "tella-sec-01",
      index: "01",
      nameZh: "极简顶部导航栏",
      nameEn: "Compact 57px Navbar",
      selector: "<header>",
      bbox: "1440 × 57px (y: 0px)",
      img: "/catalog/tella/sections/01-header.webp",
      noteZh: "轻盈纤细的 57px 导航栏以鸢尾紫胶囊注册按钮收束右侧。",
      noteEn: "Slim 57px top bar keeping links uncluttered beside the iris pill Sign up button."
    },
    {
      id: "tella-sec-02",
      index: "02",
      nameZh: "视频创作主舞台",
      nameEn: "Studio Hero Video Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 57px)",
      img: "/catalog/tella/sections/02-div.webp",
      noteZh: "实拍录屏画中画窗口赋予产品极强的即视创作感。",
      noteEn: "Vivid real-world screen-plus-camera preview anchoring Tella's creative studio tone."
    },
    {
      id: "tella-sec-03",
      index: "03",
      nameZh: "高水准轻量制作宣言",
      nameEn: "Production Value Statement",
      selector: "<section>",
      bbox: "1440 × 700px (y: 1309px)",
      img: "/catalog/tella/sections/03-section.webp",
      noteZh: "充裕留白凸显 52px 舒朗主标题与精准产品定位。",
      noteEn: "Generous white breathing room framing the 52px value statement."
    },
    {
      id: "tella-sec-04",
      index: "04",
      nameZh: "AI 视频剪辑代理",
      nameEn: "AI Video Agent Preview",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2009px)",
      img: "/catalog/tella/sections/04-section.webp",
      noteZh: "展示对话式去除口癖、智能运镜与字幕自动化。",
      noteEn: "Demonstrates automated filler-word removal, dynamic zooms, and smart captions."
    },
    {
      id: "tella-sec-05",
      index: "05",
      nameZh: "灵活多轨录制面板",
      nameEn: "Flexible Recording UI",
      selector: "<section>",
      bbox: "1440 × 784px (y: 3025px)",
      img: "/catalog/tella/sections/05-section.webp",
      noteZh: "淡雾紫底面清晰展示分屏布局与即时换背景特性。",
      noteEn: "Soft #F9F9FF panel spotlighting layout switches and custom backdrops."
    },
    {
      id: "tella-sec-06",
      index: "06",
      nameZh: "时间轴精细编辑",
      nameEn: "Precision Timeline Editor",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3809px)",
      img: "/catalog/tella/sections/06-section.webp",
      noteZh: "清爽桌面级时间轴界面平衡了专业控制与轻量易用。",
      noteEn: "Clean browser-native timeline editor balancing pro control with approachable UX."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯白画布底",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "56.7%"
    },
    {
      roleZh: "柔暖纸感辅助底",
      roleEn: "Soft Warm Surface",
      cssVar: "--brand-surface",
      hex: "#FAFAF9",
      share: "5.9%"
    },
    {
      roleZh: "深炭黑视频衬底",
      roleEn: "Warm Obsidian Stage",
      cssVar: "--brand-ink",
      hex: "#1C1917",
      share: "9.2%"
    },
    {
      roleZh: "电光鸢尾主按钮色",
      roleEn: "Tella Iris Accent",
      cssVar: "--brand-accent",
      hex: "#5E51F8",
      share: "cta"
    },
    {
      roleZh: "淡靛紫面板衬底",
      roleEn: "Pale Indigo Wash",
      cssVar: "--brand-elevated",
      hex: "#E0E7FF",
      share: "0.5%"
    },
    {
      roleZh: "清爽冷灰细线边框",
      roleEn: "Cool Slate Hairline",
      cssVar: "--brand-border",
      hex: "#E4E6EE",
      share: "17 hits"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "oracle",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "400",
      lineHeight: "38.4px (1.20)",
      tracking: "-0.64px (-0.02em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 400; line-height: 1.2; letter-spacing: -0.02em; color: #0C0A09;"
    },
    {
      level: "H2 Section",
      detectedFamily: "oracle",
      freeAlternative: "Plus Jakarta Sans",
      size: "52px",
      weight: "400",
      lineHeight: "62.4px (1.20)",
      tracking: "-1.04px (-0.02em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 52px; font-weight: 400; line-height: 1.2; letter-spacing: -0.02em; color: #111111;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "600",
      lineHeight: "28px (1.56)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 600; line-height: 28px; color: #1C1917;"
    },
    {
      level: "Meta & Shortcut",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; line-height: 1.5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "超紧凑顶部导航栏",
      targetEn: "Compact Top Navbar",
      radius: "0px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 57px",
      cssSnippet: "height: 57px; background: #FFFFFF; display: flex; align-items: center;"
    },
    {
      targetZh: "鸢尾紫胶囊主按钮",
      targetEn: "Iris Primary Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · padding: 0 24px",
      cssSnippet:
        "height: 36px; padding: 0 24px; border-radius: 9999px; background: #4E41E0; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "视频编辑演示框",
      targetEn: "Video Editor Frame",
      radius: "16px",
      border: "1px solid #E4E6EE",
      shadow: "0 12px 32px rgba(12, 10, 9, 0.08)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E4E6EE; border-radius: 16px; box-shadow: 0 12px 32px rgba(12, 10, 9, 0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "鸢尾紫胶囊主按钮",
      targetEn: "Primary Iris Pill",
      restBg: "#4E41E0",
      restBorder: "#4E41E0",
      restColor: "#FFFFFF",
      hoverBg: "#3E32C4",
      hoverBorder: "#3E32C4",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0, 0, 0.2, 1)",
      cssSnippet:
        ".tella-btn { background: #4E41E0; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.tella-btn:hover { background: #3E32C4; }"
    },
    {
      targetZh: "特性索引卡片",
      targetEn: "Feature Item Hover",
      restBg: "#FFFFFF",
      restBorder: "#E4E6EE",
      restColor: "#1C1917",
      hoverBg: "#F9F9FF",
      hoverBorder: "#5E51F8",
      hoverColor: "#0C0A09",
      transition: "160ms ease-out",
      cssSnippet:
        ".tella-card { background: #FFFFFF; border: 1px solid #E4E6EE; border-radius: 16px; transition: border-color 160ms ease-out, background-color 160ms ease-out; }\n.tella-card:hover { background: #F9F9FF; border-color: #5E51F8; }"
    }
  ]
};
