import type { CatalogScrapedData } from "@/core/design-md";

export const lmstudioScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://lmstudio.ai/",
      desktopImg: "/catalog/lmstudio/pages/home-desktop.webp",
      mobileImg: "/catalog/lmstudio/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白顶部导航栏",
          nameEn: "Minimal White Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "约 109px 高（含微细间距与 69px 导航栏），右侧配备浅灰 16px 圆角 Create account 按钮。",
          noteEn: "Crisp transparent header linking docs, pricing, and the 16px Create account pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.84 },
            mobile: { topPct: 0, heightPct: 1.97 }
          }
        },
        {
          index: "02",
          nameZh: "桌面智能体主视窗首屏",
          nameEn: "Desktop Agent Hero",
          layoutZh: "居中叠界面",
          layoutEn: "Hero + App UI",
          noteZh: "64px 紧凑标题下方嵌入自然风景壁纸上的 Bionic 桌面端窗口样机。",
          noteEn: "Tight 64px headline framing the native Bionic desktop app preview over scenic wallpaper.",
          bounds: {
            desktop: { topPct: 1.84, heightPct: 21.01 },
            mobile: { topPct: 1.97, heightPct: 21.86 }
          }
        },
        {
          index: "03",
          nameZh: "核心宣言过渡标语",
          nameEn: "Editorial Manifesto",
          layoutZh: "单列大标题",
          layoutEn: "Centered Type",
          noteZh: "纯净白底大留白突出 Agentic power 主题声明。",
          noteEn: "Generous white space isolating the two-line product manifesto headline.",
          bounds: {
            desktop: { topPct: 22.85, heightPct: 7.23 },
            mobile: { topPct: 23.83, heightPct: 5.25 }
          }
        },
        {
          index: "04",
          nameZh: "极光渐变能力故事卡",
          nameEn: "Aurora Feature Cards",
          layoutZh: "左右交替卡",
          layoutEn: "Alternating",
          noteZh: "四章分别配绿松石、洋红、靛蓝与深空光晕展示文档工作流、语音转写与本地运行。",
          noteEn: "Four alternating showcase cards highlighting coding, voice transcription, local inference, and open models.",
          bounds: {
            desktop: { topPct: 30.08, heightPct: 50.84 },
            mobile: { topPct: 29.08, heightPct: 47.0 }
          }
        },
        {
          index: "05",
          nameZh: "底部下载召唤与页脚",
          nameEn: "Download CTA & Foot",
          layoutZh: "召唤接多栏",
          layoutEn: "CTA + Footer",
          noteZh: "居中靛紫下载按钮衔接到极简白底多栏文档与社区页脚。",
          noteEn: "Centered indigo download callout above the clean multi-column white sitemap footer.",
          bounds: {
            desktop: { topPct: 80.92, heightPct: 19.08 },
            mobile: { topPct: 76.08, heightPct: 23.92 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://lmstudio.ai/pricing",
      desktopImg: "/catalog/lmstudio/pages/pricing-desktop.webp",
      mobileImg: "/catalog/lmstudio/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白顶部导航栏",
          nameEn: "Minimal White Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持全站统一的轻量白底导航。",
          noteEn: "Consistent minimal white header matching the home route.",
          bounds: {
            desktop: { topPct: 0, heightPct: 5.42 },
            mobile: { topPct: 0, heightPct: 3.33 }
          }
        },
        {
          index: "02",
          nameZh: "定价页标题与档位卡",
          nameEn: "Pricing Plans Grid",
          layoutZh: "三列卡片格",
          layoutEn: "3-Col Tiers",
          noteZh: "桌面端并列 Free ($0)、Bionic+ ($20) 与 Pro ($100) 三卡；移动端纵向展开。",
          noteEn: "Clean Free, Bionic+, and Pro plan cards stacking vertically on mobile.",
          bounds: {
            desktop: { topPct: 5.42, heightPct: 44.68 },
            mobile: { topPct: 3.33, heightPct: 46.29 }
          }
        },
        {
          index: "03",
          nameZh: "常见问答与白底页脚",
          nameEn: "FAQ & Light Footer",
          layoutZh: "问答接页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "细线分隔问答条目后干净收束于统一页脚。",
          noteEn: "Hairline-separated pricing FAQs flowing into the clean white footer.",
          bounds: {
            desktop: { topPct: 50.1, heightPct: 49.9 },
            mobile: { topPct: 49.62, heightPct: 50.38 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://lmstudio.ai/changelog",
      desktopImg: "/catalog/lmstudio/pages/changelog-desktop.webp",
      mobileImg: "/catalog/lmstudio/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白顶部导航栏",
          nameEn: "Minimal White Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "沿用统一导航锚点。",
          noteEn: "Consistent minimal white navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 6.21 },
            mobile: { topPct: 0, heightPct: 2.34 }
          }
        },
        {
          index: "02",
          nameZh: "版本时间线更新条目",
          nameEn: "Release Timeline Feed",
          layoutZh: "单列时间线",
          layoutEn: "Release Feed",
          noteZh: "按时间倒序陈列 Bionic 1.2.x 更新摘要与细线分隔。",
          noteEn: "Chronological release log detailing Bionic updates separated by hairline rules.",
          bounds: {
            desktop: { topPct: 6.21, heightPct: 71.81 },
            mobile: { topPct: 2.34, heightPct: 87.66 }
          }
        },
        {
          index: "03",
          nameZh: "简洁白底多栏页脚",
          nameEn: "Light Sitemap Footer",
          layoutZh: "浅色多列格",
          layoutEn: "Light Footer",
          noteZh: "完整保留产品与社区入口。",
          noteEn: "Minimal white footer completing the changelog route.",
          bounds: {
            desktop: { topPct: 78.02, heightPct: 21.98 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://lmstudio.ai/docs",
      desktopImg: "/catalog/lmstudio/pages/docs-desktop.webp",
      mobileImg: "/catalog/lmstudio/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶部导航栏",
          nameEn: "Docs Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "轻量白底文档顶栏集成检索入口与主站返回链接。",
          noteEn: "Compact white docs navbar housing search and home navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.8 },
            mobile: { topPct: 0, heightPct: 2.06 }
          }
        },
        {
          index: "02",
          nameZh: "三栏开发文档正文",
          nameEn: "Docs Main Content",
          layoutZh: "三栏文档壳",
          layoutEn: "3-Col Docs",
          noteZh: "左侧目录树、居中高可读正文与右侧大纲索引；移动端自动折叠为单列阅读流。",
          noteEn: "Three-column docs shell with sidebar tree, readable body, and outline TOC.",
          bounds: {
            desktop: { topPct: 2.8, heightPct: 85.2 },
            mobile: { topPct: 2.06, heightPct: 87.94 }
          }
        },
        {
          index: "03",
          nameZh: "底部分页与反馈",
          nameEn: "Docs Footer",
          layoutZh: "精简版权栏",
          layoutEn: "Docs Footer",
          noteZh: "收敛翻页链接、编辑反馈与文档版权声明。",
          noteEn: "Compact docs footer carrying next/prev navigation and links.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lms-sec-01",
      index: "01",
      nameZh: "极简纯白顶部导航栏",
      nameEn: "Minimal White Header",
      selector: "<header>",
      bbox: "1440 × 109px (y: 0px)",
      img: "/catalog/lmstudio/sections/01-header.webp",
      noteZh: "清爽无边线白底顶栏搭配 16px 圆角创建账号胶囊。",
      noteEn: "Borderless white header featuring navigation and the 16px account pill."
    },
    {
      id: "lms-sec-02",
      index: "02",
      nameZh: "桌面智能体主视窗首屏",
      nameEn: "Bionic Desktop Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 109px)",
      img: "/catalog/lmstudio/sections/02-section.webp",
      noteZh: "大留白上托起 64px 紧凑标题与实景壁纸上的桌面应用界面。",
      noteEn: "Tight 64px headline anchored above the framed desktop app showcase."
    },
    {
      id: "lms-sec-03",
      index: "03",
      nameZh: "居中产品宣言标语",
      nameEn: "Manifesto Headline Band",
      selector: "<section>",
      bbox: "1440 × 428px (y: 1352px)",
      img: "/catalog/lmstudio/sections/03-section.webp",
      noteZh: "纯净白底仅保留克制双行标语建立呼吸节奏。",
      noteEn: "Minimal white divider highlighting a crisp two-line product statement."
    },
    {
      id: "lms-sec-04",
      index: "04",
      nameZh: "工作与代码智能体卡片",
      nameEn: "Work & Code Feature Card",
      selector: "<article>",
      bbox: "1440 × 740px (y: 1780px)",
      img: "/catalog/lmstudio/sections/04-article.webp",
      noteZh: "翡翠绿至靛蓝柔光框承载多模态文档与代码协作演示。",
      noteEn: "Emerald-to-indigo aurora frame presenting document and coding workflows."
    },
    {
      id: "lms-sec-05",
      index: "05",
      nameZh: "实时语音转写功能展板",
      nameEn: "Voice Transcription Card",
      selector: "<article>",
      bbox: "1440 × 740px (y: 2520px)",
      img: "/catalog/lmstudio/sections/05-article.webp",
      noteZh: "洋红至紫光晕衬托端侧实时语音转录体验。",
      noteEn: "Magenta-to-violet gradient card showcasing on-device voice transcription."
    },
    {
      id: "lms-sec-06",
      index: "06",
      nameZh: "原生本地化模型卡片",
      nameEn: "Natively Local Card",
      selector: "<article>",
      bbox: "1440 × 740px (y: 3260px)",
      img: "/catalog/lmstudio/sections/06-article.webp",
      noteZh: "强调零云端隐私泄漏的本地模型推理能力。",
      noteEn: "Clean spotlight emphasizing private, zero-cloud local model execution."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白底主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--lms-canvas",
      hex: "#FFFFFF",
      share: "94.7%"
    },
    {
      roleZh: "极浅灰次级表面",
      roleEn: "Soft Surface Tint",
      cssVar: "--lms-surface",
      hex: "#FAFAFA",
      share: "4.5%"
    },
    {
      roleZh: "靛紫核心强调色",
      roleEn: "Indigo Primary Accent",
      cssVar: "--lms-indigo",
      hex: "#4338CA",
      share: "0.5%"
    },
    {
      roleZh: "深墨标题主文字",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--lms-ink",
      hex: "#0A0A0A",
      share: "36 nodes"
    },
    {
      roleZh: "正文说明次墨色",
      roleEn: "Muted Prose Ink",
      cssVar: "--lms-muted",
      hex: "#525252",
      share: "13 nodes"
    },
    {
      roleZh: "1px 细灰结构边框",
      roleEn: "Hairline Border",
      cssVar: "--lms-border",
      hex: "#E5E5E5",
      share: "5 nodes"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "64px",
      weight: "500",
      lineHeight: "67.84px (1.06)",
      tracking: "-1.28px",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1.06; letter-spacing: -1.28px; color: #0A0A0A;'
    },
    {
      level: "H2 Section",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "48px",
      weight: "500",
      lineHeight: "48px (1.00)",
      tracking: "-0.96px",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1; letter-spacing: -0.96px; color: #0A0A0A;'
    },
    {
      level: "Body Copy",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "-0.18px",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; color: #525252;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "21px (1.50)",
      tracking: "normal",
      cssSnippet:
        'font-family: "JetBrains Mono", monospace; font-size: 14px; font-weight: 400; line-height: 1.5; color: #0A0A0A;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "浅灰胶囊账号按钮",
      targetEn: "Account Utility Pill",
      radius: "16px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "height: 32px · padding: 0 16px · bg: #F5F5F5",
      cssSnippet:
        "height: 32px; padding: 0 16px; border-radius: 16px; background: #F5F5F5; border: 1px solid #E5E5E5; color: #000000;"
    },
    {
      targetZh: "极简顶部导航栏",
      targetEn: "Top Header Bar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 69px · background: transparent",
      cssSnippet: "height: 69px; background: transparent;"
    },
    {
      targetZh: "极光渐变功能展示卡",
      targetEn: "Aurora Showcase Frame",
      radius: "24px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "max-width: 1280px · background: #FFFFFF",
      cssSnippet:
        "max-width: 1280px; border-radius: 24px; border: 1px solid #E5E5E5; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "浅灰胶囊账号按钮",
      targetEn: "Account Pill Button",
      restBg: "#F5F5F5",
      restBorder: "#E5E5E5",
      restColor: "#000000",
      hoverBg: "#EAEAEA",
      hoverBorder: "#D4D4D4",
      hoverColor: "#000000",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".lms-pill { background: #F5F5F5; border: 1px solid #E5E5E5; border-radius: 16px; transition: opacity 150ms ease; }\n.lms-pill:hover { opacity: 0.85; }"
    },
    {
      targetZh: "靛紫推荐定价边框卡",
      targetEn: "Indigo Plan Card",
      restBg: "#FFFFFF",
      restBorder: "#4338CA",
      restColor: "#0A0A0A",
      hoverBg: "#FAFAFA",
      hoverBorder: "#3730A3",
      hoverColor: "#0A0A0A",
      transition: "150ms ease",
      cssSnippet:
        ".lms-plan { background: #FFFFFF; border: 1px solid #4338CA; border-radius: 16px; }\n.lms-plan:hover { background: #FAFAFA; }"
    }
  ]
};
