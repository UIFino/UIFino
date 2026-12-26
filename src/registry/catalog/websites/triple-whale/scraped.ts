import type { CatalogScrapedData } from "@/core/design-md";

export const tripleWhaleScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1310px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.triplewhale.com/",
      desktopImg: "/catalog/triple-whale/pages/home-desktop.jpg",
      mobileImg: "/catalog/triple-whale/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白多列主导航栏",
          nameEn: "Clean White Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 96px，纯白底板左置鲸尾标志与字标、居中六项产品方案频道，右置登录与深海青 5px 演示钮。",
          noteEn: "96px white navigation bar pairing the whale-tail lockup with 6 links and a sharp #033855 demo CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.91 },
            mobile: { topPct: 0, heightPct: 0.57 }
          }
        },
        {
          index: "02",
          nameZh: "分栏数据首屏与客户标志带",
          nameEn: "Split Analytics Hero & Logos",
          layoutZh: "左文右面板",
          layoutEn: "Split Hero + Logos",
          noteZh: "左列简明陈述智能体营销平台卖点，右列内嵌实时归因问答卡片，紧接纯白单色零售客户标志带。",
          noteEn: "Split hero juxtaposing concise messaging with an interactive Moby prompt card above monochrome client logos.",
          bounds: {
            desktop: { topPct: 0.91, heightPct: 8.82 },
            mobile: { topPct: 0.57, heightPct: 8.28 }
          }
        },
        {
          index: "03",
          nameZh: "深海青航海叙事与关键指标",
          nameEn: "Ocean-Teal Narrative & KPIs",
          layoutZh: "暗青加指标",
          layoutEn: "Teal Band + KPIs",
          noteZh: "大幅切换至 #033855 深海青呈现三列仪表卡片，底部以冰青高光大字直出 +42%、#1 与 10x 核心指标。",
          noteEn: "Full-width #033855 ocean-teal panel featuring 3 dashboard tiles above crisp #C7FFFF KPI callouts.",
          bounds: {
            desktop: { topPct: 9.73, heightPct: 18.29 },
            mobile: { topPct: 8.85, heightPct: 19.37 }
          }
        },
        {
          index: "04",
          nameZh: "Meet Moby 智能体交互工作区",
          nameEn: "Meet Moby AI Workspace",
          layoutZh: "居中大面板",
          layoutEn: "AI Demo Frame",
          noteZh: "暖沙纸与纯白画布展示对话式数据分析工作台、自动化任务流与广告归因拆解卡片。",
          noteEn: "Warm sand-linen section highlighting Moby AI workflows, automated actions, and multi-channel attribution cards.",
          bounds: {
            desktop: { topPct: 28.02, heightPct: 19.98 },
            mobile: { topPct: 28.22, heightPct: 21.78 }
          }
        },
        {
          index: "05",
          nameZh: "行业案例实拍与深海指标墙",
          nameEn: "Merchant Proof & Security Grid",
          layoutZh: "案例加背书",
          layoutEn: "Proof + Trust Grid",
          noteZh: "横向展示头部 DTC 品牌成果卡片，下方深青区块拆解数据安全、实时同步与高评价社区口碑。",
          noteEn: "Editorial merchant case cards above deep-teal security certifications, real-time sync, and community proof.",
          bounds: {
            desktop: { topPct: 48, heightPct: 41.5 },
            mobile: { topPct: 50, heightPct: 39 }
          }
        },
        {
          index: "06",
          nameZh: "深海青巨尾页脚与导航目录",
          nameEn: "Ocean-Teal Whale Footer",
          layoutZh: "深青多列脚",
          layoutEn: "Teal Footer",
          noteZh: "整块 #03293E 深海青收束四列产品资源链接、鲸尾大图标与底部版权合规栏。",
          noteEn: "Deep #03293E ocean footer uniting 4 structured link columns, the whale-tail emblem, and legal notices.",
          bounds: {
            desktop: { topPct: 89.5, heightPct: 10.5 },
            mobile: { topPct: 89, heightPct: 11 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "triple-whale-sec-01",
      index: "01",
      nameZh: "纯白吸顶主导航栏",
      nameEn: "Clean White Storefront Navbar",
      selector: "<header>",
      bbox: "1440 × 96px (y: 0px)",
      img: "/catalog/triple-whale/sections/01-header.webp",
      noteZh: "实测高 96px，纯白底板上左侧鲸尾组合标、居中频道导航与右侧 5px 深海青演示按钮对齐精准。",
      noteEn: "Measured 96px white navbar balancing the whale lockup, 6 concise links, and a #033855 demo CTA."
    },
    {
      id: "triple-whale-sec-02",
      index: "02",
      nameZh: "左右分栏智能营销首屏",
      nameEn: "Split Agentic Marketing Hero",
      selector: "<div>",
      bbox: "1440 × 640px (y: 96px)",
      img: "/catalog/triple-whale/sections/02-div.webp",
      noteZh: "左侧留白承托核心价值标题与双操作钮，右侧内嵌高清晰实时数据问询面板。",
      noteEn: "Clean two-column hero balancing headline copy against a live interactive analytics prompt panel."
    },
    {
      id: "triple-whale-sec-03",
      index: "03",
      nameZh: "单色零售客户标志带",
      nameEn: "Monochrome Brand Logo Strip",
      selector: "<div>",
      bbox: "1440 × 288px (y: 736px)",
      img: "/catalog/triple-whale/sections/03-div.webp",
      noteZh: "浅净底板单排齐平展示众多消费品品牌标志，低噪点建立电商数据领域信赖感。",
      noteEn: "Crisp horizontal logo strip presenting leading ecommerce brands with generous whitespace."
    },
    {
      id: "triple-whale-sec-04",
      index: "04",
      nameZh: "深海青三卡产品总览幕",
      nameEn: "Ocean-Teal 3-Card Product Band",
      selector: "<div>",
      bbox: "1440 × 800px (y: 1024px)",
      img: "/catalog/triple-whale/sections/04-div.webp",
      noteZh: "#033855 深海青大色块铺底，反白标题引出三张圆角浅底数据功能卡片。",
      noteEn: "Solid #033855 ocean-teal backdrop framing crisp white headlines above 3 rounded dashboard preview tiles."
    },
    {
      id: "triple-whale-sec-06",
      index: "06",
      nameZh: "冰青高光量化指标条",
      nameEn: "Ice-Cyan KPI Highlight Strip",
      selector: "<div>",
      bbox: "1440 × 309px (y: 2641px)",
      img: "/catalog/triple-whale/sections/06-div.webp",
      noteZh: "深青底板上横向排列 +42% / #1 / 10x 核心量化指标，克制提亮商业可信度。",
      noteEn: "Compact #033855 metrics strip spotlighting +42%, #1, and 10x headline performance figures."
    }
  ],
  measuredColors: [
    {
      roleZh: "深海青品牌主色",
      roleEn: "Deep Ocean Teal Accent",
      cssVar: "--brand-accent",
      hex: "#033855",
      share: "30.6%"
    },
    {
      roleZh: "纯白主体画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "29.4%"
    },
    {
      roleZh: "暖沙纸次级底面",
      roleEn: "Warm Sand Linen Surface",
      cssVar: "--brand-surface",
      hex: "#F6F2EB",
      share: "25.4%"
    },
    {
      roleZh: "深海午夜青页脚",
      roleEn: "Abyss Teal Footer",
      cssVar: "--brand-abyss",
      hex: "#03293E",
      share: "4.8%"
    },
    {
      roleZh: "浅米暖灰容器槽",
      roleEn: "Warm Oat Elevated",
      cssVar: "--brand-elevated",
      hex: "#EDE7DD",
      share: "3.8%"
    },
    {
      roleZh: "冰青数据高亮点缀",
      roleEn: "Ice-Cyan KPI Highlight",
      cssVar: "--brand-cyan",
      hex: "#C7FFFF",
      share: "1.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "TWK Lausanne",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "650",
      lineHeight: "46px (1.15)",
      tracking: "-0.8px (-0.02em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 40px; font-weight: 700; line-height: 1.15; letter-spacing: -0.02em; color: #033855;'
    },
    {
      level: "Body Copy",
      detectedFamily: "TWK Lausanne",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "-0.07px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #536570;'
    },
    {
      level: "KPI & Table Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; color: #033855;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深海青 5px 实心行动按钮（Book a demo）",
      targetEn: "Ocean-Teal 5px Primary CTA",
      radius: "5px",
      border: "none",
      shadow: "none",
      extra: "height: 37px · padding: 0 14px",
      cssSnippet: "height: 37px; padding: 0 14px; border-radius: 5px; background: #033855; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "暖沙纸圆角数据面板卡片",
      targetEn: "Warm Linen Dashboard Frame",
      radius: "12px",
      border: "1px solid #D9D3C7",
      shadow: "none",
      extra: "background: #F6F2EB · overflow: hidden",
      cssSnippet: "background: #F6F2EB; border: 1px solid #D9D3C7; border-radius: 12px; overflow: hidden;"
    },
    {
      targetZh: "纯白 96px 顶部导航栏",
      targetEn: "Clean 96px Top Header",
      radius: "0px",
      border: "1px solid #EDE7DD",
      shadow: "none",
      extra: "height: 96px · background: #FFFFFF",
      cssSnippet: "height: 96px; background: #FFFFFF; border-bottom: 1px solid #EDE7DD;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深海青主按钮（Book a demo）",
      targetEn: "Deep Ocean Primary Button",
      restBg: "#033855",
      restBorder: "#033855",
      restColor: "#FFFFFF",
      hoverBg: "#094A6D",
      hoverBorder: "#094A6D",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".tw-btn { background: #033855; color: #FFFFFF; border-radius: 5px; transition: background-color 150ms ease; }\n.tw-btn:hover { background: #094A6D; }"
    },
    {
      targetZh: "暗青面板冰青高亮链接",
      targetEn: "Ocean Panel Ice-Cyan Action",
      restBg: "#033855",
      restBorder: "#1F5D7D",
      restColor: "#FFFFFF",
      hoverBg: "#C7FFFF",
      hoverBorder: "#C7FFFF",
      hoverColor: "#03293E",
      transition: "160ms ease",
      cssSnippet: ".tw-cyan-btn { background: transparent; color: #FFFFFF; border: 1px solid #1F5D7D; border-radius: 5px; transition: all 160ms ease; }\n.tw-cyan-btn:hover { background: #C7FFFF; color: #03293E; }"
    }
  ]
};
