import type { CatalogScrapedData } from "@/core/design-md";

export const daggerScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
  containerMaxWidth: "1120px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://dagger.io/",
      desktopImg: "/catalog/dagger/pages/home-desktop.jpg",
      mobileImg: "/catalog/dagger/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深靛通告条与右对齐方括号等宽页眉",
          nameEn: "Indigo Announcement & Right-Stacked Monospace Masthead",
          layoutZh: "全宽通告 + 左标右 6 行方括号菜单",
          layoutEn: "Banner + Logo + Right Bracketed Menu",
          noteZh: "实测高 185px，顶栏深靛 #131226 通告条下采用极具个性的右对齐方括号等宽竖排导航（[ LOG IN / SIGN UP ]、[ PRICING ]、[ DOCS ] 等）。",
          noteEn: "Measured 185px masthead pairing a #131226 indigo notice strip with an unmistakable right-aligned stack of bracketed monospace links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.51 },
            mobile: { topPct: 0, heightPct: 2.75 }
          }
        },
        {
          index: "02",
          nameZh: "工程宣言双栏正文与侧边青线引语",
          nameEn: "Editorial Manifesto, Prompt Card & Teal Marginalia Quotes",
          layoutZh: "左窄栏宣言 + 右侧青线证言边栏",
          layoutEn: "Left Manifesto + Right Marginalia Rail",
          noteZh: "#F8F4EF 羊皮纸底板上左侧以 44px General Sans 宣讲第三代 CI 并内嵌白底 [COPY PROMPT] 与 Source Code Pro 终端流，右侧以青绿竖线引语做学术注脚式背书。",
          noteEn: "Warm #F8F4EF parchment canvas combining a 44px General Sans manifesto, white #FFFFFF prompt/CLI blocks (#EF7B1A action), and teal-ruled right-margin customer quotes.",
          bounds: {
            desktop: { topPct: 3.51, heightPct: 94.69 },
            mobile: { topPct: 2.75, heightPct: 94.86 }
          }
        },
        {
          index: "03",
          nameZh: "极简技术文档单行页脚",
          nameEn: "Minimal Technical Footer Strip",
          layoutZh: "单行版权与社区入口",
          layoutEn: "Single-Row Footer",
          noteZh: "95px 精炼底栏收束长文宣言，零多余营销干扰。",
          noteEn: "95px restrained footer strip closing the long-form engineering manifesto.",
          bounds: {
            desktop: { topPct: 98.2, heightPct: 1.8 },
            mobile: { topPct: 97.61, heightPct: 2.39 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://dagger.io/pricing",
      desktopImg: "/catalog/dagger/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/dagger/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深靛通告条与右对齐方括号等宽页眉",
          nameEn: "Indigo Notice & Bracketed Masthead",
          layoutZh: "通告条 + 竖排方括号导航",
          layoutEn: "Notice + Bracketed Menu",
          noteZh: "与首页完全统一的 185px 页眉结构。",
          noteEn: "Consistent 185px masthead with bracketed monospace menu.",
          bounds: {
            desktop: { topPct: 0, heightPct: 9.19 },
            mobile: { topPct: 0, heightPct: 5.02 }
          }
        },
        {
          index: "02",
          nameZh: "Dagger Cloud 简洁套餐卡片与计费细则",
          nameEn: "Dagger Cloud Plan Cards & Usage Rules",
          layoutZh: "羊皮纸底 + 纯白细框套餐卡",
          layoutEn: "Parchment Ground + White Plan Cards",
          noteZh: "清晰罗列开源引擎永久免费与 Dagger Cloud 缓存加速、追踪观测的透明阶梯档位。",
          noteEn: "Clean white bordered cards detailing free open-source engine usage alongside Dagger Cloud caching and trace tiers.",
          bounds: {
            desktop: { topPct: 9.19, heightPct: 86.14 },
            mobile: { topPct: 5.02, heightPct: 90.61 }
          }
        },
        {
          index: "03",
          nameZh: "极简技术文档单行页脚",
          nameEn: "Minimal Technical Footer Strip",
          layoutZh: "单行版权与社区入口",
          layoutEn: "Single-Row Footer",
          noteZh: "收束定价页。",
          noteEn: "Compact closing footer strip.",
          bounds: {
            desktop: { topPct: 95.33, heightPct: 4.67 },
            mobile: { topPct: 95.63, heightPct: 4.37 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://dagger.io/changelog",
      desktopImg: "/catalog/dagger/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/dagger/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深靛通告条与右对齐方括号等宽页眉",
          nameEn: "Indigo Notice & Bracketed Masthead",
          layoutZh: "通告条 + 竖排方括号导航",
          layoutEn: "Notice + Bracketed Menu",
          noteZh: "保持 185px 跨页一致页眉。",
          noteEn: "Consistent 185px masthead across subpages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.17 },
            mobile: { topPct: 0, heightPct: 1.06 }
          }
        },
        {
          index: "02",
          nameZh: "版本迭代流与引擎变更记录",
          nameEn: "Engine Release Notes Stream",
          layoutZh: "单栏时间轴正文",
          layoutEn: "Single-Column Release Feed",
          noteZh: "以学术笔记般的清晰留白与等宽代码片段记录每次引擎、SDK 与缓存层升级。",
          noteEn: "Chronological release stream documenting engine, SDK, and caching updates with crisp monospace snippets.",
          bounds: {
            desktop: { topPct: 1.17, heightPct: 98.24 },
            mobile: { topPct: 1.06, heightPct: 98.02 }
          }
        },
        {
          index: "03",
          nameZh: "极简技术文档单行页脚",
          nameEn: "Minimal Technical Footer Strip",
          layoutZh: "单行版权与社区入口",
          layoutEn: "Single-Row Footer",
          noteZh: "收束更新日志。",
          noteEn: "Minimal footer strip.",
          bounds: {
            desktop: { topPct: 99.41, heightPct: 0.59 },
            mobile: { topPct: 99.08, heightPct: 0.92 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "dagger-sec-01",
      index: "01",
      nameZh: "深靛通告与右对齐方括号等宽页眉",
      nameEn: "Indigo Strip & Bracketed Monospace Masthead",
      selector: "<div>",
      bbox: "1440 × 185px (y: 0px)",
      img: "/catalog/dagger/sections/01-header.jpg",
      noteZh: "顶部 #131226 深靛通告条配标志性右上角竖排方括号等宽导航菜单（[ PRICING ] / [ DOCS ] / [ CHANGELOG ]）。",
      noteEn: "Top #131226 indigo notice strip paired with Dagger's signature right-aligned vertical bracketed monospace navigation."
    },
    {
      id: "dagger-sec-02",
      index: "02",
      nameZh: "第三代 CI 工程宣言与青线边注双栏",
      nameEn: "CI Manifesto, Prompt Box & Marginalia Quotes",
      selector: "<div>",
      bbox: "1440 × 840px (y: 185px)",
      img: "/catalog/dagger/sections/02-div.jpg",
      noteZh: "#F8F4EF 暖羊皮纸画布配 44px General Sans 简洁标题、纯白 [COPY PROMPT] 代码框（#EF7B1A 琥珀橙动作字）与右侧青绿竖线引语列。",
      noteEn: "Warm #F8F4EF parchment layout uniting 44px General Sans manifesto copy, white #FFFFFF prompt/CLI blocks with #EF7B1A orange action, and teal marginalia quotes."
    },
    {
      id: "dagger-sec-03",
      index: "03",
      nameZh: "极简单行技术页脚",
      nameEn: "Minimal Technical Footer",
      selector: "<footer>",
      bbox: "1440 × 95px (y: 5173px)",
      img: "/catalog/dagger/sections/03-footer.jpg",
      noteZh: "95px 克制底栏延续论文手稿式阅读体验。",
      noteEn: "95px restrained footer strip preserving the engineering manuscript tone."
    }
  ],
  measuredColors: [
    { roleZh: "暖羊皮纸主画布", roleEn: "Warm Parchment Canvas", cssVar: "--brand-canvas", hex: "#F8F4EF", share: "61.9%" },
    { roleZh: "纯白代码与提示框面", roleEn: "White Code Card Surface", cssVar: "--brand-surface", hex: "#FFFFFF", share: "34.1%" },
    { roleZh: "深靛墨主文字与顶条", roleEn: "Deep Indigo Ink", cssVar: "--brand-ink", hex: "#131226", share: "1.8%" },
    { roleZh: "淡紫灰细边框线", roleEn: "Subtle Lilac-Gray Border", cssVar: "--brand-border", hex: "#E7E6EF", share: "0.9%" },
    { roleZh: "琥珀橙交互指令色", roleEn: "Amber Command Accent", cssVar: "--brand-accent", hex: "#EF7B1A", share: "0.7%" },
    { roleZh: "青绿边注引语竖线", roleEn: "Teal Marginalia Rule", cssVar: "--brand-teal", hex: "#4DB3B3", share: "0.6%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "General Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "600",
      lineHeight: "49.28px (1.12)",
      tracking: "-0.88px (-0.02em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 44px; font-weight: 600; line-height: 1.12; letter-spacing: -0.02em; color: #131226;"
    },
    {
      level: "H2 Section",
      detectedFamily: "General Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "600",
      lineHeight: "30px (1.25)",
      tracking: "-0.24px (-0.01em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 24px; font-weight: 600; line-height: 1.25; color: #131226;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "17px",
      weight: "400",
      lineHeight: "26.35px (1.55)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 17px; font-weight: 400; line-height: 1.55; color: #131226;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Source Code Pro",
      freeAlternative: "IBM Plex Mono",
      size: "13px",
      weight: "400",
      lineHeight: "17.4px (1.34)",
      tracking: "normal",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; line-height: 1.34; color: #131226;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白代理提示词与 CLI 代码卡",
      targetEn: "White Agent Prompt & CLI Card",
      radius: "10px",
      border: "1px solid #E7E6EF",
      shadow: "none",
      extra: "background: #FFFFFF · footer bar with [COPY PROMPT]",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E7E6EF; border-radius: 10px; padding: 20px;"
    },
    {
      targetZh: "右对齐方括号等宽导航项",
      targetEn: "Bracketed Monospace Nav Item",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "font-family: Source Code Pro · uppercase [ LABEL ]",
      cssSnippet: "font-family: \"IBM Plex Mono\", monospace; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #5B5970;"
    },
    {
      targetZh: "青绿竖线学术边注引语块",
      targetEn: "Teal-Ruled Marginalia Pull-Quote",
      radius: "0px",
      border: "left 2px solid #4DB3B3",
      shadow: "none",
      extra: "padding-left: 16px · italic serif/sans quote",
      cssSnippet: "border-left: 2px solid #4DB3B3; padding-left: 16px; color: #2E2C42; font-size: 14px; line-height: 1.5;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀橙方括号复制动作（[COPY PROMPT]）",
      targetEn: "Amber Bracketed Copy Action",
      restBg: "#FFFFFF",
      restBorder: "#E7E6EF",
      restColor: "#EF7B1A",
      hoverBg: "#FFF7EF",
      hoverBorder: "#EF7B1A",
      hoverColor: "#C85E08",
      transition: "150ms ease",
      cssSnippet: ".dg-copy { color: #EF7B1A; font-family: \"IBM Plex Mono\", monospace; transition: color 150ms ease; }\n.dg-copy:hover { color: #C85E08; }"
    },
    {
      targetZh: "右上角竖排方括号导航链接",
      targetEn: "Bracketed Monospace Nav Link",
      restBg: "#F8F4EF",
      restBorder: "#F8F4EF",
      restColor: "#6B687D",
      hoverBg: "#EFEAE2",
      hoverBorder: "#131226",
      hoverColor: "#131226",
      transition: "150ms ease",
      cssSnippet: ".dg-nav { color: #6B687D; transition: color 150ms ease; }\n.dg-nav:hover { color: #131226; }"
    },
    {
      targetZh: "纯白提示词卡片容器",
      targetEn: "White Prompt Card",
      restBg: "#FFFFFF",
      restBorder: "#E7E6EF",
      restColor: "#131226",
      hoverBg: "#FFFFFF",
      hoverBorder: "#C8C6DB",
      hoverColor: "#131226",
      transition: "160ms ease",
      cssSnippet: ".dg-card { background: #FFFFFF; border: 1px solid #E7E6EF; border-radius: 10px; }\n.dg-card:hover { border-color: #C8C6DB; }"
    }
  ]
};
