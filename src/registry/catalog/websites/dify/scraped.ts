import type { CatalogScrapedData } from "@/core/design-md";

export const difyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1312px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://dify.ai/",
      desktopImg: "/catalog/dify/pages/home-desktop.webp",
      mobileImg: "/catalog/dify/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告蓝条与白底导航栏",
          nameEn: "Blue Strip & White Navbar",
          layoutZh: "双层单行",
          layoutEn: "2-Row Topbar",
          noteZh: "高度 121px，顶部钴蓝（#0033FF）Gartner 公告带衔接纯白导航与锐利 8px 蓝按钮。",
          noteEn: "121px header pairing a #0033FF recognition bar with a crisp white navbar and blue CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.51 },
            mobile: { topPct: 0, heightPct: 1.1 }
          }
        },
        {
          index: "02",
          nameZh: "建筑感巨字首屏舞台",
          nameEn: "Architectural Giant Hero",
          layoutZh: "左字右景",
          layoutEn: "Split Hero",
          noteZh: "96px Söhne 极紧排标题辅以钴蓝高亮与右侧冷峻石材建筑切面摄影，下方接互动输入区。",
          noteEn: "96px tight Söhne headline with #0033FF accent alongside brutalist stone architecture and prompt bar.",
          bounds: {
            desktop: { topPct: 1.51, heightPct: 20.48 },
            mobile: { topPct: 1.1, heightPct: 10.3 }
          }
        },
        {
          index: "03",
          nameZh: "全球企业信任与部署方式",
          nameEn: "Enterprise Logos & Hosting",
          layoutZh: "徽标加三列",
          layoutEn: "Logos + 3-Col",
          noteZh: "黑白单色企业徽标矩阵下方以浅灰细框并排呈现 Cloud、Enterprise 与开源社区三档部署。",
          noteEn: "Monochrome customer logo grid followed by Cloud, Enterprise, and Community deployment cards.",
          bounds: {
            desktop: { topPct: 21.99, heightPct: 27.4 },
            mobile: { topPct: 11.4, heightPct: 36.09 }
          }
        },
        {
          index: "04",
          nameZh: "工作流引擎与蓝底背书",
          nameEn: "Workflow Suite & Blue Banner",
          layoutZh: "图文加通栏",
          layoutEn: "Tour + Banner",
          noteZh: "纯白分格卡片介绍工作流与知识库能力，穿插全幅钴蓝几何切面认可横幅。",
          noteEn: "Clean workflow and knowledge base cards anchored by a full-bleed #0033FF geometric banner.",
          bounds: {
            desktop: { topPct: 49.39, heightPct: 39.61 },
            mobile: { topPct: 47.49, heightPct: 41.51 }
          }
        },
        {
          index: "05",
          nameZh: "多列目录与巨幅字标页脚",
          nameEn: "Sitemap & Giant Wordmark Footer",
          layoutZh: "五列加水印",
          layoutEn: "5-Col + Mark",
          noteZh: "纯白底板上整齐收束资源与产品链接，右下角以醒目深黑 Dify 巨幅字标收尾。",
          noteEn: "Clean white directory sitemap anchored by a crisp oversized black Dify footer wordmark.",
          bounds: {
            desktop: { topPct: 89, heightPct: 11 },
            mobile: { topPct: 89, heightPct: 11 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://dify.ai/pricing",
      desktopImg: "/catalog/dify/pages/pricing-desktop.webp",
      mobileImg: "/catalog/dify/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页双层顶部导航栏",
          nameEn: "Pricing Top Navigation",
          layoutZh: "双层单行",
          layoutEn: "2-Row Topbar",
          noteZh: "高度 121px，延续首页钴蓝公告条与白底导航。",
          noteEn: "121px dual-row bar consistent with the homepage.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.37 },
            mobile: { topPct: 0, heightPct: 2.1 }
          }
        },
        {
          index: "02",
          nameZh: "暗底建筑首屏与五档套餐",
          nameEn: "Dark Hero & Five-Tier Grid",
          layoutZh: "三列加双列",
          layoutEn: "Tier Grid",
          noteZh: "建筑摄影首屏下铺开 Professional、Team、Enterprise、Sandbox 与开源社区卡片。",
          noteEn: "Architectural hero opening onto clean hairline-bordered Professional, Team, Enterprise, Sandbox, and Community plans.",
          bounds: {
            desktop: { topPct: 3.37, heightPct: 72.7 },
            mobile: { topPct: 2.1, heightPct: 80.75 }
          }
        },
        {
          index: "03",
          nameZh: "纯白目录与巨幅字标页脚",
          nameEn: "White Sitemap & Wordmark",
          layoutZh: "五列加水印",
          layoutEn: "5-Col + Mark",
          noteZh: "以简洁多列链接与大型 Dify 字标收束。",
          noteEn: "Unified white sitemap and bold Dify wordmark footer.",
          bounds: {
            desktop: { topPct: 76.07, heightPct: 23.93 },
            mobile: { topPct: 82.85, heightPct: 17.15 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "dify-sec-01",
      index: "01",
      nameZh: "钴蓝公告条与导航栏",
      nameEn: "Blue Bar & Top Navbar",
      selector: "<header>",
      bbox: "1440 × 121px (y: 0px)",
      img: "/catalog/dify/sections/01-header.webp",
      noteZh: "121px 双层顶栏，顶部钴蓝（#0033FF）Gartner 公告条衔接白底导航与蓝按钮。",
      noteEn: "121px dual-row header pairing a #0033FF Gartner banner with a crisp white navbar and blue CTA."
    },
    {
      id: "dify-sec-02",
      index: "02",
      nameZh: "建筑感巨字首屏舞台",
      nameEn: "Architectural Hero",
      selector: "<section>",
      bbox: "1440 × 839px (y: 121px)",
      img: "/catalog/dify/sections/02-hero.webp",
      noteZh: "巨字标题配钴蓝高亮与右侧冷峻石材建筑摄影，底部接对话式工作流输入框。",
      noteEn: "Giant tight-tracked headline paired with brutalist stone photography and an interactive prompt bar."
    },
    {
      id: "dify-sec-03",
      index: "03",
      nameZh: "企业信任徽标矩阵区",
      nameEn: "Enterprise Logo Wall",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1760px)",
      img: "/catalog/dify/sections/03-enterprises.webp",
      noteZh: "黑白单色企业客户徽标矩阵，以严格网格秩序呈现大规模生产信任背书。",
      noteEn: "Monochrome enterprise logo matrix arranged on a crisp architectural grid for production credibility."
    },
    {
      id: "dify-sec-04",
      index: "04",
      nameZh: "三档灵活部署方案卡",
      nameEn: "Deployment Options",
      selector: "<section>",
      bbox: "1440 × 844px (y: 2976px)",
      img: "/catalog/dify/sections/04-deploy.webp",
      noteZh: "浅灰细框并排展示 Cloud、Enterprise 与开源社区三档部署模式对比卡。",
      noteEn: "Hairline-bordered 3-column comparison of Cloud, Enterprise, and Community hosting options."
    },
    {
      id: "dify-sec-05",
      index: "05",
      nameZh: "代理工作流界面展示",
      nameEn: "Agent Workflow Suite",
      selector: "<section>",
      bbox: "1440 × 846px (y: 3954px)",
      img: "/catalog/dify/sections/05-workflow.webp",
      noteZh: "纯白分格卡片介绍工作流编排与知识库能力，穿插直观界面截屏。",
      noteEn: "Structured white feature cards highlighting agent orchestration and RAG knowledge tools."
    },
    {
      id: "dify-sec-06",
      index: "06",
      nameZh: "五列白底与字标页脚",
      nameEn: "Wordmark Site Footer",
      selector: "<footer>",
      bbox: "1440 × 860px (y: 7145px)",
      img: "/catalog/dify/sections/06-footer.webp",
      noteZh: "纯白多列目录收束全站导航与合规信息，底部辅以巨幅黑色 Dify 字标。",
      noteEn: "Clean white 5-column directory anchored by a bold oversized black Dify wordmark."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主体内容画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "65.9%"
    },
    {
      roleZh: "冷雾浅灰次级底板",
      roleEn: "Soft Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F8F7F7",
      share: "12.2%"
    },
    {
      roleZh: "暖石浅灰卡片衬底",
      roleEn: "Warm Stone Neutral",
      cssVar: "--brand-stone",
      hex: "#F6F5F2",
      share: "12.1%"
    },
    {
      roleZh: "纯正钴蓝品牌主高亮",
      roleEn: "Cobalt Blue Accent",
      cssVar: "--brand-accent",
      hex: "#0033FF",
      share: "8.8%"
    },
    {
      roleZh: "深墨蓝黑主标题墨色",
      roleEn: "Deep Ink Typography",
      cssVar: "--brand-ink",
      hex: "#010916",
      share: "0.5%"
    },
    {
      roleZh: "细线框冷灰描边色",
      roleEn: "Hairline Border Grey",
      cssVar: "--brand-border",
      hex: "#D8DADD",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Söhne",
      freeAlternative: "Plus Jakarta Sans",
      size: "96px",
      weight: "500",
      lineHeight: "80px (0.83)",
      tracking: "-2.86px (-0.03em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 84px; font-weight: 500; line-height: 0.9; letter-spacing: -0.03em; color: #010916;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Söhne",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "500",
      lineHeight: "64px (1.00)",
      tracking: "-1.54px (-0.024em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 56px; font-weight: 500; line-height: 1; letter-spacing: -0.024em; color: #010916;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Söhne",
      freeAlternative: "Inter",
      size: "32px",
      weight: "500",
      lineHeight: "35.2px (1.10)",
      tracking: "-0.77px (-0.024em)",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 28px; font-weight: 500; line-height: 1.1; letter-spacing: -0.024em; color: #010916;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Söhne Mono",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "1px (0.08em)",
      cssSnippet: "font-family: \"IBM Plex Mono\", monospace; font-size: 12px; letter-spacing: 0.08em; color: #505D72;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "钴蓝矩形主行动按钮",
      targetEn: "Cobalt Primary Action",
      radius: "8px",
      border: "0px none",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 8px; background: #0033FF; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "部署方式细框对比卡",
      targetEn: "Deployment Option Card",
      radius: "8px",
      border: "1px solid #D8DADD",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #D8DADD; border-radius: 8px; padding: 28px;"
    },
    {
      targetZh: "顶层公告带与白底导航",
      targetEn: "Announcement & Top Navbar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 121px · accent: #0033FF",
      cssSnippet: "background: #FFFFFF; border-bottom: 1px solid #F0F1F3;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝主开始按钮",
      targetEn: "Primary Cobalt CTA",
      restBg: "#0033FF",
      restBorder: "#0033FF",
      restColor: "#FFFFFF",
      hoverBg: "#0026CC",
      hoverBorder: "#0026CC",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0, 0, 0.2, 1)",
      cssSnippet: ".dify-cta { background: #0033FF; color: #FFFFFF; border-radius: 8px; transition: background-color 200ms cubic-bezier(0, 0, 0.2, 1); }\n.dify-cta:hover { background: #0026CC; }"
    },
    {
      targetZh: "次级描边幽灵按钮",
      targetEn: "Secondary Ghost Button",
      restBg: "#FFFFFF",
      restBorder: "#D8DADD",
      restColor: "#010916",
      hoverBg: "#F6F5F2",
      hoverBorder: "#0033FF",
      hoverColor: "#0033FF",
      transition: "200ms ease",
      cssSnippet: ".dify-ghost { background: #FFFFFF; border: 1px solid #D8DADD; color: #010916; border-radius: 8px; transition: all 200ms ease; }\n.dify-ghost:hover { border-color: #0033FF; color: #0033FF; }"
    }
  ]
};
