import type { CatalogScrapedData } from "@/core/design-md";

export const examineScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1024px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://examine.com/",
      desktopImg: "/catalog/examine/pages/home-desktop.webp",
      mobileImg: "/catalog/examine/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白学术导航栏",
          nameEn: "Academic White Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测高 76px，左置深梅紫 Examine 字标，中嵌循证搜索框，右置简报胶囊钮与登录入口。",
          noteEn: "Measured 76px white header featuring the plum Examine wordmark, inline search input, newsletter pill, and sign-in link.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.52 },
            mobile: { topPct: 0, heightPct: 0.84 }
          }
        },
        {
          index: "02",
          nameZh: "衬线主标与循证搜索",
          nameEn: "Serif Hero & Search",
          layoutZh: "居中叠层",
          layoutEn: "Centered Hero",
          noteZh: "64px Lora 人文衬线深紫（#2F1E4E）主标搭配浅灰云底与搜索入口，树立权威无夸张的科研信任感。",
          noteEn: "64px Lora serif deep-plum (#2F1E4E) headline framed on calm cloud white establishing sober scientific credibility.",
          bounds: {
            desktop: { topPct: 1.52, heightPct: 16.48 },
            mobile: { topPct: 0.84, heightPct: 11.16 }
          }
        },
        {
          index: "03",
          nameZh: "循证检索与数据库双卡",
          nameEn: "Evidence & Database Grid",
          layoutZh: "双栏卡片组",
          layoutEn: "2-Col Cards",
          noteZh: "浅薰衣草底带（#F6F2FA）与纯白卡片交替排布研究摘要、补剂数据库与交互查验工具。",
          noteEn: "Soft lilac (#F6F2FA) chapters and bordered white cards showcasing study summaries, supplement indexes, and interaction checks.",
          bounds: {
            desktop: { topPct: 18, heightPct: 44 },
            mobile: { topPct: 12, heightPct: 37 }
          }
        },
        {
          index: "04",
          nameZh: "科研透明度与机构背书",
          nameEn: "Independent Mission Band",
          layoutZh: "对称图文带",
          layoutEn: "Split Mission",
          noteZh: "以克制数据与无赞助声明呈现独立科研立场，衔接团队介绍与用户订阅转化区。",
          noteEn: "Restrained mission section highlighting zero-sponsor independence, editorial rigor, and researcher membership.",
          bounds: {
            desktop: { topPct: 62, heightPct: 20.42 },
            mobile: { topPct: 49, heightPct: 22.97 }
          }
        },
        {
          index: "05",
          nameZh: "深梅紫全站索引页脚",
          nameEn: "Deep Plum Directory Footer",
          layoutZh: "深紫多列脚",
          layoutEn: "Plum Sitemap",
          noteZh: "实测高 879px，饱和深梅紫（#562E69）收口页脚承载研究库、指南、工具及专业版五组索引。",
          noteEn: "Measured 879px deep plum (#562E69) closing footer organizing database, guides, tools, and professional directories.",
          bounds: {
            desktop: { topPct: 82.42, heightPct: 17.58 },
            mobile: { topPct: 71.97, heightPct: 28.03 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/updates/",
      url: "https://examine.com/updates/",
      desktopImg: "/catalog/examine/pages/changelog-desktop.webp",
      mobileImg: "/catalog/examine/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局白底导航栏",
          nameEn: "Global White Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测高 76px，跨子页保持统一搜索与品牌头栏。",
          noteEn: "Measured 76px consistent top navigation bar across subpages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.44 },
            mobile: { topPct: 0, heightPct: 1.3 }
          }
        },
        {
          index: "02",
          nameZh: "深梅紫研究动态横幅",
          nameEn: "Updates Plum Banner",
          layoutZh: "全幅深色头",
          layoutEn: "Plum Page Head",
          noteZh: "深紫底板上以白色衬线大字标题点明「Latest Updates at Examine」。",
          noteEn: "Deep plum banner introducing the latest study summaries in crisp white serif type.",
          bounds: {
            desktop: { topPct: 2.44, heightPct: 10.26 },
            mobile: { topPct: 1.3, heightPct: 6.23 }
          }
        },
        {
          index: "03",
          nameZh: "按月研究摘要时间线",
          nameEn: "Study Summary Timeline",
          layoutZh: "单轴时间线",
          layoutEn: "Vertical Feed",
          noteZh: "清晰细线分隔历月新增研究摘要与更新类型徽章，方便科研读者快速溯源。",
          noteEn: "Hairline-separated chronological feed pairing dates, category pills, and concise study digest cards.",
          bounds: {
            desktop: { topPct: 12.7, heightPct: 59.04 },
            mobile: { topPct: 7.53, heightPct: 49.42 }
          }
        },
        {
          index: "04",
          nameZh: "深梅紫全站页脚",
          nameEn: "Deep Plum Footer",
          layoutZh: "深紫多列脚",
          layoutEn: "Plum Sitemap",
          noteZh: "统一 879px 深梅紫全站目录收口。",
          noteEn: "Shared 879px deep-plum directory footer.",
          bounds: {
            desktop: { topPct: 71.74, heightPct: 28.26 },
            mobile: { topPct: 56.95, heightPct: 43.05 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "补剂指南",
      titleEn: "Docs",
      path: "/guides/",
      url: "https://examine.com/guides/",
      desktopImg: "/catalog/examine/pages/docs-desktop.webp",
      mobileImg: "/catalog/examine/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局白底导航栏",
          nameEn: "Global White Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测高 76px，保持全站统一导航结构。",
          noteEn: "Measured 76px consistent header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.64 },
            mobile: { topPct: 0, heightPct: 1.11 }
          }
        },
        {
          index: "02",
          nameZh: "深紫指南专题横幅",
          nameEn: "Guides Plum Banner",
          layoutZh: "全幅深色头",
          layoutEn: "Plum Page Head",
          noteZh: "高对比深梅紫横幅呈现「Supplement Guides」专题导读。",
          noteEn: "Plum section banner framing the Supplement Guides catalog.",
          bounds: {
            desktop: { topPct: 1.64, heightPct: 7.48 },
            mobile: { topPct: 1.11, heightPct: 5.46 }
          }
        },
        {
          index: "03",
          nameZh: "双色线描补剂图鉴网格",
          nameEn: "Duotone Guides Matrix",
          layoutZh: "三列插画卡",
          layoutEn: "3-Col Card Grid",
          noteZh: "纯白底以定制紫灰双色科学线稿插画排布睡眠、运动、免疫等系统化循证指南。",
          noteEn: "Custom plum-toned scientific line illustrations organize evidence-based guides for sleep, immunity, and fitness.",
          bounds: {
            desktop: { topPct: 9.12, heightPct: 71.93 },
            mobile: { topPct: 6.57, heightPct: 56.64 }
          }
        },
        {
          index: "04",
          nameZh: "深梅紫全站页脚",
          nameEn: "Deep Plum Footer",
          layoutZh: "深紫多列脚",
          layoutEn: "Plum Sitemap",
          noteZh: "统一深梅紫多列导航页脚。",
          noteEn: "Shared deep-plum directory footer.",
          bounds: {
            desktop: { topPct: 81.05, heightPct: 18.95 },
            mobile: { topPct: 63.21, heightPct: 36.79 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login/",
      url: "https://examine.com/login/",
      desktopImg: "/catalog/examine/pages/login-desktop.webp",
      mobileImg: "/catalog/examine/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局白底导航栏",
          nameEn: "Global White Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测高 76px，登录页仍维持完整导航与搜索入口。",
          noteEn: "Measured 76px header retained on the login route.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.51 },
            mobile: { topPct: 0, heightPct: 2.06 }
          }
        },
        {
          index: "02",
          nameZh: "居中简洁登录表单",
          nameEn: "Centered Login Form",
          layoutZh: "居中单卡",
          layoutEn: "Centered Card",
          noteZh: "浅灰背景居中排布 SSO 快捷按钮、邮箱密码输入框与梅紫主登录按钮。",
          noteEn: "Focused auth panel combining institutional SSO buttons, clean input fields, and a plum Login CTA.",
          bounds: {
            desktop: { topPct: 3.51, heightPct: 55.91 },
            mobile: { topPct: 2.06, heightPct: 29.42 }
          }
        },
        {
          index: "03",
          nameZh: "深梅紫全站页脚",
          nameEn: "Deep Plum Footer",
          layoutZh: "深紫多列脚",
          layoutEn: "Plum Sitemap",
          noteZh: "复用深梅紫全站索引页脚。",
          noteEn: "Shared deep-plum directory footer.",
          bounds: {
            desktop: { topPct: 59.42, heightPct: 40.58 },
            mobile: { topPct: 31.48, heightPct: 68.52 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "header",
      index: "01",
      nameZh: "简洁学术导航条",
      nameEn: "Academic White Header",
      selector: "<header>",
      bbox: "1440 × 76px (y: 0px)",
      img: "/catalog/examine/sections/01-header.webp",
      noteZh: "76px 纯白通栏左置深梅紫 Examine 字标，右侧紧凑整合简报胶囊按钮（#EFEBF2）与会员登录。",
      noteEn: "76px crisp white header uniting the plum Examine wordmark with a soft-lilac newsletter pill (#EFEBF2) and auth links."
    },
    {
      id: "hero",
      index: "02",
      nameZh: "衬线标题循证首屏",
      nameEn: "Editorial Serif Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 76px)",
      img: "/catalog/examine/sections/02-div.webp",
      noteZh: "以 64px 常规字重 Lora 衬线主标搭配克制云灰画布，营造值得托付健康决策的学术出版质感。",
      noteEn: "Regular-weight 64px Lora serif display title set over calm cloud white conveys sober editorial research authority."
    },
    {
      id: "footer",
      index: "03",
      nameZh: "深梅紫全站索引页脚",
      nameEn: "Deep Plum Directory Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 4122px)",
      img: "/catalog/examine/sections/03-footer.webp",
      noteZh: "厚重深梅紫（#562E69）收口页脚承载高密度学术索引与独立立场宣言，首尾气质高度统一。",
      noteEn: "Rich deep plum (#562E69) closing footer presenting the comprehensive research sitemap and independence manifesto."
    }
  ],
  measuredColors: [
    { roleZh: "纯净卡片白底", roleEn: "Pure Card Surface", cssVar: "--surface", hex: "#FFFFFF", share: "40.0%" },
    { roleZh: "浅云灰主画布", roleEn: "Cloud Gray Canvas", cssVar: "--canvas", hex: "#F6F8FA", share: "27.2%" },
    { roleZh: "浅薰衣草章带", roleEn: "Soft Lilac Band", cssVar: "--lilac", hex: "#F6F2FA", share: "22.5%" },
    { roleZh: "深梅紫权威底", roleEn: "Deep Plum Footer", cssVar: "--plum-dark", hex: "#562E69", share: "9.9%" },
    { roleZh: "梅紫品牌强调", roleEn: "Brand Plum Accent", cssVar: "--accent", hex: "#5E3B76", share: "0.5%" },
    { roleZh: "科研青绿辅色", roleEn: "Clinical Teal Accent", cssVar: "--teal", hex: "#2F6F78", share: "0.5%" },
    { roleZh: "浅紫胶囊底色", roleEn: "Lilac Pill Tint", cssVar: "--pill-bg", hex: "#EFEBF2", share: "0.5%" },
    { roleZh: "证据等级琥珀", roleEn: "Evidence Amber", cssVar: "--amber", hex: "#FFC107", share: "0.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Lora",
      freeAlternative: "Lora",
      size: "64px",
      weight: "400",
      lineHeight: "70.4px (1.10)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Lora", serif; font-size: 64px; font-weight: 400; line-height: 1.1; letter-spacing: -0.01em; color: #2F1E4E;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Lora",
      freeAlternative: "Lora",
      size: "20px",
      weight: "600",
      lineHeight: "28px (1.40)",
      tracking: "0",
      cssSnippet: 'font-family: "Lora", serif; font-size: 20px; font-weight: 600; line-height: 1.4; color: #212529;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "0",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.56; color: #495057;'
    },
    {
      level: "Citation Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", monospace; font-size: 12px; font-weight: 500; line-height: 1.33; color: #5E3B76;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全局白底导航栏（76px）",
      targetEn: "Global White Header",
      radius: "0px",
      border: "1px solid #E9ECEF",
      shadow: "none",
      extra: "height: 76px · max-width: 1024px",
      cssSnippet: "height: 76px; background: #FFFFFF; border-bottom: 1px solid #E9ECEF;"
    },
    {
      targetZh: "浅紫简报胶囊按钮",
      targetEn: "Soft Lilac Newsletter Pill",
      radius: "9999px",
      border: "1px solid #C9BDD2",
      shadow: "none",
      extra: "height: 34px · padding: 0 12px · bg: #EFEBF2",
      cssSnippet: "height: 34px; padding: 0 12px; border-radius: 9999px; background: #EFEBF2; border: 1px solid #C9BDD2; color: #5E3B76;"
    },
    {
      targetZh: "循证研究索引卡片",
      targetEn: "Research Database Card",
      radius: "12px",
      border: "1px solid #E2D9EA",
      shadow: "none",
      extra: "padding: 24px · bg: #FFFFFF",
      cssSnippet: "padding: 24px; border-radius: 12px; border: 1px solid #E2D9EA; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "浅紫描边胶囊按钮",
      targetEn: "Lilac Outlined Pill CTA",
      restBg: "#EFEBF2",
      restBorder: "#C9BDD2",
      restColor: "#5E3B76",
      hoverBg: "#5E3B76",
      hoverBorder: "#5E3B76",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".ex-pill { background: #EFEBF2; border: 1px solid #C9BDD2; color: #5E3B76; border-radius: 9999px; transition: all 150ms ease; }\n.ex-pill:hover { background: #5E3B76; color: #FFFFFF; }"
    },
    {
      targetZh: "细线科研卡片条目",
      targetEn: "Bordered Research Index Card",
      restBg: "#FFFFFF",
      restBorder: "#E2D9EA",
      restColor: "#212529",
      hoverBg: "#F6F2FA",
      hoverBorder: "#5E3B76",
      hoverColor: "#2F1E4E",
      transition: "160ms ease",
      cssSnippet: ".ex-card { background: #FFFFFF; border: 1px solid #E2D9EA; transition: all 160ms ease; }\n.ex-card:hover { background: #F6F2FA; border-color: #5E3B76; }"
    }
  ]
};
