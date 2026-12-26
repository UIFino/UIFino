import type { CatalogScrapedData } from "@/core/design-md";

export const overleafScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1320px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.overleaf.com/",
      desktopImg: "/catalog/overleaf/pages/home-desktop.jpg",
      mobileImg: "/catalog/overleaf/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "LaTeX 命令首屏与编辑样机",
          nameEn: "LaTeX Hero & Live Editor",
          layoutZh: "居中加样机",
          layoutEn: "Hero + Editor",
          noteZh: "纯净白底呈现醒目等宽代码风主标“\\begin{anything}”、学术绿（#098842）胶囊注册钮与双栏论文编译预览。",
          noteEn: "Clean white stage pairing the iconic '\\begin{anything}' display, #098842 emerald sign-up pill, and split-pane LaTeX preview.",
          bounds: {
            desktop: { topPct: 0, heightPct: 21.0 },
            mobile: { topPct: 0, heightPct: 19.0 }
          }
        },
        {
          index: "02",
          nameZh: "学术特性与深绿口碑横幅",
          nameEn: "Features & Forest Quote Band",
          layoutZh: "卡片加黑带",
          layoutEn: "Cards + Quote",
          noteZh: "浅灰 #F4F5F6 卡片拆解协同编辑与版本控制，紧接深松绿（#0F271A）科研机构实名背书。",
          noteEn: "Crisp #F4F5F6 feature rows anchored by a rich #0F271A forest-green academic testimonial strip.",
          bounds: {
            desktop: { topPct: 21.0, heightPct: 31.0 },
            mobile: { topPct: 19.0, heightPct: 34.0 }
          }
        },
        {
          index: "03",
          nameZh: "模板库机构案例与注册带",
          nameEn: "Templates, Orgs & Closing CTA",
          layoutZh: "模板加机构",
          layoutEn: "Grid + Orgs",
          noteZh: "集中呈现期刊论文模板分类、高校企业案例卡片及深绿 \\begin{now} 转化尾屏。",
          noteEn: "Showcases journal template categories, university customer stories, and the closing '\\begin{now}' band.",
          bounds: {
            desktop: { topPct: 52.0, heightPct: 42.02 },
            mobile: { topPct: 53.0, heightPct: 36.68 }
          }
        },
        {
          index: "04",
          nameZh: "清爽多栏科研站点页脚",
          nameEn: "Multi-Column Academic Footer",
          layoutZh: "多列白页脚",
          layoutEn: "Clean Footer",
          noteZh: "浅灰底细线规整归类产品、模板、支持与机构版本入口。",
          noteEn: "Tidy #F4F5F6 sitemap organizing docs, templates, support, and institutional licensing.",
          bounds: {
            desktop: { topPct: 94.02, heightPct: 5.98 },
            mobile: { topPct: 89.68, heightPct: 10.32 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://www.overleaf.com/login",
      desktopImg: "/catalog/overleaf/pages/login-desktop.webp",
      mobileImg: "/catalog/overleaf/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "学术绿徽标简洁顶栏",
          nameEn: "Minimal Brand Header",
          layoutZh: "单行顶栏",
          layoutEn: "Top Header",
          noteZh: "高 114px（移动 92px），左置清晰 Overleaf 绿叶标志。",
          noteEn: "114px desktop (92px mobile) header carrying the Overleaf leaf emblem.",
          bounds: {
            desktop: { topPct: 0, heightPct: 8.15 },
            mobile: { topPct: 0, heightPct: 7.06 }
          }
        },
        {
          index: "02",
          nameZh: "ORCID / SSO 居中登录表",
          nameEn: "ORCID & SSO Auth Form",
          layoutZh: "居中登录卡",
          layoutEn: "Centered Form",
          noteZh: "提供 Google、ORCID、IEEE 与机构 SSO 一键登录及极简邮箱表单。",
          noteEn: "Centered academic auth card supporting Google, ORCID, IEEE, SSO, and email credentials.",
          bounds: {
            desktop: { topPct: 8.15, heightPct: 91.85 },
            mobile: { topPct: 7.06, heightPct: 92.94 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ol-sec-01",
      index: "01",
      nameZh: "LaTeX 命令式主标首屏",
      nameEn: "LaTeX Command Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/overleaf/sections/01-hero.webp",
      noteZh: "极富学科幽默感的 \\begin{anything} 代码标语配 #098842 翠绿主按钮。",
      noteEn: "Playful \\begin{anything} headline paired with the #098842 emerald pill button and real editor mockup."
    },
    {
      id: "ol-sec-02",
      index: "02",
      nameZh: "实时协作与排版特性区",
      nameEn: "Collaboration Features",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1800px)",
      img: "/catalog/overleaf/sections/02-features.webp",
      noteZh: "浅灰卡片清晰演示多人实时批注、历史版本回溯与公式补全。",
      noteEn: "Structured cards highlighting real-time collaboration, track changes, and seamless compilation."
    },
    {
      id: "ol-sec-03",
      index: "03",
      nameZh: "深松绿顶尖学者背书带",
      nameEn: "Forest-Green Quote Banner",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3300px)",
      img: "/catalog/overleaf/sections/03-quote.webp",
      noteZh: "沉稳 #0F271A 森林暗绿横幅承接科研人员长文赞誉。",
      noteEn: "Deep #0F271A forest band delivering calm visual contrast for verified researcher endorsements."
    },
    {
      id: "ol-sec-04",
      index: "04",
      nameZh: "学术期刊与演示模板库",
      nameEn: "Journal Template Index",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4900px)",
      img: "/catalog/overleaf/sections/04-templates.webp",
      noteZh: "整齐罗列期刊投稿、学位论文、简历与海报四大高频学术模板。",
      noteEn: "Balanced category showcase surfacing journals, theses, CVs, and conference poster templates."
    },
    {
      id: "ol-sec-05",
      index: "05",
      nameZh: "全球高校与机构案例卡",
      nameEn: "Institutional Stories",
      selector: "<section>",
      bbox: "1440 × 840px (y: 6500px)",
      img: "/catalog/overleaf/sections/05-orgs.webp",
      noteZh: "实拍校园建筑配简洁数据说明全球三千万科研用户的协作网络。",
      noteEn: "Architectural campus photography underscoring global institutional adoption."
    },
    {
      id: "ol-sec-06",
      index: "06",
      nameZh: "极简浅灰多栏底部页脚",
      nameEn: "Clean Academic Footer",
      selector: "<footer>",
      bbox: "1440 × 509px (y: 7998px)",
      img: "/catalog/overleaf/sections/06-footer.webp",
      noteZh: "清爽整洁收束全部文档、社区、定价与隐私入口。",
      noteEn: "Structured footer organizing guides, templates, institutional plans, and legal links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白编辑主画布",
      roleEn: "Pure Paper White",
      cssVar: "--ol-canvas",
      hex: "#FFFFFF",
      share: "70.7%"
    },
    {
      roleZh: "浅灰科技次表面",
      roleEn: "Cool Slate Surface",
      cssVar: "--ol-surface",
      hex: "#F4F5F6",
      share: "19.7%"
    },
    {
      roleZh: "深森墨绿背书底",
      roleEn: "Deep Forest Green",
      cssVar: "--ol-forest",
      hex: "#0F271A",
      share: "8.6%"
    },
    {
      roleZh: "学术翠绿主强调",
      roleEn: "Overleaf Emerald Accent",
      cssVar: "--ol-green",
      hex: "#098842",
      share: "0.5%"
    },
    {
      roleZh: "皇家学术蓝辅色",
      roleEn: "Scholarly Indigo Tint",
      cssVar: "--ol-blue",
      hex: "#4354A3",
      share: "0.5%"
    },
    {
      roleZh: "深石板阅读墨色",
      roleEn: "Deep Slate Ink",
      cssVar: "--ol-ink",
      hex: "#1B222C",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "Noto Sans",
      freeAlternative: "Inter",
      size: "36px",
      weight: "600",
      lineHeight: "48px (1.33)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.33; color: #1B222C;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Noto Sans",
      freeAlternative: "Inter",
      size: "30px",
      weight: "600",
      lineHeight: "45px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 30px; font-weight: 600; line-height: 1.5; color: #1B222C;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Noto Sans",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.55)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.55; color: #495365;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "DM Mono",
      freeAlternative: "IBM Plex Mono",
      size: "18px",
      weight: "500",
      lineHeight: "24px (1.33)",
      tracking: "0em",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 18px; font-weight: 500; color: #098842;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "学术翠绿胶囊主按钮",
      targetEn: "Emerald Pill Sign-Up CTA",
      radius: "999px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · bg: #098842 · ink: #FFFFFF",
      cssSnippet: "background: #098842; color: #FFFFFF; border-radius: 999px; height: 36px; padding: 0 16px; font-weight: 600;"
    },
    {
      targetZh: "浅灰特性说明卡片",
      targetEn: "Cool Slate Feature Card",
      radius: "12px",
      border: "1px solid #D6DAE1",
      shadow: "none",
      extra: "bg: #F4F5F6 · 1320px container",
      cssSnippet: "background: #F4F5F6; border: 1px solid #D6DAE1; border-radius: 12px; padding: 28px;"
    },
    {
      targetZh: "深森绿学者引言横幅",
      targetEn: "Forest Quote Banner",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "bg: #0F271A · ink: #F4F8F5",
      cssSnippet: "background: #0F271A; color: #F4F8F5; border-radius: 16px; padding: 40px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "学术翠绿胶囊按钮",
      targetEn: "Emerald Primary Pill",
      restBg: "#098842",
      restBorder: "#098842",
      restColor: "#FFFFFF",
      hoverBg: "#066A33",
      hoverBorder: "#066A33",
      hoverColor: "#FFFFFF",
      transition: "150ms ease-in-out",
      cssSnippet: ".ol-cta { background: #098842; color: #FFFFFF; border-radius: 999px; transition: background 150ms ease; }\n.ol-cta:hover { background: #066A33; }"
    },
    {
      targetZh: "等宽命令导航链接",
      targetEn: "Mono Explorer Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#098842",
      hoverBg: "#EAF6EF",
      hoverBorder: "#EAF6EF",
      hoverColor: "#066A33",
      transition: "150ms ease",
      cssSnippet: ".ol-link { color: #098842; border-radius: 6px; padding: 4px 8px; transition: all 150ms ease; }\n.ol-link:hover { background: #EAF6EF; color: #066A33; }"
    }
  ]
};
