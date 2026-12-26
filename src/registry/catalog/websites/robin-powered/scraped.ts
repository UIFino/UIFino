import type { CatalogScrapedData } from "@/core/design-md";

export const robinPoweredScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1168px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://robinpowered.com/",
      desktopImg: "/catalog/robin-powered/pages/home-desktop.webp",
      mobileImg: "/catalog/robin-powered/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深酒红简洁单行顶栏",
          nameEn: "Deep Berry Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "约 72px 深酒红（#550331）导航栏，左侧白色 Robin 字标，右侧登录与亮白预约演示按钮。",
          noteEn: "72px berry-plum (#550331) header anchoring the Robin logo left and crisp demo CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.99 },
            mobile: { topPct: 0, heightPct: 0.82 }
          }
        },
        {
          index: "02",
          nameZh: "酒红飘带首屏与工作台",
          nameEn: "Berry Hero & Office UI",
          layoutZh: "居中叠层图",
          layoutEn: "Hero + App Mock",
          noteZh: "深酒红背景搭配粉白弧形飘带与混合办公工位预订界面，下方接暖米白单色客户标志条。",
          noteEn: "Rich #550331 hero framed by curved ribbon vectors above a live desk-booking workspace preview.",
          bounds: {
            desktop: { topPct: 0.99, heightPct: 12.51 },
            mobile: { topPct: 0.82, heightPct: 11.18 }
          }
        },
        {
          index: "03",
          nameZh: "工位调度与实拍证言带",
          nameEn: "Desk Scheduling & Proof",
          layoutZh: "图文加证言",
          layoutEn: "Features + Proof",
          noteZh: "纯白与深酒红交替排布资源预约、办公地图、真实团队证言卡片与楼层规划示意。",
          noteEn: "Alternating white and deep-berry sections detailing desk booking, floor maps, and team testimonials.",
          bounds: {
            desktop: { topPct: 13.5, heightPct: 49.0 },
            mobile: { topPct: 12.0, heightPct: 50.0 }
          }
        },
        {
          index: "04",
          nameZh: "FAQ 问答与精选洞察",
          nameEn: "FAQs & Workplace Insights",
          layoutZh: "问答加三列",
          layoutEn: "FAQs + Articles",
          noteZh: "折叠式常见问题衔接三列混合办公洞察文章卡片与行动引导横幅。",
          noteEn: "Hairline-ruled FAQ accordion leading into three editorial workplace insight cards.",
          bounds: {
            desktop: { topPct: 62.5, heightPct: 24.5 },
            mobile: { topPct: 62.0, heightPct: 22.0 }
          }
        },
        {
          index: "05",
          nameZh: "深酒红多列站点页脚",
          nameEn: "Deep Berry Directory Footer",
          layoutZh: "暗底五列格",
          layoutEn: "5-Col Dark Foot",
          noteZh: "首尾呼应的深酒红（#550331）底板整齐收敛五列导航目录、社媒徽标与隐私条款。",
          noteEn: "Full-bleed #550331 footer uniting 5 link columns, social icons, and enterprise disclosures.",
          bounds: {
            desktop: { topPct: 87.0, heightPct: 13.0 },
            mobile: { topPct: 84.0, heightPct: 16.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "指南文档",
      titleEn: "Guides",
      path: "/guides",
      url: "https://robinpowered.com/guides",
      desktopImg: "/catalog/robin-powered/pages/docs-desktop.webp",
      mobileImg: "/catalog/robin-powered/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "亮白简洁导航顶栏",
          nameEn: "Light Guides Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "指南页维持 72px 单行导航栏，清晰链接各产品模块与演示入口。",
          noteEn: "Consistent 72px top navbar linking smoothly back to core platform pages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.13 },
            mobile: { topPct: 0, heightPct: 1.16 }
          }
        },
        {
          index: "02",
          nameZh: "指南头图与三列卡片墙",
          nameEn: "Guides Hero & Card Grid",
          layoutZh: "三列图文卡",
          layoutEn: "3-Col Card Grid",
          noteZh: "纯净白画布整齐排布混合办公、空间规划与运营管理深度指南卡片。",
          noteEn: "Clean white directory grid organizing hybrid-work playbooks and space-planning guides.",
          bounds: {
            desktop: { topPct: 2.13, heightPct: 68.87 },
            mobile: { topPct: 1.16, heightPct: 73.84 }
          }
        },
        {
          index: "03",
          nameZh: "酒红转化带与多列页脚",
          nameEn: "Berry CTA & Footer Grid",
          layoutZh: "暗底五列格",
          layoutEn: "CTA + Footer",
          noteZh: "弧形飘带转化横幅无缝衔接深酒红多列品牌页脚。",
          noteEn: "Ribbon-accented closing banner flowing into the unified #550331 footer.",
          bounds: {
            desktop: { topPct: 71.0, heightPct: 29.0 },
            mobile: { topPct: 75.0, heightPct: 25.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "robin-powered-sec-01",
      index: "01",
      nameZh: "深酒红混合办公首屏舞台",
      nameEn: "Berry Hybrid Office Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/robin-powered/sections/01-footer.webp",
      noteZh: "高辨识度 #550331 深酒红背景配柔和弧形曲线与实时工位预订控制台截图。",
      noteEn: "Distinctive #550331 berry-plum stage framing live office-booking UI and fluid ribbons."
    },
    {
      id: "robin-powered-sec-02",
      index: "02",
      nameZh: "工位预订与一体化功能带",
      nameEn: "All-In-One Booking Stage",
      selector: "<section>",
      bbox: "1440 × 1015px (y: 979px)",
      img: "/catalog/robin-powered/sections/03-platform.webp",
      noteZh: "纯白底面配淡蓝微卡（#E9F1F9）与简洁标签展示会议室、工位与访客调度。",
      noteEn: "Crisp white band with subtle #E9F1F9 accents unpacking desk, room, and visitor tools."
    },
    {
      id: "robin-powered-sec-03",
      index: "03",
      nameZh: "深酒红客户实名证言卡片",
      nameEn: "Berry Customer Testimonials",
      selector: "<section>",
      bbox: "1440 × 834px (y: 2648px)",
      img: "/catalog/robin-powered/sections/04-testimonials.webp",
      noteZh: "深酒红底板托举高对比纯净白评价卡，增强中大型行政采购信任度。",
      noteEn: "High-contrast white review cards over #550331 showcasing real enterprise teams."
    },
    {
      id: "robin-powered-sec-04",
      index: "04",
      nameZh: "办公管理常见手风琴问答",
      nameEn: "Workplace FAQ Accordion",
      selector: "<section>",
      bbox: "1440 × 834px (y: 4535px)",
      img: "/catalog/robin-powered/sections/05-faq.webp",
      noteZh: "极简灰线（#E8E7E8）分隔问答条目，保持高扫描效率与清爽留白。",
      noteEn: "Clean hairline-ruled FAQ rows optimizing readability without visual clutter."
    },
    {
      id: "robin-powered-sec-05",
      index: "05",
      nameZh: "深酒红五列品牌目录页脚",
      nameEn: "Berry 5-Col Brand Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 6416px)",
      img: "/catalog/robin-powered/sections/02-footer.webp",
      noteZh: "整幅深酒红底板整齐收束于五列链接导航与企业版权声明。",
      noteEn: "Full-bleed #550331 closing directory balancing navigation density and contrast."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "50.9%" },
    { roleZh: "深酒红首尾主底", roleEn: "Deep Berry Dark Base", cssVar: "--brand-dark", hex: "#550331", share: "24.4%" },
    { roleZh: "暖米白辅助背景", roleEn: "Warm Paper Surface", cssVar: "--brand-surface", hex: "#FBFAF9", share: "23.6%" },
    { roleZh: "柔雾冰蓝微底面", roleEn: "Pale Ice-Blue Wash", cssVar: "--brand-ice", hex: "#E9F1F9", share: "0.9%" },
    { roleZh: "天青蓝互动强调", roleEn: "Signal Blue Accent", cssVar: "--brand-accent", hex: "#2774C1", share: "0.1%" },
    { roleZh: "浅玫瑰粉辅助字", roleEn: "Dusty Rose Tint", cssVar: "--brand-rose", hex: "#DBBACD", share: "0.1%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Brownllweb",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "500",
      lineHeight: "58.8px (1.05)",
      tracking: "-1.5px (-0.027em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.05; letter-spacing: -0.027em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Brownllweb",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "500",
      lineHeight: "41.4px (1.15)",
      tracking: "-0.8px (-0.022em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 500; line-height: 1.15; letter-spacing: -0.022em; color: #1F151B;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Brownllweb",
      freeAlternative: "DM Sans",
      size: "20px",
      weight: "700",
      lineHeight: "25.5px (1.27)",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 20px; font-weight: 700; line-height: 1.27; color: #1F151B;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Brownllweb",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #71666D;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "亮蔚蓝互动主按钮",
      targetEn: "Signal Blue Button",
      radius: "6px",
      border: "1px solid #2774C1",
      shadow: "none",
      extra: "height: 44px · bg: #2774C1 · color: #FFFFFF",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 6px; background: #2774C1; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "极简灰框证言卡片",
      targetEn: "Clean Review Card",
      radius: "12px",
      border: "1px solid #E8E7E8",
      shadow: "none",
      extra: "bg: #FFFFFF / #FBFAF9",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E8E7E8; border-radius: 12px;"
    },
    {
      targetZh: "深酒红全幅色带",
      targetEn: "Deep Berry Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "bg: #550331 · color: #FFFFFF",
      cssSnippet: "background: #550331; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "天青蓝行动主按钮",
      targetEn: "Primary Blue CTA",
      restBg: "#2774C1",
      restBorder: "#2774C1",
      restColor: "#FFFFFF",
      hoverBg: "#1F5EA0",
      hoverBorder: "#1F5EA0",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".rb-btn { background: #2774C1; color: #FFFFFF; border-radius: 6px; transition: background-color 180ms ease; }\n.rb-btn:hover { background: #1F5EA0; }"
    },
    {
      targetZh: "浅框指南与问答卡",
      targetEn: "Hairline Guide Card",
      restBg: "#FFFFFF",
      restBorder: "#E8E7E8",
      restColor: "#1F151B",
      hoverBg: "#E9F1F9",
      hoverBorder: "#2774C1",
      hoverColor: "#1F151B",
      transition: "180ms ease",
      cssSnippet: ".rb-card { background: #FFFFFF; border: 1px solid #E8E7E8; border-radius: 12px; transition: all 180ms ease; }\n.rb-card:hover { background: #E9F1F9; border-color: #2774C1; }"
    }
  ]
};
