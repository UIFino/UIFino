import type { CatalogScrapedData } from "@/core/design-md";

export const heartbeatChatScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.heartbeat.chat/",
      desktopImg: "/catalog/heartbeat-chat/pages/home-desktop.jpg",
      mobileImg: "/catalog/heartbeat-chat/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简轻量顶部导航栏",
          nameEn: "Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 92px，暖米纸底色上排列品牌标志、精简频道链接与带内凹高光的深炭开始按钮。",
          noteEn: "92px warm-ivory bar hosting the Heartbeat mark, clean nav links, and crisp dark bevel CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.93 },
            mobile: { topPct: 0, heightPct: 0.63 }
          }
        },
        {
          index: "02",
          nameZh: "轻字重首屏与社区肖像墙",
          nameEn: "Light-Weight Hero & Portraits",
          layoutZh: "居中加人像",
          layoutEn: "Hero + Portraits",
          noteZh: "52px Inter 300 轻字重紧排标题下方展开真实创作者竖版案例肖像与数据指标条。",
          noteEn: "52px light 300-weight Inter headline introducing authentic community leader portrait cards and trust metrics.",
          bounds: {
            desktop: { topPct: 0.93, heightPct: 13.61 },
            mobile: { topPct: 0.63, heightPct: 9.94 }
          }
        },
        {
          index: "03",
          nameZh: "工具整合与营收流程区块",
          nameEn: "Consolidation & Growth Bands",
          layoutZh: "交错图文",
          layoutEn: "Split Stages",
          noteZh: "以温暖米白与极浅灰细线框对照多标签页痛点与一站式付费会员工作流。",
          noteEn: "Warm off-white hairline cards contrasting fragmented tabs against unified membership workflows.",
          bounds: {
            desktop: { topPct: 14.54, heightPct: 29.11 },
            mobile: { topPct: 10.57, heightPct: 25.96 }
          }
        },
        {
          index: "04",
          nameZh: "暗夜对比章节与自动化",
          nameEn: "Dark Build & Automate Bands",
          layoutZh: "深色章节块",
          layoutEn: "Dark Chapters",
          noteZh: "页面中段切换至 #0A0D12 深曜石底板，突出产品自动化流程与高频运营指标。",
          noteEn: "Transitions into #0A0D12 obsidian bands highlighting automated workflows and member engagement.",
          bounds: {
            desktop: { topPct: 43.65, heightPct: 37.35 },
            mobile: { topPct: 36.53, heightPct: 44.47 }
          }
        },
        {
          index: "05",
          nameZh: "奖杯背书与巨幅字标页脚",
          nameEn: "Awards Banner & Giant Footer",
          layoutZh: "暗色加水印",
          layoutEn: "CTA + Wordmark",
          noteZh: "顶部奖项横幅衔接多列导航，底部以醒目粉心 Heartbeat 巨幅字标收尾。",
          noteEn: "Trust badges and dark directory sitemap grounded by a giant pink-heart Heartbeat footer wordmark.",
          bounds: {
            desktop: { topPct: 81, heightPct: 19 },
            mobile: { topPct: 81, heightPct: 19 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "heartbeat-chat-sec-01",
      index: "01",
      nameZh: "极简轻量顶部导航",
      nameEn: "Minimal Top Navbar",
      selector: "<header>",
      bbox: "1440 × 92px (y: 0px)",
      img: "/catalog/heartbeat-chat/sections/01-header.webp",
      noteZh: "92px 宽松暖白顶部栏，突出粉红爱心徽标与极简导航项，降低首屏压迫感。",
      noteEn: "92px airy header highlighting the pink heart wordmark and streamlined navigation links."
    },
    {
      id: "heartbeat-chat-sec-02",
      index: "02",
      nameZh: "轻字重首屏与人像卡",
      nameEn: "Hero & Leader Portraits",
      selector: "<section>",
      bbox: "1440 × 840px (y: 92px)",
      img: "/catalog/heartbeat-chat/sections/02-section.webp",
      noteZh: "轻盈衬线感大标题搭配真实社区主理人肖像横排，营造有温度的会员社群气质。",
      noteEn: "Airy display headline paired with real community leader portraits conveying human warmth."
    },
    {
      id: "heartbeat-chat-sec-03",
      index: "03",
      nameZh: "多标签整合对比说明",
      nameEn: "Tab Consolidation Band",
      selector: "<section>",
      bbox: "1440 × 641px (y: 1437px)",
      img: "/catalog/heartbeat-chat/sections/03-section.webp",
      noteZh: "以对比图示说明将聊天、课程、日历与支付整合进单一社区工作台的价值。",
      noteEn: "Comparison band illustrating consolidation of chat, courses, events, and payments into one workspace."
    },
    {
      id: "heartbeat-chat-sec-04",
      index: "04",
      nameZh: "会员增长营收三步骤",
      nameEn: "Revenue Growth Steps",
      selector: "<section>",
      bbox: "1440 × 692px (y: 2078px)",
      img: "/catalog/heartbeat-chat/sections/04-section.webp",
      noteZh: "三栏节奏拆解拉新转化、留存互动与复购增收的会员运营闭环。",
      noteEn: "Three-step sequence breaking down member onboarding, engagement rituals, and recurring revenue."
    },
    {
      id: "heartbeat-chat-sec-05",
      index: "05",
      nameZh: "一体化社区能力总览",
      nameEn: "Unified Platform Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2770px)",
      img: "/catalog/heartbeat-chat/sections/05-section.webp",
      noteZh: "模块化网格完整陈列帖子流、私信群聊、直播活动与自动化匹配功能。",
      noteEn: "Modular capability grid covering threads, direct messaging, live events, and member matchmaking."
    },
    {
      id: "heartbeat-chat-sec-06",
      index: "06",
      nameZh: "暗夜协作章节过渡带",
      nameEn: "Dark Chapter Callout",
      selector: "<section>",
      bbox: "1440 × 554px (y: 3759px)",
      img: "/catalog/heartbeat-chat/sections/06-section.webp",
      noteZh: "深曜石黑（#0A0D12）色块切换视觉张力，突出深度协作与高粘性社群体验。",
      noteEn: "Obsidian (#0A0D12) tonal break adding dramatic contrast around deep collaboration capabilities."
    }
  ],
  measuredColors: [
    {
      roleZh: "深曜石黑章节与页脚底",
      roleEn: "Obsidian Dark Chapter Bg",
      cssVar: "--brand-ink",
      hex: "#0A0D12",
      share: "28.8%"
    },
    {
      roleZh: "暖米白编辑感主画布",
      roleEn: "Warm Ivory Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#FBFAF7",
      share: "19.2%"
    },
    {
      roleZh: "浅灰细框与衬底中性色",
      roleEn: "Cool Neutral Border Grey",
      cssVar: "--brand-border",
      hex: "#E9EAEB",
      share: "16.9%"
    },
    {
      roleZh: "纯白功能演示卡片面",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "16%"
    },
    {
      roleZh: "深炭黑面板抬升层",
      roleEn: "Deep Slate Dark Surface",
      cssVar: "--brand-dark-elevated",
      hex: "#111419",
      share: "14.1%"
    },
    {
      roleZh: "暖沙次级背景过渡色",
      roleEn: "Warm Sand Tint Surface",
      cssVar: "--brand-elevated",
      hex: "#F4F3F0",
      share: "5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "52px",
      weight: "300",
      lineHeight: "57.2px (1.10)",
      tracking: "-1px (-0.019em)",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 52px; font-weight: 300; line-height: 1.1; letter-spacing: -0.019em; color: #0A0D12;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "44px",
      weight: "600",
      lineHeight: "46.2px (1.05)",
      tracking: "-0.88px (-0.02em)",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 44px; font-weight: 600; line-height: 1.05; letter-spacing: -0.02em; color: #0A0D12;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "600",
      lineHeight: "25px (1.25)",
      tracking: "-0.2px (-0.01em)",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 20px; font-weight: 600; line-height: 1.25; color: #0A0D12;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #414651;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "微内凹深炭行动按钮",
      targetEn: "Dark Bevel Primary Button",
      radius: "8px",
      border: "0px none",
      shadow: "0 1px 2px rgba(10,13,18,0.05), inset 0 -2px 0 rgba(10,13,18,0.05), inset 0 0 0 1px rgba(10,13,18,0.18)",
      extra: "height: 36px · padding: 0 16px",
      cssSnippet: "height: 36px; padding: 0 16px; border-radius: 8px; background: #0A0D12; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "暖米底细框功能展示卡",
      targetEn: "Ivory Hairline Feature Card",
      radius: "12px",
      border: "1px solid #E9EAEB",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E9EAEB; border-radius: 12px; padding: 24px;"
    },
    {
      targetZh: "极简无框品牌导航条",
      targetEn: "Borderless Brand Header",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 92px · background: transparent",
      cssSnippet: "height: 92px; background: transparent;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭主开始构建按钮",
      targetEn: "Primary Dark Build Button",
      restBg: "#0A0D12",
      restBorder: "#0A0D12",
      restColor: "#FFFFFF",
      hoverBg: "#222730",
      hoverBorder: "#222730",
      hoverColor: "#FFFFFF",
      transition: "180ms cubic-bezier(0.22, 0.61, 0.36, 1)",
      cssSnippet: ".hb-cta { background: #0A0D12; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms cubic-bezier(0.22, 0.61, 0.36, 1); }\n.hb-cta:hover { background: #222730; }"
    },
    {
      targetZh: "次级导航与页脚链接",
      targetEn: "Secondary Nav Link",
      restBg: "#FBFAF7",
      restBorder: "#E9EAEB",
      restColor: "#4B505C",
      hoverBg: "#F4F3F0",
      hoverBorder: "#D5D7DA",
      hoverColor: "#0A0D12",
      transition: "160ms ease",
      cssSnippet: ".hb-link { color: #4B505C; transition: color 160ms ease; }\n.hb-link:hover { color: #0A0D12; }"
    }
  ]
};
