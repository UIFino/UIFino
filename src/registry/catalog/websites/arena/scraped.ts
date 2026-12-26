import type { CatalogScrapedData } from "@/core/design-md";

export const arenaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1310px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.are.na/",
      desktopImg: "/catalog/arena/pages/home-desktop.webp",
      mobileImg: "/catalog/arena/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简首屏介绍",
          nameEn: "Editorial Hero Intro",
          layoutZh: "单栏居中列",
          layoutEn: "Centered Column",
          noteZh: "无传统顶栏，纯白纸面居中置入标志性双星号图标、学术条目式定义与 #00075F 深海蓝注册按钮。",
          noteEn: "No conventional navbar; centered double-asterisk mark, lettered definition copy, and #00075F navy Sign up button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 11.5 },
            mobile: { topPct: 0, heightPct: 12 }
          }
        },
        {
          index: "02",
          nameZh: "频道画布交互演示",
          nameEn: "Interactive Canvas Demo",
          layoutZh: "左画布右目录",
          layoutEn: "Canvas + Rail",
          noteZh: "左侧嵌入式 Are.na 频道画布与移动端叠加框，右侧五步动词导航（Capture / Organize / Search / Connect / Network）。",
          noteEn: "Embedded live channel canvas paired with a right-hand 5-step interactive workflow index.",
          bounds: {
            desktop: { topPct: 11.5, heightPct: 18.5 },
            mobile: { topPct: 12, heightPct: 13 }
          }
        },
        {
          index: "03",
          nameZh: "无算法网络图谱区",
          nameEn: "Algorithm-Free Network",
          layoutZh: "文字加图谱",
          layoutEn: "Prose + Graph",
          noteZh: "阐述无广告无推荐理念，下方展示节点连线与空间检索输入框演示界面。",
          noteEn: "Manifesto on zero ads and algorithmic feeds above an associative search and node-graph stage.",
          bounds: {
            desktop: { topPct: 30, heightPct: 25.5 },
            mobile: { topPct: 25, heightPct: 20 }
          }
        },
        {
          index: "04",
          nameZh: "长期愿景与三档定价",
          nameEn: "Vision & Pricing Tiers",
          layoutZh: "单栏表格栈",
          layoutEn: "Stacked Table",
          noteZh: "以坦诚编辑文字交代独立商业模式，下接极简细框三档会员表（Basic / Premium / Plus Plus）。",
          noteEn: "Candid sustainability essay followed by a hairline 3-row membership table ($0 / $70 / $110 per year).",
          bounds: {
            desktop: { topPct: 55.5, heightPct: 15.5 },
            mobile: { topPct: 45, heightPct: 17 }
          }
        },
        {
          index: "05",
          nameZh: "开放接口与三项法则",
          nameEn: "API & Core Principles",
          layoutZh: "窄栏叙事流",
          layoutEn: "Narrow Essay",
          noteZh: "列举开放 API / MCP 文档入口与三条编号思考哲学，末尾收束至深海蓝双按钮。",
          noteEn: "Open API and MCP links paired with three numbered research principles and closing navy CTAs.",
          bounds: {
            desktop: { topPct: 71, heightPct: 20.5 },
            mobile: { topPct: 62, heightPct: 25.5 }
          }
        },
        {
          index: "06",
          nameZh: "编辑推荐与深蓝页脚",
          nameEn: "Editorial & Navy Footer",
          layoutZh: "横卡加四列",
          layoutEn: "Cards + Footer",
          noteZh: "顶部横向文章卡片条衔接通栏 #00075F 深海蓝页脚，左标右三列社区与文档索引。",
          noteEn: "Horizontal Editorial reading strip transitioning into the full-bleed #00075F navy sitemap footer.",
          bounds: {
            desktop: { topPct: 91.5, heightPct: 8.5 },
            mobile: { topPct: 87.5, heightPct: 12.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "arena-sec-01",
      index: "01",
      nameZh: "学术条目式纯白首屏",
      nameEn: "Academic Entry Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/arena/sections/01-div.webp",
      noteZh: "全屏零装饰，以 19.2px 克制小号主标题、a/b 字典释义排版与 3px 微圆角深海蓝按钮定调。",
      noteEn: "Zero-chrome hero using modest 19.2px typography, dictionary-style a/b definitions, and a crisp 3px-radius navy CTA."
    },
    {
      id: "arena-sec-02",
      index: "02",
      nameZh: "频道画布交互舞台",
      nameEn: "Interactive Channel Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 660px)",
      img: "/catalog/arena/sections/02-how-it-works.webp",
      noteZh: "真实呈现网页端方块网格与手机端新建浮层叠加效果，右侧配合浅灰阶动词步骤导航。",
      noteEn: "Shows desktop block-grid curation overlapping a mobile capture sheet alongside a muted vertical step rail."
    },
    {
      id: "arena-sec-03",
      index: "03",
      nameZh: "编辑专栏横排卡片条",
      nameEn: "Editorial Strip",
      selector: "<div>",
      bbox: "1440 × 140px (y: 5522px)",
      img: "/catalog/arena/sections/03-div.webp",
      noteZh: "左列编辑部导语配右侧多张 1px 细边图文书签卡，保留纸质目录卡片质感。",
      noteEn: "Left editorial blurb paired with hairline-bordered article tiles evoking physical library index cards."
    },
    {
      id: "arena-sec-04",
      index: "04",
      nameZh: "通栏深海蓝索引页脚",
      nameEn: "Deep Navy Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 352px (y: 5662px)",
      img: "/catalog/arena/sections/04-footer.webp",
      noteZh: "全页唯一大面积彩色块（#00075F），与大段纯白留白形成强烈学术印刷反差。",
      noteEn: "Single full-bleed #00075F navy band anchoring the entire white page with crisp academic-print contrast."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白纸面主底",
      roleEn: "Paper White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "50.3%"
    },
    {
      roleZh: "极浅灰区块底",
      roleEn: "Subtle Surface Gray",
      cssVar: "--brand-surface",
      hex: "#F7F7F7",
      share: "42.0%"
    },
    {
      roleZh: "卡片微细分割线",
      roleEn: "Hairline Rule Border",
      cssVar: "--brand-border",
      hex: "#DEDEDE",
      share: "3.2%"
    },
    {
      roleZh: "主文字炭黑墨",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#333333",
      share: "2.4%"
    },
    {
      roleZh: "次级说明中灰",
      roleEn: "Muted Index Gray",
      cssVar: "--brand-muted",
      hex: "#696969",
      share: "1.1%"
    },
    {
      roleZh: "学术深海蓝强调",
      roleEn: "Academic Navy Accent",
      cssVar: "--brand-accent",
      hex: "#00075F",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "areal",
      freeAlternative: "Inter",
      size: "19.2px",
      weight: "400",
      lineHeight: "27.84px (1.45)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 19.2px; font-weight: 400; line-height: 1.45; color: #333333;"
    },
    {
      level: "H2 Section",
      detectedFamily: "areal",
      freeAlternative: "Inter",
      size: "19.2px",
      weight: "700",
      lineHeight: "27.84px (1.45)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 19.2px; font-weight: 700; line-height: 1.45; color: #333333;"
    },
    {
      level: "Body Copy",
      detectedFamily: "areal",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "21px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.5; color: #333333;"
    },
    {
      level: "Block Caption",
      detectedFamily: "areal",
      freeAlternative: "IBM Plex Mono",
      size: "12.5px",
      weight: "400",
      lineHeight: "16.875px (1.35)",
      tracking: "0em",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 12.5px; font-weight: 400; line-height: 1.35; color: #696969;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深海蓝主行动按钮（Sign up / Log in）",
      targetEn: "Navy Primary Button",
      radius: "3px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 34px · padding: 0 15px · bg: #00075F",
      cssSnippet: "height: 34px; padding: 0 15px; border-radius: 3px; background: #00075F; color: #FFFFFF; font-size: 13px; font-weight: 600;"
    },
    {
      targetZh: "极简细框定价与表单卡片",
      targetEn: "Hairline Index Card",
      radius: "3px",
      border: "1px solid #DEDEDE",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DEDEDE; border-radius: 3px;"
    },
    {
      targetZh: "浅灰次级按钮（Download the app）",
      targetEn: "Muted Outline Action",
      radius: "3px",
      border: "1px solid #EDEDED",
      shadow: "none",
      extra: "background: #F7F7F7 · color: #333333",
      cssSnippet: "height: 34px; padding: 0 14px; border-radius: 3px; background: #F7F7F7; border: 1px solid #EDEDED; color: #333333;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深海蓝主按钮（Sign up）",
      targetEn: "Navy Sign Up Button",
      restBg: "#00075F",
      restBorder: "#00075F",
      restColor: "#FFFFFF",
      hoverBg: "#121C8A",
      hoverBorder: "#121C8A",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".arena-btn-primary { background: #00075F; color: #FFFFFF; border-radius: 3px; transition: background-color 150ms ease; }\n.arena-btn-primary:hover { background: #121C8A; }"
    },
    {
      targetZh: "目录方块与编辑文章卡片",
      targetEn: "Index Block & Editorial Card",
      restBg: "#FFFFFF",
      restBorder: "#EDEDED",
      restColor: "#333333",
      hoverBg: "#F7F7F7",
      hoverBorder: "#CCCCCC",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".arena-block { background: #FFFFFF; border: 1px solid #EDEDED; transition: border-color 150ms ease, background-color 150ms ease; }\n.arena-block:hover { background: #F7F7F7; border-color: #CCCCCC; }"
    }
  ]
};
