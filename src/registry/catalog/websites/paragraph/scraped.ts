import type { CatalogScrapedData } from "@/core/design-md";

export const paragraphScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://paragraph.com/",
      desktopImg: "/catalog/paragraph/pages/home-desktop.jpg",
      mobileImg: "/catalog/paragraph/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明细框吸顶导航栏",
          nameEn: "Minimal Dark Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 79px，纯黑透明底承托放射线品牌标、精简链接与实心纯白胶囊演示按钮。",
          noteEn: "79px obsidian bar hosting the starburst line mark, concise nav links, and crisp white pill demo CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.74 },
            mobile: { topPct: 0, heightPct: 0.38 }
          }
        },
        {
          index: "02",
          nameZh: "左对齐轻字重首屏与工作台",
          nameEn: "Light-Weight Hero & App Frame",
          layoutZh: "上下叠层",
          layoutEn: "Stacked Stage",
          noteZh: "56px Inter Variable 轻字重（350）紧排大标题搭配 7% 白透明细线工作台与客户徽标带。",
          noteEn: "56px Inter Variable (350 weight, -1.9px tracking) above a 7%-white hairline workspace frame and client strip.",
          bounds: {
            desktop: { topPct: 0.74, heightPct: 11.93 },
            mobile: { topPct: 0.38, heightPct: 12.2 }
          }
        },
        {
          index: "03",
          nameZh: "内容代理矩阵与工作流卡片",
          nameEn: "Agent Suite & Workflow Cards",
          layoutZh: "图文叠层",
          layoutEn: "Stacked Cards",
          noteZh: "深曜石细框面板分步呈现 AI 搜索曝光、多角色代理模板与跨工具协同窗口。",
          noteEn: "Obsidian hairline panels detailing AI search visibility, multi-agent playbooks, and tool integrations.",
          bounds: {
            desktop: { topPct: 12.67, heightPct: 34.83 },
            mobile: { topPct: 12.58, heightPct: 35.1 }
          }
        },
        {
          index: "04",
          nameZh: "团队审批流与增长数据面板",
          nameEn: "Approval Flows & Analytics",
          layoutZh: "双栏面板",
          layoutEn: "2-Col Panels",
          noteZh: "结合实时编辑审批卡片、订阅增长曲线与多列常见问答折叠条。",
          noteEn: "Pairs collaborative approval cards with subscriber growth telemetry and concise FAQ accordions.",
          bounds: {
            desktop: { topPct: 47.5, heightPct: 39.9 },
            mobile: { topPct: 47.68, heightPct: 36.72 }
          }
        },
        {
          index: "05",
          nameZh: "创始人邀约与巨幅水印页脚",
          nameEn: "Founder Callout & Watermark Footer",
          layoutZh: "居中加水印",
          layoutEn: "CTA + Watermark",
          noteZh: "顶部创始人头像双按钮邀约区收束在底部巨幅暗纹 Paragraph 品牌水印页脚之上。",
          noteEn: "Founder dual-pill invitation resting cleanly above an oversized low-contrast Paragraph watermark footer.",
          bounds: {
            desktop: { topPct: 87.4, heightPct: 12.6 },
            mobile: { topPct: 84.4, heightPct: 15.6 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://paragraph.com/pricing",
      desktopImg: "/catalog/paragraph/pages/pricing-desktop.webp",
      mobileImg: "/catalog/paragraph/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页极简导航栏",
          nameEn: "Pricing Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 75px，与首页保持统一的深曜石透明导航与纯白胶囊入口。",
          noteEn: "75px obsidian navigation bar matching the main homepage rhythm.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.14 },
            mobile: { topPct: 0, heightPct: 0.69 }
          }
        },
        {
          index: "02",
          nameZh: "定价标题与四档套餐卡片",
          nameEn: "Pricing Banner & Tier Cards",
          layoutZh: "四列细框",
          layoutEn: "4-Col Tiers",
          noteZh: "以极简单线区分免费、启动、团队与企业套餐，纯白价格数字高亮对齐。",
          noteEn: "Hairline-separated Free, Launch, Team, and Enterprise cards with crisp white price anchors.",
          bounds: {
            desktop: { topPct: 1.14, heightPct: 19.44 },
            mobile: { topPct: 0.69, heightPct: 25.75 }
          }
        },
        {
          index: "03",
          nameZh: "能力对比表与额度说明",
          nameEn: "Compare Matrix & Credits",
          layoutZh: "宽表加说明",
          layoutEn: "Matrix + Guide",
          noteZh: "详尽列出代理额度、搜索追踪与团队审批权限对比行。",
          noteEn: "Detailed feature matrix covering agent credits, AI search visibility, and approval permissions.",
          bounds: {
            desktop: { topPct: 20.58, heightPct: 38.15 },
            mobile: { topPct: 26.44, heightPct: 41.06 }
          }
        },
        {
          index: "04",
          nameZh: "常见问答与巨幅水印页脚",
          nameEn: "FAQ & Watermark Footer",
          layoutZh: "折叠加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "底部问答折叠与 CTA 卡片自然过渡至巨幅暗纹品牌水印页脚。",
          noteEn: "Rounded FAQ rows and closing callout sitting above the full-width subtle watermark footer.",
          bounds: {
            desktop: { topPct: 58.73, heightPct: 41.27 },
            mobile: { topPct: 67.5, heightPct: 32.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "paragraph-sec-01",
      index: "01",
      nameZh: "暗色透明顶栏导航",
      nameEn: "Minimal Dark Navbar",
      selector: "<header>",
      bbox: "1440 × 79px (y: 0px)",
      img: "/catalog/paragraph/sections/01-header.webp",
      noteZh: "曜石黑透明顶栏陈列星芒标识、精简导航与克制白色行动按钮。",
      noteEn: "Minimal obsidian navbar housing the starburst mark, concise nav links, and crisp monochrome actions."
    },
    {
      id: "paragraph-sec-02",
      index: "02",
      nameZh: "轻字重首屏与演示窗",
      nameEn: "Light-Weight Hero Stage",
      selector: "<section>",
      bbox: "1440 × 781px (y: 79px)",
      img: "/catalog/paragraph/sections/02-hero.webp",
      noteZh: "以纤细无衬线主标题搭配 7% 白细边编辑器演示窗，确立冷静出版美学。",
      noteEn: "Light-weight sans headline anchored above a 7%-white hairline editor preview for calm editorial precision."
    },
    {
      id: "paragraph-sec-03",
      index: "03",
      nameZh: "多代理内容矩阵卡片",
      nameEn: "Agent Templates Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2300px)",
      img: "/catalog/paragraph/sections/03-agents.webp",
      noteZh: "暗黑细描边卡片网格展示写作、校对与分发自动化代理模板。",
      noteEn: "Dark hairline-framed matrix detailing automated drafting, editing, and distribution agent templates."
    },
    {
      id: "paragraph-sec-04",
      index: "04",
      nameZh: "跨工具工作流演示窗",
      nameEn: "Workflow Integration",
      selector: "<section>",
      bbox: "1440 × 860px (y: 3530px)",
      img: "/catalog/paragraph/sections/04-workflow.webp",
      noteZh: "沉浸式模拟跨应用协作与长文排期流程，保持纯暗底低噪点层次。",
      noteEn: "Immersive workspace stage illustrating cross-tool publishing and collaborative scheduling on pure obsidian."
    },
    {
      id: "paragraph-sec-05",
      index: "05",
      nameZh: "审批流与订阅数据面板",
      nameEn: "Approvals & Metrics",
      selector: "<section>",
      bbox: "1440 × 860px (y: 5950px)",
      img: "/catalog/paragraph/sections/05-approvals.webp",
      noteZh: "集中呈现发布前审校步骤与等宽字体渲染的订阅增长指标仪表盘。",
      noteEn: "Pairs pre-publish approval gates with crisp tabular-mono subscriber analytics inside hairline frames."
    },
    {
      id: "paragraph-sec-06",
      index: "06",
      nameZh: "巨幅暗纹水印页脚",
      nameEn: "Watermark Footer",
      selector: "<footer>",
      bbox: "1440 × 721px (y: 9950px)",
      img: "/catalog/paragraph/sections/06-footer.webp",
      noteZh: "底部以多栏链接与铺满屏宽的低对比巨幅 Paragraph 暗纹字标稳重收尾。",
      noteEn: "Multi-column directory anchored by a full-width low-contrast Paragraph watermark wordmark."
    }
  ],
  measuredColors: [
    {
      roleZh: "深曜石黑主画布底板",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--brand-canvas",
      hex: "#08090B",
      share: "74.4%"
    },
    {
      roleZh: "冷板岩次级视觉区",
      roleEn: "Cool Slate Accent Panel",
      cssVar: "--brand-slate",
      hex: "#7F8C99",
      share: "11.3%"
    },
    {
      roleZh: "深炭黑抬升卡片面",
      roleEn: "Elevated Card Surface",
      cssVar: "--brand-surface",
      hex: "#141518",
      share: "8.5%"
    },
    {
      roleZh: "暗夜深灰分区过渡",
      roleEn: "Subtle Section Surface",
      cssVar: "--brand-subsurface",
      hex: "#0B0C0F",
      share: "3.6%"
    },
    {
      roleZh: "白细框与分层描边",
      roleEn: "Hairline Border Tone",
      cssVar: "--brand-border",
      hex: "#24262C",
      share: "1.7%"
    },
    {
      roleZh: "纯白高反差胶囊按钮",
      roleEn: "Solid White Pill CTA",
      cssVar: "--brand-cta-light",
      hex: "#FFFFFF",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "56px",
      weight: "350",
      lineHeight: "58.8px (1.05)",
      tracking: "-1.904px (-0.034em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 56px; font-weight: 350; line-height: 1.05; letter-spacing: -0.034em; color: #F4F4F5;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "50px",
      weight: "350",
      lineHeight: "54px (1.08)",
      tracking: "-1.7px (-0.034em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 50px; font-weight: 350; line-height: 1.08; letter-spacing: -0.034em; color: #F4F4F5;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "19px",
      weight: "600",
      lineHeight: "29.45px (1.55)",
      tracking: "-0.285px (-0.015em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 19px; font-weight: 600; line-height: 1.55; color: #F4F4F5;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28.8px (1.60)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.6; color: #A1A1AA;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白高反差演示胶囊",
      targetEn: "Solid White Demo Pill",
      radius: "999px",
      border: "0px none",
      shadow: "none",
      extra: "height: 32px · padding: 0 14px",
      cssSnippet: "height: 32px; padding: 0 14px; border-radius: 999px; background: #FFFFFF; color: #0F1115; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "深曜石细框功能面板",
      targetEn: "Obsidian Hairline Panel",
      radius: "12px",
      border: "1px solid rgba(255, 255, 255, 0.07)",
      shadow: "none",
      extra: "background: #141518",
      cssSnippet: "background: #141518; border: 1px solid rgba(255, 255, 255, 0.07); border-radius: 12px;"
    },
    {
      targetZh: "极简透明顶部导航条",
      targetEn: "Minimal Dark Top Bar",
      radius: "0px",
      border: "1px solid rgba(255, 255, 255, 0.07)",
      shadow: "none",
      extra: "height: 79px · background: transparent",
      cssSnippet: "height: 79px; background: rgba(8, 9, 11, 0.85); border-bottom: 1px solid rgba(255, 255, 255, 0.07);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白主胶囊演示按钮",
      targetEn: "Primary White Demo Pill",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#0F1115",
      hoverBg: "#E6E6EA",
      hoverBorder: "#E6E6EA",
      hoverColor: "#0F1115",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".pg-pill-cta { background: #FFFFFF; color: #0F1115; border-radius: 999px; transition: background 200ms cubic-bezier(0.4, 0, 0.2, 1); }\n.pg-pill-cta:hover { background: #E6E6EA; }"
    },
    {
      targetZh: "细框幽灵次级按钮",
      targetEn: "Outlined Ghost Secondary Button",
      restBg: "#08090B",
      restBorder: "#24262C",
      restColor: "#F4F4F5",
      hoverBg: "#1A1C21",
      hoverBorder: "#3F414A",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".pg-ghost-btn { background: #08090B; border: 1px solid #24262C; color: #F4F4F5; border-radius: 999px; transition: all 200ms ease; }\n.pg-ghost-btn:hover { background: #1A1C21; border-color: #3F414A; }"
    }
  ]
};
