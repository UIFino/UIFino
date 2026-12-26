import type { CatalogScrapedData } from "@/core/design-md";

export const plainScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-02",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.plain.com/",
      desktopImg: "/catalog/plain/pages/home-desktop.jpg",
      mobileImg: "/catalog/plain/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "三段白顶栏",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 57px，纯净白底配翠绿 P 标、五项产品导航与胶囊描边 Sign in / 深松绿 Book a demo 按钮。",
          noteEn: "Measured 57px crisp top navigation bar with brand mark, links, and pill CTAs.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.65
            },
            mobile: {
              topPct: 0,
              heightPct: 0.56
            }
          }
        },
        {
          index: "02",
          nameZh: "核心首屏与视觉焦点",
          nameEn: "Primary Hero & Visual Anchor",
          layoutZh: "叠层工作台屏",
          layoutEn: "Layered Hero UI",
          noteZh: "左侧 48px 紧距主标与深松绿双胶囊，右侧叠加暗色 CLI 终端与 Ollo 工单实景弹窗，下方接 8 企徽标 Strip。",
          noteEn: "Split hero pairing bold geometric typography with overlapping dark CLI terminal and live support thread frames.",
          bounds: {
            desktop: {
              topPct: 0.65,
              heightPct: 13.35
            },
            mobile: {
              topPct: 0.56,
              heightPct: 14.44
            }
          }
        },
        {
          index: "03",
          nameZh: "核心能力展示与交互卡片",
          nameEn: "Core Capabilities & Interactive Cards",
          layoutZh: "多代理协作",
          layoutEn: "Agent Workspace",
          noteZh: "高白留白工作台展示与 6 栏特性图标网、Sourcegraph 客户引述及 Sidekick / Customer Agent 分栏说明。",
          noteEn: "Breaks down omni-channel inbox threads, Sidekick triage, and Customer Agent automation cleanly on #FFFFFF.",
          bounds: {
            desktop: {
              topPct: 14,
              heightPct: 48
            },
            mobile: {
              topPct: 15,
              heightPct: 47
            }
          }
        },
        {
          index: "04",
          nameZh: "深度架构、生态集成与客户验证",
          nameEn: "Architecture, Ecosystem & Social Proof",
          layoutZh: "酒红证言带",
          layoutEn: "Oxblood Proof Band",
          noteZh: "整段切至深酒红（#28060E）高反差舞台展示 Vercel 视频与 n8n/Resend 指标，下接迁移效率与合规徽章。",
          noteEn: "Full-bleed #28060E oxblood proof chapter featuring Vercel, n8n, and Resend speed metrics above migration KPIs.",
          bounds: {
            desktop: {
              topPct: 62,
              heightPct: 29.38
            },
            mobile: {
              topPct: 62,
              heightPct: 26
            }
          }
        },
        {
          index: "05",
          nameZh: "底部转化收口与多列目录页脚",
          nameEn: "Closing CTA & Multi-Column Footer",
          layoutZh: "深松绿五列脚",
          layoutEn: "Forest Footer",
          noteZh: "深松绿（#193227）大字转化横幅无缝下延为五列全站地图页脚与法律条款。",
          noteEn: "Closes on a #193227 deep forest-green CTA banner seamlessly flowing into a 5-column sitemap footer.",
          bounds: {
            desktop: {
              topPct: 91.38,
              heightPct: 8.62
            },
            mobile: {
              topPct: 88,
              heightPct: 12
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "plain-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 57px (y: 0px)",
      img: "/catalog/plain/sections/01-header.webp",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 57px，纯净白底整齐排列品牌标识、导航菜单与全圆角胶囊按钮。",
      noteEn: "Measured 57px top bar organizing logo mark, navigation links, and pill CTA."
    },
    {
      id: "plain-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 57px)",
      img: "/catalog/plain/sections/02-hero.webp",
      nameZh: "叠层工作台首屏与客户徽标带",
      nameEn: "Hero Headline & Layered Workspace",
      noteZh: "左对齐紧距大标题配深松绿全圆胶囊，右侧叠放命令行终端与 Sidekick 工单卡片。",
      noteEn: "Asymmetric hero combining tight typography, forest pills, dark terminal, and Sidekick support mockup."
    },
    {
      id: "plain-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 860px (y: 1088px)",
      img: "/catalog/plain/sections/03-section.webp",
      nameZh: "团队与代理协同工单工作台特写",
      nameEn: "Unified Team & Agent Workspace Frame",
      noteZh: "双层窗口实景展现 CLI 与 Ollo 完整 工单详情、Sidekick 代理会话及 ARR 客户字段。",
      noteEn: "Dual-window workbench pairing Node CLI output with a crisp Ollo support thread details panel."
    },
    {
      id: "plain-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 860px (y: 3237px)",
      img: "/catalog/plain/sections/04-section.webp",
      nameZh: "Sidekick 自动分诊与多代理基础设施",
      nameEn: "Sidekick Triage & Agent Matrix",
      noteZh: "以轻量暖石底卡片清晰拆解日志排查、事件聚合与工作流触发条件。",
      noteEn: "Structured warm-stone mockup illustrating Slack webhook triage and autonomous workflow triggers."
    },
    {
      id: "plain-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 720px (y: 5896px)",
      img: "/catalog/plain/sections/05-pricing-tiers.webp",
      nameZh: "深酒红 Vercel 客户实证反转带",
      nameEn: "Oxblood Vercel & Migration Proof",
      noteZh: "全宽切换至 #28060E 深酒红叙事板块，突出 Vercel 解决速度提升 50% 的客户证言与指标。",
      noteEn: "High-contrast #28060E oxblood narrative band presenting Vercel support velocity gains."
    },
    {
      id: "plain-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 755px (y: 8000px)",
      img: "/catalog/plain/sections/06-footer.webp",
      nameZh: "深松绿五列目录与隐私页脚",
      nameEn: "Forest-Green 5-Col Sitemap Footer",
      noteZh: "延续深松绿品牌底色呈现五列高清晰目录以及 Privacy / Security / Terms 条款。",
      noteEn: "Deep forest-green footer housing 5 clean directory columns and compliance links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "75.4%"
    },
    {
      roleZh: "深酒红叙事板块底",
      roleEn: "Oxblood Feature Band",
      cssVar: "--brand-oxblood",
      hex: "#28060E",
      share: "9.1%"
    },
    {
      roleZh: "深松绿主按钮与暗带",
      roleEn: "Deep Forest Primary",
      cssVar: "--brand-primary",
      hex: "#193227",
      share: "8.8%"
    },
    {
      roleZh: "暖石浅灰卡片底",
      roleEn: "Warm Stone Surface",
      cssVar: "--brand-surface",
      hex: "#F7F5F3",
      share: "6.3%"
    },
    {
      roleZh: "炭松绿主文字墨色",
      roleEn: "Pine Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#252D2A",
      share: "0.2%"
    },
    {
      roleZh: "翡翠绿品牌点缀色",
      roleEn: "Emerald Signal Accent",
      cssVar: "--brand-accent",
      hex: "#1AD379",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ABC Favorit Medium",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "500",
      lineHeight: "52.8px (1.10)",
      tracking: "-1px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 48px; font-weight: 500; line-height: 1.1; letter-spacing: -1px; color: #252D2A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ABC Favorit Medium",
      freeAlternative: "Plus Jakarta Sans",
      size: "38px",
      weight: "500",
      lineHeight: "44px (1.16)",
      tracking: "-0.75px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 38px; font-weight: 500; line-height: 1.16; letter-spacing: -0.75px; color: #252D2A;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "ABC Favorit Medium",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "500",
      lineHeight: "36px (1.13)",
      tracking: "-0.9px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 32px; font-weight: 500; line-height: 1.13; letter-spacing: -0.9px; color: #252D2A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "ABC Favorit Regular",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "24px (1.33)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.33; color: #252D2A;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深松绿全圆角胶囊主按钮（BOOK A DEMO）",
      targetEn: "Forest Pill Primary CTA",
      radius: "9999px",
      border: "1px solid #193227",
      shadow: "none",
      extra: "height: 40px · uppercase · bg: #193227",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 9999px; background: #193227; color: #FFFFFF; text-transform: uppercase; font-size: 12px;"
    },
    {
      targetZh: "1px 细描边次级胶囊钮（TRY FOR FREE）",
      targetEn: "Outlined Pill Secondary CTA",
      radius: "9999px",
      border: "1px solid #193227",
      shadow: "none",
      extra: "height: 40px · bg: #FFFFFF",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 9999px; background: #FFFFFF; color: #193227; border: 1px solid #193227;"
    },
    {
      targetZh: "叠层 Sidekick 工单会话浮卡",
      targetEn: "Layered Support Thread Card",
      radius: "12px",
      border: "1px solid #E8E6E1",
      shadow: "0 20px 50px -15px rgba(10,36,20,0.14)",
      extra: "bg: #FFFFFF",
      cssSnippet: "border-radius: 12px; background: #FFFFFF; border: 1px solid #E8E6E1; box-shadow: 0 20px 50px -15px rgba(10,36,20,0.14);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深松绿胶囊主钮",
      targetEn: "Forest Primary Pill",
      restBg: "#193227",
      restBorder: "#193227",
      restColor: "#FFFFFF",
      hoverBg: "#1B6646",
      hoverBorder: "#1B6646",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".plain-cta { background: #193227; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.plain-cta:hover { background: #1B6646; }"
    },
    {
      targetZh: "白底描边次级钮",
      targetEn: "Outlined Secondary Pill",
      restBg: "#FFFFFF",
      restBorder: "#193227",
      restColor: "#193227",
      hoverBg: "#F7F5F3",
      hoverBorder: "#193227",
      hoverColor: "#0A2414",
      transition: "150ms ease",
      cssSnippet: ".plain-outline { background: #FFFFFF; color: #193227; border: 1px solid #193227; border-radius: 9999px; }\n.plain-outline:hover { background: #F7F5F3; }"
    }
  ]
};
