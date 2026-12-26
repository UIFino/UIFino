import type { CatalogScrapedData } from "@/core/design-md";

export const spikeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.spikenow.com/",
      desktopImg: "/catalog/spike/pages/home-desktop.jpg",
      mobileImg: "/catalog/spike/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "AI 对话式邮件首屏",
          nameEn: "AI Email Hero & App",
          layoutZh: "居中叠排",
          layoutEn: "Hero + Stage",
          noteZh: "59px 醒目粗体标题配纯白底与紫粉渐变标识，下方呈现聊天化收件箱界面。",
          noteEn: "59px bold headline paired with the violet-gradient mark above a conversational inbox UI.",
          bounds: {
            desktop: { topPct: 0, heightPct: 17.93 },
            mobile: { topPct: 0, heightPct: 12.71 }
          }
        },
        {
          index: "02",
          nameZh: "深黑对比与协作工作流",
          nameEn: "Dark Contrast & Collaboration",
          layoutZh: "紫黑节奏",
          layoutEn: "Feature Story",
          noteZh: "交替运用柔薰衣草（#F0EBFA）、冰蓝（#EBF5FF）与纯黑板块展示 Magic AI 与团队频道。",
          noteEn: "Alternates lavender, ice-blue, and stark black chapters covering Magic AI and team channels.",
          bounds: {
            desktop: { topPct: 17.93, heightPct: 36.7 },
            mobile: { topPct: 12.71, heightPct: 56.11 }
          }
        },
        {
          index: "03",
          nameZh: "收件箱效率与量化口碑",
          nameEn: "Inbox Control & Metrics",
          layoutZh: "图文加指标",
          layoutEn: "Proof + Stats",
          noteZh: "展示优先级收件箱、用户评价引用及 52% 效率提升数据。",
          noteEn: "Highlights priority inbox controls, customer quotes, and the 52% productivity stat.",
          bounds: {
            desktop: { topPct: 54.63, heightPct: 26.26 },
            mobile: { topPct: 68.82, heightPct: 18.04 }
          }
        },
        {
          index: "04",
          nameZh: "转化收尾与多列页脚",
          nameEn: "Closing CTA & Footer",
          layoutZh: "暗底页脚",
          layoutEn: "CTA + Footer",
          noteZh: "简洁转化卡片衔接多栏产品与平台下载链接。",
          noteEn: "Closing productivity callout anchored cleanly above the multi-column footer.",
          bounds: {
            desktop: { topPct: 80.89, heightPct: 19.11 },
            mobile: { topPct: 86.86, heightPct: 13.14 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.spikenow.com/pricing/",
      desktopImg: "/catalog/spike/pages/pricing-desktop.webp",
      mobileImg: "/catalog/spike/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价标题与模式切换",
          nameEn: "Pricing Masthead & Toggle",
          layoutZh: "居中标题",
          layoutEn: "Page Header",
          noteZh: "清晰区分个人邮箱与团队工作空间两种定价模式。",
          noteEn: "Clean toggle separating Email App plans from Teamspace subscriptions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 8.09 },
            mobile: { topPct: 0, heightPct: 10.72 }
          }
        },
        {
          index: "02",
          nameZh: "套餐卡片矩阵",
          nameEn: "Tier Comparison Cards",
          layoutZh: "多列定价卡",
          layoutEn: "Tier Cards",
          noteZh: "电光紫高亮推荐档位并列出 AI 额度、存储与自定义域名权益。",
          noteEn: "Violet-accented plan cards detailing AI credits, storage, and custom domain limits.",
          bounds: {
            desktop: { topPct: 8.09, heightPct: 24.6 },
            mobile: { topPct: 10.72, heightPct: 60.35 }
          }
        },
        {
          index: "03",
          nameZh: "功能细表、问答与页脚",
          nameEn: "Feature Matrix, FAQ & Footer",
          layoutZh: "对比加页脚",
          layoutEn: "Matrix + FAQ",
          noteZh: "展开完整权益对照表、常见问答与全站底部链接栏。",
          noteEn: "Full feature comparison, accordion FAQs, and global sitemap footer.",
          bounds: {
            desktop: { topPct: 32.69, heightPct: 67.31 },
            mobile: { topPct: 71.07, heightPct: 28.93 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "spike-sec-01",
      index: "01",
      nameZh: "AI 邮件首屏英雄区",
      nameEn: "AI Email Hero Section",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/spike/sections/01-header.webp",
      noteZh: "醒目粗体黑字配柔和紫白渐变背景，直观展现对话式邮件界面。",
      noteEn: "Bold black display headline over crisp white and subtle violet tint framing conversational mail."
    },
    {
      id: "spike-sec-02",
      index: "02",
      nameZh: "告别邮件过载暗色转场",
      nameEn: "Dark Contrast AI Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1505px)",
      img: "/catalog/spike/sections/02-header.webp",
      noteZh: "纯黑高反差章节强调智能摘要、AI 回复与零噪音沟通体验。",
      noteEn: "High-contrast black storytelling section introducing AI summaries and rapid replies."
    },
    {
      id: "spike-sec-03",
      index: "03",
      nameZh: "收件箱精细管控区",
      nameEn: "Inbox Management Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4586px)",
      img: "/catalog/spike/sections/03-header.webp",
      noteZh: "柔薰衣草（#F0EBFA）底面轻托优先级邮件列表与快捷操作界面。",
      noteEn: "Soft lavender (#F0EBFA) stage spotlighting priority inbox sorting and quick actions."
    },
    {
      id: "spike-sec-04",
      index: "04",
      nameZh: "团队实时频道协作",
      nameEn: "Team Channels Collaboration",
      selector: "<section>",
      bbox: "1440 × 900px (y: 3100px)",
      img: "/catalog/spike/sections/04-collab.webp",
      noteZh: "冰蓝与浅薄荷卡片区隔群聊、协同笔记与视频会议能力。",
      noteEn: "Pastel ice-blue and mint cards separating group chat, notes, and video calls."
    },
    {
      id: "spike-sec-05",
      index: "05",
      nameZh: "客户证言与效能数据",
      nameEn: "User Reviews & 52% Stat",
      selector: "<section>",
      bbox: "1440 × 900px (y: 5800px)",
      img: "/catalog/spike/sections/05-reviews.webp",
      noteZh: "结合真实用户头像引用与 52% 效率提升巨字建立信任。",
      noteEn: "Combines customer quotes with a bold 52% workplace productivity KPI."
    },
    {
      id: "spike-sec-06",
      index: "06",
      nameZh: "效率收尾与站点页脚",
      nameEn: "Closing CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 1394px (y: 7000px)",
      img: "/catalog/spike/sections/06-footer.webp",
      noteZh: "醒目暗色收尾横幅衔接清晰多栏站点地图页脚。",
      noteEn: "Striking dark closing banner leading smoothly into the multi-column footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯净白画布底",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "59.6%"
    },
    {
      roleZh: "柔雾浅灰辅助底",
      roleEn: "Soft Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F8F8F8",
      share: "9.6%"
    },
    {
      roleZh: "纯黑强对比转场区",
      roleEn: "Stark Black Contrast",
      cssVar: "--brand-elevated",
      hex: "#000000",
      share: "9.4%"
    },
    {
      roleZh: "薰衣草淡紫卡片底",
      roleEn: "Lavender Card Wash",
      cssVar: "--brand-border",
      hex: "#F0EBFA",
      share: "6.6%"
    },
    {
      roleZh: "电光紫罗兰强调色",
      roleEn: "Spike Electric Violet",
      cssVar: "--brand-accent",
      hex: "#854DFF",
      share: "0.7%"
    },
    {
      roleZh: "深墨灰正文辅助字",
      roleEn: "Neutral Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "390 hits"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "59.2px",
      weight: "700",
      lineHeight: "71.04px (1.20)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 59px; font-weight: 700; line-height: 1.2; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "700",
      lineHeight: "54.78px (1.24)",
      tracking: "-0.015em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 44px; font-weight: 700; line-height: 1.24; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Poppins",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #5C5C5C;"
    },
    {
      level: "Meta & Tag",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px (1.50)",
      tracking: "0.02em",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; line-height: 1.5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光紫实心主按钮",
      targetEn: "Primary Violet CTA",
      radius: "9999px",
      border: "none",
      shadow: "0 4px 16px rgba(106, 45, 242, 0.25)",
      extra: "height: 44px · padding: 0 22px",
      cssSnippet:
        "height: 44px; padding: 0 22px; border-radius: 9999px; background: #6A2DF2; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "粉彩分类功能卡片",
      targetEn: "Pastel Feature Card",
      radius: "20px",
      border: "1px solid #E6E0F5",
      shadow: "none",
      extra: "background: #F0EBFA · padding: 32px",
      cssSnippet:
        "background: #F0EBFA; border: 1px solid #E6E0F5; border-radius: 20px; padding: 32px;"
    },
    {
      targetZh: "会话式邮件预览窗",
      targetEn: "Chat Mail UI Frame",
      radius: "16px",
      border: "1px solid #E6E0F5",
      shadow: "0 12px 32px rgba(0, 0, 0, 0.08)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E6E0F5; border-radius: 16px; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫主操作按钮",
      targetEn: "Primary Violet Button",
      restBg: "#6A2DF2",
      restBorder: "#6A2DF2",
      restColor: "#FFFFFF",
      hoverBg: "#5721D1",
      hoverBorder: "#5721D1",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet:
        ".spike-btn { background: #6A2DF2; color: #FFFFFF; border-radius: 9999px; transition: background-color 160ms ease; }\n.spike-btn:hover { background: #5721D1; }"
    },
    {
      targetZh: "粉彩功能模块卡",
      targetEn: "Pastel Module Hover",
      restBg: "#F0EBFA",
      restBorder: "#E6E0F5",
      restColor: "#000000",
      hoverBg: "#E6DDF7",
      hoverBorder: "#854DFF",
      hoverColor: "#000000",
      transition: "180ms ease-out",
      cssSnippet:
        ".spike-card { background: #F0EBFA; border: 1px solid #E6E0F5; border-radius: 20px; transition: border-color 180ms ease-out, background-color 180ms ease-out; }\n.spike-card:hover { background: #E6DDF7; border-color: #854DFF; }"
    }
  ]
};
