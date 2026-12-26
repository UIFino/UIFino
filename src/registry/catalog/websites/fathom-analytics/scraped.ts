import type { CatalogScrapedData } from "@/core/design-md";

export const fathomAnalyticsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1056px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://usefathom.com/",
      desktopImg: "/catalog/fathom-analytics/pages/home-desktop.jpg",
      mobileImg: "/catalog/fathom-analytics/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简无框单行导航栏",
          nameEn: "Borderless Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "43px 极紧凑顶栏，左侧 Fathom 标志，居中文字链接，右侧登录与试用动作。",
          noteEn: "Ultra-crisp 43px header framing the Fathom wordmark left and clean links right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.52 },
            mobile: { topPct: 0, heightPct: 0.45 }
          }
        },
        {
          index: "02",
          nameZh: "建筑感首屏与仪表盘",
          nameEn: "Sharp Hero & Dashboard UI",
          layoutZh: "居中叠层图",
          layoutEn: "Hero + App Mock",
          noteZh: "52px 紧凑深灰绿大标题配合直角浅灰按钮与满宽紫调实时数据仪表盘。",
          noteEn: "52px deep slate-green display type above a crisp violet-accented analytics dashboard.",
          bounds: {
            desktop: { topPct: 0.52, heightPct: 24.48 },
            mobile: { topPct: 0.45, heightPct: 23.55 }
          }
        },
        {
          index: "03",
          nameZh: "隐私特性与开发者接入",
          nameEn: "Privacy & Code Walkthrough",
          layoutZh: "细框网格栏",
          layoutEn: "Grid + Code",
          noteZh: "极细灰线（#DCE0DD）分隔特性卡片、代码嵌入演示与合规认证模块。",
          noteEn: "Architectural #DCE0DD hairline frames presenting speed, scripts, and GDPR compliance.",
          bounds: {
            desktop: { topPct: 25.0, heightPct: 62.0 },
            mobile: { topPct: 24.0, heightPct: 63.0 }
          }
        },
        {
          index: "04",
          nameZh: "浅灰绿多列站点页脚",
          nameEn: "Light Sage Directory Footer",
          layoutZh: "浅底五列格",
          layoutEn: "5-Col Footer",
          noteZh: "鼠尾草浅灰底（#F4F6F5）整齐收束五列导航链接与品牌标识。",
          noteEn: "Calm #F4F6F5 closing footer organizing product, compliance, and docs links.",
          bounds: {
            desktop: { topPct: 87.0, heightPct: 13.0 },
            mobile: { topPct: 87.0, heightPct: 13.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://usefathom.com/pricing",
      desktopImg: "/catalog/fathom-analytics/pages/pricing-desktop.webp",
      mobileImg: "/catalog/fathom-analytics/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简无框单行导航栏",
          nameEn: "Borderless Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持 43px 极紧凑顶栏，确保跨页切换零负担。",
          noteEn: "Consistent 43px header linking cleanly between pricing, changelog, and home.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.97 },
            mobile: { topPct: 0, heightPct: 0.84 }
          }
        },
        {
          index: "02",
          nameZh: "滑块定价与可靠性指标",
          nameEn: "Slider Tiers & 99.999% SLA",
          layoutZh: "居中滑块表",
          layoutEn: "Slider + SLA",
          noteZh: "醒目电紫 99.999% 在线率数字搭配极简直角按量阶梯定价模块。",
          noteEn: "Bold violet 99.999% uptime callout paired with crisp usage-based pricing tiers.",
          bounds: {
            desktop: { topPct: 0.97, heightPct: 79.03 },
            mobile: { topPct: 0.84, heightPct: 82.16 }
          }
        },
        {
          index: "03",
          nameZh: "浅灰绿多列站点页脚",
          nameEn: "Light Sage Directory Footer",
          layoutZh: "浅底五列格",
          layoutEn: "5-Col Footer",
          noteZh: "以鼠尾草浅灰细线收束定价问答与品牌页脚目录。",
          noteEn: "Hairline-separated #F4F6F5 footer anchoring the pricing breakdown.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 83.0, heightPct: 17.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://usefathom.com/changelog",
      desktopImg: "/catalog/fathom-analytics/pages/changelog-desktop.webp",
      mobileImg: "/catalog/fathom-analytics/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简无框单行导航栏",
          nameEn: "Borderless Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "统一 43px 极简顶栏维持高度一致性。",
          noteEn: "Unified 43px navigation bar preserving global orientation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.8 },
            mobile: { topPct: 0, heightPct: 0.6 }
          }
        },
        {
          index: "02",
          nameZh: "极简时间线迭代日志流",
          nameEn: "Minimal Release Timeline",
          layoutZh: "左日期右文",
          layoutEn: "Date + Entries",
          noteZh: "纯净白底搭配暗色截图与清晰日期索引，呈现高频透明发版历史。",
          noteEn: "Clean chronological log combining crisp screenshots and concise product notes.",
          bounds: {
            desktop: { topPct: 0.8, heightPct: 86.2 },
            mobile: { topPct: 0.6, heightPct: 88.4 }
          }
        },
        {
          index: "03",
          nameZh: "浅灰绿多列站点页脚",
          nameEn: "Light Sage Directory Footer",
          layoutZh: "浅底五列格",
          layoutEn: "5-Col Footer",
          noteZh: "底部统一采用 #F4F6F5 五列索引目录收尾。",
          noteEn: "Consistent #F4F6F5 closing directory uniting legal and docs links.",
          bounds: {
            desktop: { topPct: 87.0, heightPct: 13.0 },
            mobile: { topPct: 89.0, heightPct: 11.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "fathom-analytics-sec-01",
      index: "01",
      nameZh: "极简直角首屏与大标题",
      nameEn: "Sharp 0px Privacy Hero",
      selector: "<article>",
      bbox: "1440 × 597px (y: 0px)",
      img: "/catalog/fathom-analytics/sections/01-article.webp",
      noteZh: "52px 深松灰标题搭配 0px 直角浅灰底公告条，极度冷静克制。",
      noteEn: "52px tight slate-green title framed by crisp 0px architectural borders."
    },
    {
      id: "fathom-analytics-sec-02",
      index: "02",
      nameZh: "全幅浅紫统计仪表盘图",
      nameEn: "Light Violet Dashboard View",
      selector: "<article>",
      bbox: "1440 × 840px (y: 597px)",
      img: "/catalog/fathom-analytics/sections/02-article.webp",
      noteZh: "清晰呈现实时访问曲线、引用来源与无 Cookie 轻盈仪表盘。",
      noteEn: "High-res preview of Fathom's single-screen violet-accented analytics console."
    },
    {
      id: "fathom-analytics-sec-03",
      index: "03",
      nameZh: "极速接入三步指南标题",
      nameEn: "Getting Started Intro Band",
      selector: "<article>",
      bbox: "1440 × 620px (y: 5800px)",
      img: "/catalog/fathom-analytics/sections/03-article.webp",
      noteZh: "清爽留白衔接等宽代码嵌入说明与平台集成列表。",
      noteEn: "Minimal header framing rapid snippet installation and integration steps."
    },
    {
      id: "fathom-analytics-sec-04",
      index: "04",
      nameZh: "代码演示与隐私架构卡片",
      nameEn: "Snippet & Privacy Details",
      selector: "<article>",
      bbox: "1440 × 840px (y: 6420px)",
      img: "/catalog/fathom-analytics/sections/04-article.webp",
      noteZh: "精细 1px 边框组织开发者嵌入脚本与合规安全声明。",
      noteEn: "Crisp #DCE0DD hairline cards detailing developer setup and compliance architecture."
    },
    {
      id: "fathom-analytics-sec-05",
      index: "05",
      nameZh: "浅灰绿多列简洁页脚",
      nameEn: "Sage-Gray 5-Col Footer",
      selector: "<footer>",
      bbox: "1440 × 428px (y: 7858px)",
      img: "/catalog/fathom-analytics/sections/05-footer.webp",
      noteZh: "低饱和 #F4F6F5 浅灰绿底板整齐收敛五列文档与产品目录。",
      noteEn: "Restrained #F4F6F5 directory footer keeping brand closure crisp and calm."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "84.3%" },
    { roleZh: "鼠尾草浅灰底", roleEn: "Sage-Gray Surface", cssVar: "--brand-surface", hex: "#F4F6F5", share: "14.9%" },
    { roleZh: "极浅灰细边框底", roleEn: "Pale Border Tint", cssVar: "--brand-elevated", hex: "#ECEEED", share: "0.3%" },
    { roleZh: "品牌亮电紫强调", roleEn: "Electric Violet Accent", cssVar: "--brand-accent", hex: "#6A51EC", share: "0.2%" },
    { roleZh: "深松灰标题墨色", roleEn: "Deep Pine Ink", cssVar: "--brand-ink", hex: "#242925", share: "0.2%" },
    { roleZh: "柔和灰绿正文色", roleEn: "Muted Sage Text", cssVar: "--brand-muted", hex: "#4E5551", share: "0.1%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "52px",
      weight: "700",
      lineHeight: "49.4px (0.95)",
      tracking: "-1.3px (-0.025em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 52px; font-weight: 700; line-height: 0.95; letter-spacing: -0.025em; color: #242925;"
    },
    {
      level: "H2 Section",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "24px",
      weight: "700",
      lineHeight: "30px (1.25)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 24px; font-weight: 700; line-height: 1.25; color: #353B37;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "jb",
      freeAlternative: "JetBrains Mono",
      size: "14.4px",
      weight: "400",
      lineHeight: "25.2px (1.75)",
      tracking: "-0.4px",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14.4px; line-height: 1.75; color: #353B37;"
    },
    {
      level: "Body Copy",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "22px (1.47)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 1.47; color: #4E5551;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "0px 直角浅灰通告钮",
      targetEn: "Sharp 0px Banner CTA",
      radius: "0px",
      border: "1px solid #ECEEED",
      shadow: "none",
      extra: "height: 46px · bg: #F4F6F5 · color: #353B37",
      cssSnippet: "height: 46px; padding: 0 26px; border-radius: 0px; background: #F4F6F5; border: 1px solid #ECEEED; color: #353B37;"
    },
    {
      targetZh: "1px 细灰框文档容器",
      targetEn: "Hairline Doc Container",
      radius: "0px",
      border: "1px solid #DCE0DD",
      shadow: "none",
      extra: "bg: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DCE0DD; border-radius: 0px;"
    },
    {
      targetZh: "43px 无框简洁顶栏",
      targetEn: "Compact 43px Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 43px · bg: #FFFFFF",
      cssSnippet: "height: 43px; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电紫核心行动按钮",
      targetEn: "Electric Violet CTA",
      restBg: "#6A51EC",
      restBorder: "#6A51EC",
      restColor: "#FFFFFF",
      hoverBg: "#573FD4",
      hoverBorder: "#573FD4",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".fa-btn { background: #6A51EC; color: #FFFFFF; border-radius: 0px; transition: background-color 150ms ease; }\n.fa-btn:hover { background: #573FD4; }"
    },
    {
      targetZh: "直角灰框次级按钮",
      targetEn: "Sharp Outline Button",
      restBg: "#F4F6F5",
      restBorder: "#DCE0DD",
      restColor: "#353B37",
      hoverBg: "#ECEEED",
      hoverBorder: "#6A51EC",
      hoverColor: "#242925",
      transition: "150ms ease",
      cssSnippet: ".fa-ghost { background: #F4F6F5; border: 1px solid #DCE0DD; color: #353B37; border-radius: 0px; transition: all 150ms ease; }\n.fa-ghost:hover { border-color: #6A51EC; }"
    }
  ]
};
