import type { CatalogScrapedData } from "@/core/design-md";

export const sardineScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.sardine.ai/",
      desktopImg: "/catalog/sardine/pages/home-desktop.jpg",
      mobileImg: "/catalog/sardine/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告细条与简洁导航栏",
          nameEn: "Announcement & Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "顶部深蓝细公告条衔接白底导航栏，实测约 114px 桌面 / 98px 移动高。",
          noteEn: "Slender deep-navy news strip above a clean white header (~114px desktop / 98px mobile).",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.65 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "反金融犯罪首屏与客户墙",
          nameEn: "Fraud Defense Hero & Logos",
          layoutZh: "居中叠界面",
          layoutEn: "Hero + Console",
          noteZh: "56px 紧字距标题与深海蓝风险监测界面样机叠放，下方排列 500+ 企业徽标。",
          noteEn: "Tight-tracked 56px title paired with a deep-navy risk console preview and 500+ enterprise logos.",
          bounds: {
            desktop: { topPct: 0.65, heightPct: 10.75 },
            mobile: { topPct: 0.48, heightPct: 9.14 }
          }
        },
        {
          index: "03",
          nameZh: "全栈智能风控产品矩阵",
          nameEn: "Agentic Risk Product Suite",
          layoutZh: "分章图文区",
          layoutEn: "Product Suites",
          noteZh: "交替展现设备指纹、交易监控、AML 反洗钱与合规工单自动化界面。",
          noteEn: "Alternating chapters detailing device intelligence, transaction monitoring, AML, and case ops.",
          bounds: {
            desktop: { topPct: 11.4, heightPct: 24.72 },
            mobile: { topPct: 9.62, heightPct: 22.29 }
          }
        },
        {
          index: "04",
          nameZh: "Forrester 领导者报告背书",
          nameEn: "Forrester Leader Callout",
          layoutZh: "双栏图文卡",
          layoutEn: "Report Banner",
          noteZh: "淡雾蓝卡片突出反金融犯罪管理平台权威象限评级。",
          noteEn: "Soft ice-blue banner showcasing Forrester Wave leadership recognition.",
          bounds: {
            desktop: { topPct: 36.12, heightPct: 3.95 },
            mobile: { topPct: 31.91, heightPct: 4.55 }
          }
        },
        {
          index: "05",
          nameZh: "双角色智能运维对比卡",
          nameEn: "Agentic Risk Ops Split Cards",
          layoutZh: "双列深蓝卡",
          layoutEn: "2-Col Dark",
          noteZh: "并列对比反欺诈与合规团队两类深海蓝工作流卡片。",
          noteEn: "Side-by-side deep-navy workflow cards addressing fraud and compliance teams.",
          bounds: {
            desktop: { topPct: 40.07, heightPct: 6.1 },
            mobile: { topPct: 36.46, heightPct: 7 }
          }
        },
        {
          index: "06",
          nameZh: "实测成效与数据增长带",
          nameEn: "Customer Impact & Dataset",
          layoutZh: "深蓝指标区",
          layoutEn: "Dark Metrics",
          noteZh: "大字号 ROI 数据配合薄荷青曲线图展示实时风控拦截规模。",
          noteEn: "High-contrast impact statistics and aqua telemetry charts visualizing real-time fraud prevention.",
          bounds: {
            desktop: { topPct: 46.17, heightPct: 15.35 },
            mobile: { topPct: 43.46, heightPct: 13.51 }
          }
        },
        {
          index: "07",
          nameZh: "AI 实验室与专题资源区",
          nameEn: "Sardine AI Labs & Resources",
          layoutZh: "多列资讯卡",
          layoutEn: "Research Grid",
          noteZh: "集合 AI 实验室、行业播客与反欺诈工具目录卡片。",
          noteEn: "Curated band combining Sardine AI Labs, expert briefings, and compliance resources.",
          bounds: {
            desktop: { topPct: 61.52, heightPct: 26.48 },
            mobile: { topPct: 56.97, heightPct: 29.03 }
          }
        },
        {
          index: "08",
          nameZh: "深海午夜蓝多栏站点页脚",
          nameEn: "Midnight Navy Sitemap Footer",
          layoutZh: "深色多列格",
          layoutEn: "Navy Footer",
          noteZh: "#030F26 深蓝多栏目录配等距盾牌插画与完整版权法律链接。",
          noteEn: "#030F26 footer featuring an isometric shield mascot, directory columns, and © 2026 SardineAI Corp.",
          bounds: {
            desktop: { topPct: 88, heightPct: 12 },
            mobile: { topPct: 86, heightPct: 14 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "sd-sec-01",
      index: "01",
      nameZh: "公告细条与简洁导航栏",
      nameEn: "Announcement & Top Header",
      selector: "<header>",
      bbox: "1440 × 114px (y: 0px)",
      img: "/catalog/sardine/sections/01-header.webp",
      noteZh: "深蓝细公告条叠接清爽白底导航栏与登录行动按钮。",
      noteEn: "Slim deep-navy news bar atop a clean white navigation bar."
    },
    {
      id: "sd-sec-02",
      index: "02",
      nameZh: "反金融犯罪首屏展示",
      nameEn: "Financial Crime Hero Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 114px)",
      img: "/catalog/sardine/sections/02-div.webp",
      noteZh: "纯白底紧凑标题直连深海蓝风控实时仪表盘界面。",
      noteEn: "Tight grotesque headline anchoring straight into a dark-navy live risk dashboard."
    },
    {
      id: "sd-sec-03",
      index: "03",
      nameZh: "智能风控产品平台总览",
      nameEn: "Agentic Risk Platform Card",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1990px)",
      img: "/catalog/sardine/sections/03-div.webp",
      noteZh: "暖石细框承载风控行为图谱与设备信号交互示意。",
      noteEn: "Warm hairline frame illustrating behavioral signals and identity graph telemetry."
    },
    {
      id: "sd-sec-04",
      index: "04",
      nameZh: "Forrester 领导者评级卡",
      nameEn: "Forrester Wave Leader Card",
      selector: "<div>",
      bbox: "1440 × 689px (y: 6307px)",
      img: "/catalog/sardine/sections/04-div.webp",
      noteZh: "淡雾蓝渐变背景凸显权威机构反欺诈领域领先背书。",
      noteEn: "Soft ice-blue callout showcasing analyst recognition in financial crime management."
    },
    {
      id: "sd-sec-05",
      index: "05",
      nameZh: "双角色深蓝运维卡片",
      nameEn: "Fraud & Compliance Split Cards",
      selector: "<div>",
      bbox: "1440 × 840px (y: 6996px)",
      img: "/catalog/sardine/sections/05-div.webp",
      noteZh: "双列深海蓝卡片清晰拆解反欺诈与合规团队 AI 代理能力。",
      noteEn: "Dual deep-navy modules detailing agentic workflows for fraud and compliance teams."
    },
    {
      id: "sd-sec-06",
      index: "06",
      nameZh: "顶尖风控团队实测指标",
      nameEn: "Risk Team Impact Metrics",
      selector: "<div>",
      bbox: "1440 × 840px (y: 8060px)",
      img: "/catalog/sardine/sections/06-div.webp",
      noteZh: "深色摄影叠压 +70% / -60% / 90% 高对比业务指标。",
      noteEn: "Dramatic dark band overlaying headline fraud reduction percentages and volume stats."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白底主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--sd-canvas",
      hex: "#FFFFFF",
      share: "60.1%"
    },
    {
      roleZh: "深海午夜蓝锚定底",
      roleEn: "Midnight Navy Stage",
      cssVar: "--sd-navy",
      hex: "#042039",
      share: "12.1%"
    },
    {
      roleZh: "暖石浅灰表面色",
      roleEn: "Warm Stone Surface",
      cssVar: "--sd-surface",
      hex: "#F8F7F6",
      share: "11.1%"
    },
    {
      roleZh: "墨蓝页脚过渡底",
      roleEn: "Deep Abyss Footer",
      cssVar: "--sd-abyss",
      hex: "#030F26",
      share: "7.8%"
    },
    {
      roleZh: "柔和浅灰卡片底",
      roleEn: "Alabaster Card Fill",
      cssVar: "--sd-elevated",
      hex: "#F4F2F1",
      share: "6.1%"
    },
    {
      roleZh: "薄荷青数据微光",
      roleEn: "Aqua Mint Telemetry",
      cssVar: "--sd-mint",
      hex: "#7AE8D6",
      share: "0.5%"
    },
    {
      roleZh: "暖灰细边框线条",
      roleEn: "Warm Stone Border",
      cssVar: "--sd-border",
      hex: "#EDEBE8",
      share: "1%"
    },
    {
      roleZh: "深墨正文字主色",
      roleEn: "Primary Ink Navy",
      cssVar: "--sd-ink",
      hex: "#090C1B",
      share: "1.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "fkGroteskNeue",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "500",
      lineHeight: "58.8px (1.05)",
      tracking: "-2.8px",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.05; letter-spacing: -0.05em; color: #090C1B;"
    },
    {
      level: "H2 Section",
      detectedFamily: "fkGroteskNeue",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "500",
      lineHeight: "47.52px (1.08)",
      tracking: "-0.88px",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 44px; font-weight: 500; line-height: 1.08; letter-spacing: -0.02em; color: #090C1B;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #525D73;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深海蓝主行动按钮",
      targetEn: "Midnight Navy Primary CTA",
      radius: "8px",
      border: "0px none",
      shadow: "none",
      extra: "background: #042039 · color: #FFFFFF",
      cssSnippet:
        "padding: 10px 18px; border-radius: 8px; background: #042039; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "暖石细框风控模块卡",
      targetEn: "Warm Stone Risk Card",
      radius: "16px",
      border: "1px solid #EDEBE8",
      shadow: "none",
      extra: "background: #F8F7F6",
      cssSnippet:
        "background: #F8F7F6; border: 1px solid #EDEBE8; border-radius: 16px;"
    },
    {
      targetZh: "薄荷青暗底指标徽标",
      targetEn: "Aqua Telemetry Pill",
      radius: "6px",
      border: "0px none",
      shadow: "none",
      extra: "background: rgba(122,232,214,0.14) · color: #7AE8D6",
      cssSnippet:
        "background: rgba(122,232,214,0.14); color: #7AE8D6; border-radius: 6px; padding: 3px 8px; font-size: 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深海蓝主行动按钮",
      targetEn: "Midnight Navy Primary Button",
      restBg: "#042039",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#0B355B",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".sd-cta { background: #042039; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.sd-cta:hover { background: #0B355B; }"
    },
    {
      targetZh: "薄荷青暗底高亮按钮",
      targetEn: "Aqua Dark-Mode CTA",
      restBg: "#7AE8D6",
      restBorder: "transparent",
      restColor: "#030F26",
      hoverBg: "#9CF0E2",
      hoverBorder: "transparent",
      hoverColor: "#030F26",
      transition: "180ms ease",
      cssSnippet:
        ".sd-aqua { background: #7AE8D6; color: #030F26; border-radius: 8px; transition: background-color 180ms ease; }\n.sd-aqua:hover { background: #9CF0E2; }"
    }
  ]
};
