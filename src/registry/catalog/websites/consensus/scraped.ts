import type { CatalogScrapedData } from "@/core/design-md";

export const consensusScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1232px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://consensus.app/",
      desktopImg: "/catalog/consensus/pages/home-desktop.webp",
      mobileImg: "/catalog/consensus/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简科研顶栏与登录入口",
          nameEn: "Minimal Research Top Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px（桌面与移动一致），纯白底板搭配清透边界与右侧高对比科研蓝（#006FCE）登录胶囊。",
          noteEn: "64px #FFFFFF top navigation bar pairing subtle sidebar affordances with a crisp #006FCE sign-up pill right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.13 },
            mobile: { topPct: 0, heightPct: 2.81 }
          }
        },
        {
          index: "02",
          nameZh: "居中论文检索框首屏",
          nameEn: "Academic Search Hero Stage",
          layoutZh: "居中检索台",
          layoutEn: "Search Hero",
          noteZh: "干净 28px CircularXXWeb 标题“Research starts here”搭配 #E4E4E7 细边 AI 文献搜索框与快捷键提示。",
          noteEn: "Focused 28px CircularXXWeb headline 'Research starts here' over a hairline #E4E4E7 AI literature search box with Ctrl+K hint.",
          bounds: {
            desktop: { topPct: 3.13, heightPct: 29.15 },
            mobile: { topPct: 2.81, heightPct: 23.06 }
          }
        },
        {
          index: "03",
          nameZh: "顶尖高校机构信任墙",
          nameEn: "Top Universities Trust Grid",
          layoutZh: "灰度徽标阵",
          layoutEn: "Logo Grid",
          noteZh: "低饱和单色网格整齐陈列耶鲁、卡内基梅隆、麦吉尔等全球顶尖研究型大学徽标。",
          noteEn: "Quiet monochrome grid showcasing Yale, Carnegie Mellon, Rice, McGill, and peer academic institutions.",
          bounds: {
            desktop: { topPct: 32.28, heightPct: 24.75 },
            mobile: { topPct: 25.87, heightPct: 27.31 }
          }
        },
        {
          index: "04",
          nameZh: "学术出版机构官方合作区",
          nameEn: "Academic Publisher Partners",
          layoutZh: "双列伙伴卡",
          layoutEn: "Partner Strip",
          noteZh: "微灰 #FAFAFA 卡片展现 BMJ、Sage、Taylor & Francis、Science 等同行评审数据源背书。",
          noteEn: "Subtle #FAFAFA tiles presenting BMJ, Sage, Taylor & Francis, and AAAS Science peer-reviewed partnerships.",
          bounds: {
            desktop: { topPct: 57.03, heightPct: 19.53 },
            mobile: { topPct: 53.18, heightPct: 22.58 }
          }
        },
        {
          index: "05",
          nameZh: "示范研究问题与工具集成",
          nameEn: "Starter Threads & AI Tools",
          layoutZh: "问答列表卡",
          layoutEn: "Starter Prompts",
          noteZh: "列出可直接点开体验的科研检索范例与 Claude / ChatGPT 插件连接入口。",
          noteEn: "Clickable sample literature-review threads paired with MCP/connector badges for Claude and ChatGPT.",
          bounds: {
            desktop: { topPct: 76.56, heightPct: 23.44 },
            mobile: { topPct: 75.76, heightPct: 24.24 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cs-sec-01",
      index: "01",
      nameZh: "极简纯白科研导航栏",
      nameEn: "White Research Navbar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/consensus/sections/01-header.webp",
      noteZh: "64px 清爽无压迫顶栏右侧锚定 #006FCE 亮蓝注册胶囊。",
      noteEn: "64px calm top bar anchoring a compact #006FCE sign-up action at the trailing edge."
    },
    {
      id: "cs-sec-02",
      index: "02",
      nameZh: "学术搜索引擎居中舞台",
      nameEn: "Centered Search Input Hero",
      selector: "<div>",
      bbox: "1440 × 597px (y: 64px)",
      img: "/catalog/consensus/sections/02-div.webp",
      noteZh: "极简工作台布局把 100% 视觉焦点让渡给核心科研检索输入与参数筛选芯片。",
      noteEn: "App-first minimalist layout dedicating prime above-the-fold focus to literature search and quick filters."
    },
    {
      id: "cs-sec-03",
      index: "03",
      nameZh: "全球高校科研信任矩阵",
      nameEn: "University Adoption Grid",
      selector: "<article>",
      bbox: "1440 × 507px (y: 661px)",
      img: "/catalog/consensus/sections/03-article.webp",
      noteZh: "统一灰度排版呈现顶尖大学机构背书，克制专业。",
      noteEn: "Calm monochrome typographic grid spotlighting daily adoption across leading universities."
    },
    {
      id: "cs-sec-04",
      index: "04",
      nameZh: "核心学术出版伙伴背书",
      nameEn: "Publisher Partner Logos",
      selector: "<article>",
      bbox: "1440 × 400px (y: 1168px)",
      img: "/catalog/consensus/sections/04-article.webp",
      noteZh: "低对比 1px 细边框隔离学术出版商标识，营造图书馆般可信氛围。",
      noteEn: "Hairline-framed publisher logo band reinforcing peer-reviewed source authority."
    },
    {
      id: "cs-sec-05",
      index: "05",
      nameZh: "科研检索范例与提示词",
      nameEn: "Starter Research Prompts",
      selector: "<article>",
      bbox: "1440 × 480px (y: 1568px)",
      img: "/catalog/consensus/sections/05-article.webp",
      noteZh: "轻量化条目列表直观演示临床、能源与教育等跨学科循证提问。",
      noteEn: "Clean hairline list offering ready-to-run evidence-based starter queries across disciplines."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白工作台画布",
      roleEn: "Pure Workspace White",
      cssVar: "--cs-canvas",
      hex: "#FFFFFF",
      share: "82.8%"
    },
    {
      roleZh: "微灰纸面卡片底色",
      roleEn: "Paper Mist Surface",
      cssVar: "--cs-surface",
      hex: "#FAFAFA",
      share: "15.0%"
    },
    {
      roleZh: "浅锌灰输入芯片底",
      roleEn: "Zinc Chip Elevated",
      cssVar: "--cs-elevated",
      hex: "#F4F4F5",
      share: "1.6%"
    },
    {
      roleZh: "学术冰蓝胶囊底色",
      roleEn: "Ice Blue Pill Tint",
      cssVar: "--cs-ice",
      hex: "#EFF7FF",
      share: "0.5%"
    },
    {
      roleZh: "科研宝蓝强调主色",
      roleEn: "Research Cobalt Accent",
      cssVar: "--cs-blue",
      hex: "#006FCE",
      share: "0.5%"
    },
    {
      roleZh: "暖陶橘次级点睛色",
      roleEn: "Terracotta Hint Accent",
      cssVar: "--cs-terra",
      hex: "#D97757",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "CircularXXWeb",
      freeAlternative: "Plus Jakarta Sans",
      size: "28px",
      weight: "400",
      lineHeight: "33.6px (1.20)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 28px; font-weight: 500; line-height: 1.2; color: #18181B;"
    },
    {
      level: "H2 Section",
      detectedFamily: "CircularXXWeb",
      freeAlternative: "Plus Jakarta Sans",
      size: "15px",
      weight: "500",
      lineHeight: "22.5px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 15px; font-weight: 500; line-height: 1.5; color: #18181B;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Reddit Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "19.5px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 500; color: #52525C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "冰蓝细边胶囊筛选按钮",
      targetEn: "Ice-Blue Pill Action",
      radius: "999px",
      border: "1px solid rgba(0, 0, 0, 0.08)",
      shadow: "none",
      extra: "height: 32px · bg: #EFF7FF · ink: #18181B",
      cssSnippet: "background: #EFF7FF; color: #18181B; border: 1px solid rgba(0,0,0,0.08); border-radius: 999px; height: 32px; padding: 0 12px;"
    },
    {
      targetZh: "科研检索主输入容器",
      targetEn: "Hairline Search Composer",
      radius: "16px",
      border: "1px solid #E4E4E7",
      shadow: "0 2px 10px rgba(24, 24, 27, 0.04)",
      extra: "bg: #FFFFFF · Ctrl+K shortcut",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E4E4E7; border-radius: 16px; padding: 16px 20px; box-shadow: 0 2px 10px rgba(24,24,27,0.04);"
    },
    {
      targetZh: "等宽键盘快捷键徽标",
      targetEn: "Mono Shortcut Keycap",
      radius: "6px",
      border: "1px solid #E4E4E7",
      shadow: "none",
      extra: "bg: #F4F4F5 · font: JetBrains Mono",
      cssSnippet: "background: #F4F4F5; border: 1px solid #E4E4E7; border-radius: 6px; padding: 2px 6px; font-family: \"JetBrains Mono\", monospace;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "冰蓝科研筛选胶囊",
      targetEn: "Ice-Blue Pill Chip",
      restBg: "#EFF7FF",
      restBorder: "rgba(0,0,0,0.08)",
      restColor: "#18181B",
      hoverBg: "#DCEEFF",
      hoverBorder: "#006FCE",
      hoverColor: "#006FCE",
      transition: "120ms ease",
      cssSnippet: ".cs-pill { background: #EFF7FF; border: 1px solid rgba(0,0,0,0.08); color: #18181B; border-radius: 999px; transition: all 120ms ease; }\n.cs-pill:hover { background: #DCEEFF; border-color: #006FCE; color: #006FCE; }"
    },
    {
      targetZh: "科研宝蓝登录按钮",
      targetEn: "Research Cobalt Primary CTA",
      restBg: "#006FCE",
      restBorder: "#006FCE",
      restColor: "#FFFFFF",
      hoverBg: "#0058A6",
      hoverBorder: "#0058A6",
      hoverColor: "#FFFFFF",
      transition: "120ms ease",
      cssSnippet: ".cs-cta { background: #006FCE; color: #FFFFFF; border-radius: 999px; transition: background 120ms ease; }\n.cs-cta:hover { background: #0058A6; }"
    }
  ]
};
