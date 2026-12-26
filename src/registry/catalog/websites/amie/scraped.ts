import type { CatalogScrapedData } from "@/core/design-md";

export const amieScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://amie.so/",
      desktopImg: "/catalog/amie/pages/home-desktop.jpg",
      mobileImg: "/catalog/amie/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简留白顶栏",
          nameEn: "Minimal Light Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，浅灰白底（#FAFAFA）上左置品牌图标与 Features/Pricing 链接，右置 Login 与天蓝主按钮。",
          noteEn: "64px height clean #FAFAFA header pairing the clover brand mark and 2 nav links with Login and a sky-blue CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.45 },
            mobile: { topPct: 0, heightPct: 0.37 }
          }
        },
        {
          index: "02",
          nameZh: "荣誉徽章首屏与工作台实景",
          nameEn: "Hero Badges & Workspace Stage",
          layoutZh: "左文下屏",
          layoutEn: "Left Hero + UI",
          noteZh: "Product Hunt 与 App Store 徽章引出纯黑粗体大标题、天蓝/纯白双按钮、会议纪要应用全窗及客户标志墙。",
          noteEn: "Product Hunt and App Store badges lead into bold black display type, dual CTAs, full app frame, and customer logos.",
          bounds: {
            desktop: { topPct: 0.45, heightPct: 13.55 },
            mobile: { topPct: 0.37, heightPct: 16.63 }
          }
        },
        {
          index: "03",
          nameZh: "无机器人录屏与七日进阶",
          nameEn: "Bot-Free Notes & 7-Day Roadmap",
          layoutZh: "单栏图文流",
          layoutEn: "Editorial Flow",
          noteZh: "以杂志专栏式单栏长文穿插用户五星评语、刘海录屏动效窗、主流会议图标矩阵与三列七日上手卡片。",
          noteEn: "Editorial single-column narrative weaving 5-star reviews, notch recorder preview, video app icons, and 3-col 7-day cards.",
          bounds: {
            desktop: { topPct: 14.0, heightPct: 31.0 },
            mobile: { topPct: 17.0, heightPct: 28.5 }
          }
        },
        {
          index: "04",
          nameZh: "对话指令与生态集成连线",
          nameEn: "AI Chat Actions & Integrations",
          layoutZh: "图文加网格",
          layoutEn: "UI + 3-Col Grid",
          noteZh: "展示邮件草稿与任务自动化对话舞台，下方以中心图标辐射式连线图与 6 枚三列工具卡串联 HubSpot、Notion 与 Linear。",
          noteEn: "Showcases automated chat action frames above a hub-and-spoke integration diagram and 6-item 3-column connector grid.",
          bounds: {
            desktop: { topPct: 45.0, heightPct: 22.0 },
            mobile: { topPct: 45.5, heightPct: 19.0 }
          }
        },
        {
          index: "05",
          nameZh: "共享页面、日程待办与问答",
          nameEn: "Shareable Pages, Calendar & FAQ",
          layoutZh: "图文加折叠",
          layoutEn: "Features + FAQ",
          noteZh: "依次拆解自动归档共享页、日程待办排期双栏、三步上手数字徽章，最后以 7 项白卡折叠问答收束。",
          noteEn: "Covers shareable meeting pages, dual-column AI scheduling, 3 numbered onboarding steps, and a 7-item FAQ accordion.",
          bounds: {
            desktop: { topPct: 67.0, heightPct: 28.92 },
            mobile: { topPct: 64.5, heightPct: 31.3 }
          }
        },
        {
          index: "06",
          nameZh: "三栏极简文字页脚",
          nameEn: "3-Column Minimal Footer",
          layoutZh: "三列目录格",
          layoutEn: "3-Col Sitemap",
          noteZh: "顶部分割细线下排列三列无修饰纯文字导航，左下角附带删除线手趣标语与版权法律条。",
          noteEn: "Clean hairline divider above 3 unadorned sitemap columns, anchored by playful strikethrough sign-off and legal links.",
          bounds: {
            desktop: { topPct: 95.92, heightPct: 4.08 },
            mobile: { topPct: 95.8, heightPct: 4.2 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://amie.so/pricing",
      desktopImg: "/catalog/amie/pages/pricing-desktop.webp",
      mobileImg: "/catalog/amie/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简留白顶栏",
          nameEn: "Minimal Light Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，保持与首页一致的纯轻导航结构与天蓝开始按钮。",
          noteEn: "64px height lightweight top navigation bar matching the homepage.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.1 },
            mobile: { topPct: 0, heightPct: 1.4 }
          }
        },
        {
          index: "02",
          nameZh: "年付开关与双档方案卡",
          nameEn: "Billing Toggle & 2-Tier Cards",
          layoutZh: "双列定价卡",
          layoutEn: "2-Col Plan Cards",
          noteZh: "双行黑白灰标题下置翠绿年付开关与手绘弧形箭头，下方并排 Pro（$10）与 Business（$20）纯白圆角定价卡。",
          noteEn: "Two-tone display heading above a green yearly switch with hand-drawn arrow and Pro ($10) / Business ($20) white cards.",
          bounds: {
            desktop: { topPct: 2.1, heightPct: 25.9 },
            mobile: { topPct: 1.4, heightPct: 37.6 }
          }
        },
        {
          index: "03",
          nameZh: "全量权益对比矩阵",
          nameEn: "Feature Comparison Matrix",
          layoutZh: "三列对账表",
          layoutEn: "3-Col Matrix",
          noteZh: "左侧列出 14 项日历与会议纪要功能，右侧两列以极简绿色对勾与 Unlimited 标签纵向对齐。",
          noteEn: "14 calendar and AI note capabilities aligned against Pro and Business columns with crisp green checkmarks.",
          bounds: {
            desktop: { topPct: 28.0, heightPct: 32.0 },
            mobile: { topPct: 39.0, heightPct: 22.0 }
          }
        },
        {
          index: "04",
          nameZh: "常见计费问答折叠区",
          nameEn: "Pricing FAQ Accordion",
          layoutZh: "单列折叠表",
          layoutEn: "Single Accordion",
          noteZh: "居中 FAQs 标题配 7 项白底圆角细框折叠问答条，覆盖试用、隐私与会议平台兼容。",
          noteEn: "Centered FAQs heading over 7 white bordered accordion rows answering trial, privacy, and call provider questions.",
          bounds: {
            desktop: { topPct: 60.0, heightPct: 21.08 },
            mobile: { topPct: 61.0, heightPct: 24.5 }
          }
        },
        {
          index: "05",
          nameZh: "三栏极简文字页脚",
          nameEn: "3-Column Minimal Footer",
          layoutZh: "三列目录格",
          layoutEn: "3-Col Sitemap",
          noteZh: "与首页统一的 3 列简洁站点地图与底部版权信息。",
          noteEn: "Standard 3-column sitemap footer and legal strip consistent with home.",
          bounds: {
            desktop: { topPct: 81.08, heightPct: 18.92 },
            mobile: { topPct: 85.5, heightPct: 14.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "amie-sec-01",
      index: "01",
      nameZh: "荣誉首屏与会议工作台全窗",
      nameEn: "Hero Badges & App Window Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/amie/sections/01-div.webp",
      noteZh: "#FAFAFA 画布上左对齐排布荣誉徽章、高反差纯黑 Inter 粗体标题、#11A8FF 天蓝主按钮与轻投影全尺寸桌面应用界面。",
      noteEn: "Left-aligned hero over #FAFAFA pairing Product Hunt badges, bold #000000 Inter headline, #11A8FF button, and soft-shadow app window."
    },
    {
      id: "amie-sec-02",
      index: "02",
      nameZh: "三栏极简文字页脚",
      nameEn: "3-Column Editorial Footer",
      selector: "<footer>",
      bbox: "1440 × 577px (y: 13570px)",
      img: "/catalog/amie/sections/02-footer.webp",
      noteZh: "高度 577px，以 1px 浅灰线分隔主体，三列纯文字链接留白充沛，底部印有删除线趣标 Designed by the beach。",
      noteEn: "577px height footer separated by a subtle 1px divider, offering 3 airy text columns and the strikethrough 'Designed by the beach' mark."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局柔白画布底色",
      roleEn: "Global Off-White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FAFAFA",
      share: "64.8%"
    },
    {
      roleZh: "纯白卡片与应用窗",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "31.9%"
    },
    {
      roleZh: "浅灰高亮胶囊底色",
      roleEn: "Soft Gray Highlight Surface",
      cssVar: "--brand-elevated",
      hex: "#EBEBEB",
      share: "1.4%"
    },
    {
      roleZh: "天蓝品牌主行动色",
      roleEn: "Sky Blue Brand Accent",
      cssVar: "--brand-accent",
      hex: "#11A8FF",
      share: "1.2%"
    },
    {
      roleZh: "薄荷绿优惠标签底",
      roleEn: "Mint Discount Badge Fill",
      cssVar: "--brand-mint",
      hex: "#CCF4DA",
      share: "0.5%"
    },
    {
      roleZh: "纯黑主标题与按钮",
      roleEn: "Pure Black Primary Ink",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "0.1%"
    },
    {
      roleZh: "中性深灰正文墨色",
      roleEn: "Neutral Charcoal Copy",
      cssVar: "--brand-muted",
      hex: "#5C5C5C",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "56px",
      weight: "700",
      lineHeight: "62px (1.11)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 56px; font-weight: 700; line-height: 1.11; letter-spacing: -0.03em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "36px",
      weight: "700",
      lineHeight: "42px (1.17)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.17; letter-spacing: -0.025em; color: #000000;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "600",
      lineHeight: "28px (1.40)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 600; line-height: 1.4; letter-spacing: -0.01em; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "26px (1.62)",
      tracking: "-0.005em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.62; color: #5C5C5C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "天蓝主行动按钮（Get started）",
      targetEn: "Sky-Blue Primary Button",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · padding: 0 16px",
      cssSnippet: "height: 36px; padding: 0 16px; border-radius: 8px; background: #11A8FF; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "桌面应用实景展示框架",
      targetEn: "Product App Preview Window",
      radius: "16px",
      border: "1px solid rgba(0, 0, 0, 0.08)",
      shadow: "0 20px 50px rgba(0, 0, 0, 0.08)",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 16px; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.08);"
    },
    {
      targetZh: "定价卡片与折叠问答条目",
      targetEn: "Pricing Card & FAQ Row",
      radius: "12px",
      border: "1px solid rgba(0, 0, 0, 0.06)",
      shadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 12px; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "天蓝主按钮（Get started）",
      targetEn: "Sky-Blue Primary CTA",
      restBg: "#11A8FF",
      restBorder: "#11A8FF",
      restColor: "#FFFFFF",
      hoverBg: "#0295EB",
      hoverBorder: "#0295EB",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".amie-btn-primary { background: #11A8FF; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.amie-btn-primary:hover { background: #0295EB; }"
    },
    {
      targetZh: "纯白描边次按钮（Download）",
      targetEn: "Outline Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#E5E5E7",
      restColor: "#000000",
      hoverBg: "#F4F4F5",
      hoverBorder: "#D4D4D8",
      hoverColor: "#000000",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".amie-btn-secondary { background: #FFFFFF; border: 1px solid #E5E5E7; color: #000000; border-radius: 8px; transition: background-color 150ms ease; }\n.amie-btn-secondary:hover { background: #F4F4F5; }"
    },
    {
      targetZh: "实心纯黑定价选择按钮（Choose plan）",
      targetEn: "Solid Black Plan Button",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#262626",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".amie-plan-cta { background: #000000; color: #FFFFFF; border-radius: 10px; transition: background-color 150ms ease; }\n.amie-plan-cta:hover { background: #262626; }"
    }
  ]
};
