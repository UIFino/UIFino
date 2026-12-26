import type { CatalogScrapedData } from "@/core/design-md";

export const mdnWebDocsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://developer.mozilla.org/",
      desktopImg: "/catalog/mdn-web-docs/pages/home-desktop.webp",
      mobileImg: "/catalog/mdn-web-docs/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "炭灰顶部导航栏",
          nameEn: "Dark Top Header",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "桌面高 98px（移动 78px），左侧 MDN_ 标志，居中 HTML/CSS/JS 等分类与主题切换。",
          noteEn: "98px desktop / 78px mobile masthead holding the MDN_ wordmark, core doc menus, and search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.44 },
            mobile: { topPct: 0, heightPct: 1.73 }
          }
        },
        {
          index: "02",
          nameZh: "首屏与全局搜索框",
          nameEn: "Hero & Search Box",
          layoutZh: "居中搜索带",
          layoutEn: "Hero Search",
          noteZh: "深炭底衬托 40px 简洁标语、天蓝快速跳转链接与居中圆角文档搜索框。",
          noteEn: "Charcoal hero framing the 40px headline, sky-blue quick links, and centered doc search bar.",
          bounds: {
            desktop: { topPct: 3.44, heightPct: 14.41 },
            mobile: { topPct: 1.73, heightPct: 9.97 }
          }
        },
        {
          index: "03",
          nameZh: "精选文章双列卡片",
          nameEn: "Featured Articles",
          layoutZh: "双列文章卡",
          layoutEn: "2-Col Articles",
          noteZh: "浅灰描边卡片展示 MDN 20 周年、Trusted Types 与 CSS 锚点定位等深度专栏。",
          noteEn: "Structured bordered cards featuring MDN 20th anniversary, Trusted Types, and anchor positioning.",
          bounds: {
            desktop: { topPct: 17.85, heightPct: 24.42 },
            mobile: { topPct: 11.7, heightPct: 19.32 }
          }
        },
        {
          index: "04",
          nameZh: "最新动态与社区提交",
          nameEn: "News & Contributions",
          layoutZh: "细线动态表",
          layoutEn: "Activity Feed",
          noteZh: "以紧凑行列表呈现 MDN MCP 服务、图像格式专题与近期开源 Pull Request 贡献。",
          noteEn: "Crisp hairline rows listing latest platform news alongside recent community pull requests.",
          bounds: {
            desktop: { topPct: 42.27, heightPct: 27.78 },
            mobile: { topPct: 31.02, heightPct: 28.98 }
          }
        },
        {
          index: "05",
          nameZh: "贡献者聚焦深色带",
          nameEn: "Contributor Spotlight",
          layoutZh: "深色聚焦带",
          layoutEn: "Dark Spotlight",
          noteZh: "深炭背景突出本月核心开源贡献者专访与参与指南。",
          noteEn: "Dark band honoring featured open-web contributors with clear get-involved calls to action.",
          bounds: {
            desktop: { topPct: 70.05, heightPct: 11.95 },
            mobile: { topPct: 60.0, heightPct: 15.0 }
          }
        },
        {
          index: "06",
          nameZh: "Mozilla 多列页脚",
          nameEn: "Mozilla Global Footer",
          layoutZh: "多列文档尾",
          layoutEn: "Docs Footer",
          noteZh: "规整收录 MDN 社区、支持、开发者文档、Mozilla 链接与 CC-BY-SA 协议说明。",
          noteEn: "Organized footer covering MDN community, developer indexes, Mozilla links, and licensing.",
          bounds: {
            desktop: { topPct: 82.0, heightPct: 18.0 },
            mobile: { topPct: 75.0, heightPct: 25.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "mdn-web-docs-sec-01",
      index: "01",
      nameZh: "导航与公告顶栏",
      nameEn: "Header & Banner Strip",
      selector: "<section>",
      bbox: "1440 × 189px (y: 0px)",
      img: "/catalog/mdn-web-docs/sections/01-header.webp",
      noteZh: "包含经典 MDN_ 徽标、核心语言分类菜单与主题切换。",
      noteEn: "Classic MDN_ masthead combining reference categories, theme controls, and slim notice bar."
    },
    {
      id: "mdn-web-docs-sec-02",
      index: "02",
      nameZh: "炭灰搜索主视觉",
      nameEn: "Charcoal Search Hero",
      selector: "<div>",
      bbox: "1440 × 320px (y: 189px)",
      img: "/catalog/mdn-web-docs/sections/02-div.webp",
      noteZh: "居中简洁标语配合天蓝快捷锚点与全局文档搜索框。",
      noteEn: "Focused hero statement pairing sky-blue technology links with an oversized search input."
    },
    {
      id: "mdn-web-docs-sec-03",
      index: "03",
      nameZh: "赞助横幅与栏目头",
      nameEn: "Featured Intro Banner",
      selector: "<div>",
      bbox: "1440 × 326px (y: 509px)",
      img: "/catalog/mdn-web-docs/sections/03-div.webp",
      noteZh: "清晰引出精选文章模块并维持紧凑信息密度。",
      noteEn: "Clean transitional banner leading directly into the curated Featured articles grid."
    },
    {
      id: "mdn-web-docs-sec-04",
      index: "04",
      nameZh: "周年与特性文章卡",
      nameEn: "Featured Article Pair",
      selector: "<article>",
      bbox: "1440 × 155px (y: 835px)",
      img: "/catalog/mdn-web-docs/sections/04-article.webp",
      noteZh: "零冗余细线文章卡片突出标题与分类标签。",
      noteEn: "Minimal hairline-bordered editorial row emphasizing topic tags and concise summaries."
    },
    {
      id: "mdn-web-docs-sec-05",
      index: "05",
      nameZh: "API 深度指南卡片",
      nameEn: "Trusted Types Article",
      selector: "<article>",
      bbox: "1440 × 215px (y: 990px)",
      img: "/catalog/mdn-web-docs/sections/05-article.webp",
      noteZh: "高可读性排版呈现最新安全与 Web 标准文档更新。",
      noteEn: "High-legibility reference card spotlighting modern web security API documentation."
    },
    {
      id: "mdn-web-docs-sec-06",
      index: "06",
      nameZh: "MCP 服务更新条目",
      nameEn: "MDN MCP Server Note",
      selector: "<article>",
      bbox: "1440 × 155px (y: 1205px)",
      img: "/catalog/mdn-web-docs/sections/06-article.webp",
      noteZh: "以一致列表语法介绍面向 AI 编程助手的官方 MCP 服务。",
      noteEn: "Consistent news list entry announcing MDN's official Model Context Protocol server."
    }
  ],
  measuredColors: [
    {
      roleZh: "炭灰首尾底色",
      roleEn: "Charcoal Frame",
      cssVar: "--bg-charcoal",
      hex: "#212426",
      share: "58.5%"
    },
    {
      roleZh: "浅灰阅读画布",
      roleEn: "Light Reading Canvas",
      cssVar: "--bg-soft",
      hex: "#F7F7F8",
      share: "39.1%"
    },
    {
      roleZh: "纯白卡片表面",
      roleEn: "Pure Card Surface",
      cssVar: "--bg-white",
      hex: "#FFFFFF",
      share: "2.4%"
    },
    {
      roleZh: "亮天蓝暗底链接",
      roleEn: "Dark-Mode Link Blue",
      cssVar: "--link-light",
      hex: "#A4CEFE",
      share: "text"
    },
    {
      roleZh: "深海蓝亮底链接",
      roleEn: "Light-Mode Link Blue",
      cssVar: "--link-dark",
      hex: "#044C9F",
      share: "text"
    },
    {
      roleZh: "中性细线描边",
      roleEn: "Hairline Rule Grey",
      cssVar: "--border-rule",
      hex: "#C3C7CB",
      share: "border"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "40px",
      weight: "400",
      lineHeight: "60px",
      tracking: "-0.01em",
      cssSnippet: "font: 400 40px/60px 'Inter', sans-serif; letter-spacing: -0.01em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "24px",
      weight: "500",
      lineHeight: "36px",
      tracking: "0em",
      cssSnippet: "font: 500 24px/36px 'Inter', sans-serif;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "24px",
      tracking: "0em",
      cssSnippet: "font: 500 16px/24px 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px",
      tracking: "0em",
      cssSnippet: "font: 500 13px/18px 'JetBrains Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全局文档搜索框",
      targetEn: "Global Search Input",
      radius: "9999px",
      border: "1px solid #51565D",
      shadow: "none",
      extra: "height: 44px; padding: 0 20px",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 9999px; border: 1px solid #51565D;"
    },
    {
      targetZh: "精选文章卡片",
      targetEn: "Featured Article Card",
      radius: "8px",
      border: "1px solid #C3C7CB",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #C3C7CB; border-radius: 8px;"
    },
    {
      targetZh: "最新动态列表行",
      targetEn: "News Feed Row",
      radius: "0px",
      border: "1px solid #C3C7CB",
      shadow: "none",
      extra: "horizontal divider only",
      cssSnippet: "border-bottom: 1px solid #C3C7CB; padding: 16px 0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "亮底标准链接",
      targetEn: "Reference Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#044C9F",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#02326B",
      transition: "color 0.15s ease",
      cssSnippet: "a:hover { color: #02326B; text-decoration: underline; }"
    },
    {
      targetZh: "文章卡片容器",
      targetEn: "Article Card",
      restBg: "#FFFFFF",
      restBorder: "1px solid #C3C7CB",
      restColor: "#000000",
      hoverBg: "#F7F7F8",
      hoverBorder: "1px solid #044C9F",
      hoverColor: "#000000",
      transition: "border-color 0.15s ease, background-color 0.15s ease",
      cssSnippet: ".article-card:hover { background: #F7F7F8; border-color: #044C9F; }"
    }
  ]
};
