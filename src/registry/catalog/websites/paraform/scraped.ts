import type { CatalogScrapedData } from "@/core/design-md";

export const paraformScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1312px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.paraform.com/",
      desktopImg: "/catalog/paraform/pages/home-desktop.webp",
      mobileImg: "/catalog/paraform/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深墨透明公告与顶栏",
          nameEn: "Dark Banner & Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "约 106px 顶部结构整合浅公告条与通透导航栏，左侧 Paraform 标志，右侧登录与体验入口。",
          noteEn: "106px combined announcement strip and transparent header holding the Paraform mark and crisp actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.32 },
            mobile: { topPct: 0, heightPct: 0.72 }
          }
        },
        {
          index: "02",
          nameZh: "纪实摄影衬线首屏带",
          nameEn: "Editorial Photo Serif Hero",
          layoutZh: "满幅摄影首",
          layoutEn: "Full-Bleed Hero",
          noteZh: "50px 人文衬线白字标题叠于纪实办公室暗调摄影之上，下方无缝衔接淡薄荷灰白画布。",
          noteEn: "50px crisp serif headline layered over moody studio photography above a calm #F5F8F6 canvas.",
          bounds: {
            desktop: { topPct: 1.32, heightPct: 10.68 },
            mobile: { topPct: 0.72, heightPct: 9.28 }
          }
        },
        {
          index: "03",
          nameZh: "专家网络与指标证言区",
          nameEn: "Recruiter Network & Proof",
          layoutZh: "指标加图文",
          layoutEn: "KPI + Stories",
          noteZh: "浅灰绿底面依次展现 10k+ / 70% / 98% 核心招聘数据、三列实拍证言及产品能力演示。",
          noteEn: "Calm #F5F8F6 bands organizing 10k+/70%/98% recruiting KPIs, executive quotes, and product previews.",
          bounds: {
            desktop: { topPct: 12.0, heightPct: 33.0 },
            mobile: { topPct: 10.0, heightPct: 35.0 }
          }
        },
        {
          index: "04",
          nameZh: "暗夜山海双章产品叙事",
          nameEn: "Obsidian Editorial Chapters",
          layoutZh: "暗底大图带",
          layoutEn: "Dark Photo Band",
          noteZh: "整幅切入碳黑（#1A1A1A）背景并融入富士山与海浪摄影，突出高端招聘伙伴质感。",
          noteEn: "Full-bleed charcoal (#1A1A1A) narrative enriched with dramatic mountain and ocean photography.",
          bounds: {
            desktop: { topPct: 45.0, heightPct: 41.0 },
            mobile: { topPct: 45.0, heightPct: 41.0 }
          }
        },
        {
          index: "05",
          nameZh: "亮白号召与极简页脚",
          nameEn: "Light Closing CTA & Footer",
          layoutZh: "白底多列格",
          layoutEn: "CTA + Footer",
          noteZh: "以清晰白色转化卡片与规整多列极简目录页脚收束全页。",
          noteEn: "Bright closing callout transitioning into a restrained multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 86.0, heightPct: 14.0 },
            mobile: { topPct: 86.0, heightPct: 14.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "paraform-sec-01",
      index: "01",
      nameZh: "106px 通告条与透明顶栏",
      nameEn: "106px Banner & Header",
      selector: "<header>",
      bbox: "1440 × 106px (y: 0px)",
      img: "/catalog/paraform/sections/01-header.webp",
      noteZh: "顶部精巧通告栏紧接极简无框导航条，与暗调首屏无缝融合。",
      noteEn: "Sleek announcement strip above a borderless global header merging over the hero photo."
    },
    {
      id: "paraform-sec-02",
      index: "02",
      nameZh: "人文衬线暗调纪实首屏",
      nameEn: "Serif Moody Photo Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 106px)",
      img: "/catalog/paraform/sections/02-section.webp",
      noteZh: "暗调办公摄影衬托 50px 优雅衬线白字，克制高端极具辨识度。",
      noteEn: "Atmospheric workspace photography framing refined 50px white editorial serif typography."
    },
    {
      id: "paraform-sec-03",
      index: "03",
      nameZh: "全球专家网络与核心指标",
      nameEn: "Recruiter Network & KPIs",
      selector: "<section>",
      bbox: "1440 × 540px (y: 1559px)",
      img: "/catalog/paraform/sections/03-section.webp",
      noteZh: "淡薄荷灰白画布（#F5F8F6）以极简粗线条排布 10k+ 等核心规模数字。",
      noteEn: "Airy #F5F8F6 surface displaying crisp 10k+ recruiter network statistics."
    },
    {
      id: "paraform-sec-04",
      index: "04",
      nameZh: "居中简洁过渡引导标题",
      nameEn: "Centered Feature Divider",
      selector: "<section>",
      bbox: "1440 × 264px (y: 2099px)",
      img: "/catalog/paraform/sections/04-section.webp",
      noteZh: "大留白居中衬线标题流畅衔接到客户证言与暗色章节。",
      noteEn: "Generous white space framing a centered serif transition heading."
    },
    {
      id: "paraform-sec-05",
      index: "05",
      nameZh: "实拍客户证言卡片横廊",
      nameEn: "Customer Stories Gallery",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2363px)",
      img: "/catalog/paraform/sections/05-section.webp",
      noteZh: "高质感真人职场肖像配简洁引用文本，增强创业团队信赖感。",
      noteEn: "Editorial team portraits paired with concise founder testimonials."
    },
    {
      id: "paraform-sec-06",
      index: "06",
      nameZh: "碳黑暗调高效招聘章节",
      nameEn: "Charcoal Placements Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3434px)",
      img: "/catalog/paraform/sections/06-section.webp",
      noteZh: "整幅切换碳黑（#1A1A1A）配合微光赏金卡片与纪实肖像，拉满节奏张力。",
      noteEn: "Full-bleed #1A1A1A charcoal contrast highlighting placement speed and crisp UI cards."
    }
  ],
  measuredColors: [
    { roleZh: "淡薄荷灰白主画布", roleEn: "Sage-White Canvas", cssVar: "--brand-canvas", hex: "#F5F8F6", share: "44.6%" },
    { roleZh: "碳黑暗调章节底色", roleEn: "Deep Charcoal Surface", cssVar: "--brand-dark", hex: "#1A1A1A", share: "29.0%" },
    { roleZh: "纯净白内容卡片底", roleEn: "Pure White Card Fill", cssVar: "--brand-elevated", hex: "#FFFFFF", share: "22.9%" },
    { roleZh: "浅灰绿微容器底面", roleEn: "Mist Sage Surface", cssVar: "--brand-surface", hex: "#EFF2F0", share: "2.4%" },
    { roleZh: "淡冰蓝极简徽标底", roleEn: "Soft Ice-Blue Wash", cssVar: "--brand-accent", hex: "#E3F0FF", share: "1.1%" },
    { roleZh: "深墨碳黑正文主色", roleEn: "Primary Charcoal Ink", cssVar: "--brand-ink", hex: "#212121", share: "0.1%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "bureauSerif",
      freeAlternative: "Newsreader",
      size: "50px",
      weight: "400",
      lineHeight: "52.5px (1.05)",
      tracking: "-1px (-0.02em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 50px; font-weight: 400; line-height: 1.05; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "bureauSerif",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "400",
      lineHeight: "52.8px (1.10)",
      tracking: "-1.2px (-0.025em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 48px; font-weight: 400; line-height: 1.1; letter-spacing: -0.025em; color: #1A1A1A;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "bureauSerif",
      freeAlternative: "Newsreader",
      size: "40px",
      weight: "400",
      lineHeight: "46px (1.15)",
      tracking: "-1px (-0.025em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 40px; font-weight: 400; line-height: 1.15; letter-spacing: -0.025em; color: #1A1A1A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "bureauSans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #212121;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "碳黑直角微圆按钮",
      targetEn: "Minimal Charcoal CTA",
      radius: "6px",
      border: "1px solid #1A1A1A",
      shadow: "none",
      extra: "height: 40px · bg: #1A1A1A · color: #FFFFFF",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 6px; background: #1A1A1A; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "淡灰绿细边证言卡",
      targetEn: "Hairline Editorial Card",
      radius: "8px",
      border: "1px solid rgba(0, 0, 0, 0.08)",
      shadow: "none",
      extra: "bg: #FFFFFF / #EFF2F0",
      cssSnippet: "background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 8px;"
    },
    {
      targetZh: "暗底冰蓝微标按钮",
      targetEn: "Ice-Blue Dark CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "bg: #E3F0FF · color: #1A1A1A",
      cssSnippet: "background: #E3F0FF; color: #1A1A1A; border-radius: 6px; font-weight: 500;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "碳黑实心主按钮",
      targetEn: "Charcoal Primary CTA",
      restBg: "#1A1A1A",
      restBorder: "#1A1A1A",
      restColor: "#FFFFFF",
      hoverBg: "#333333",
      hoverBorder: "#333333",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".pf-btn { background: #1A1A1A; color: #FFFFFF; border-radius: 6px; transition: background-color 180ms ease; }\n.pf-btn:hover { background: #333333; }"
    },
    {
      targetZh: "极简描边白底卡片",
      targetEn: "Subtle Outline Card",
      restBg: "#FFFFFF",
      restBorder: "rgba(0, 0, 0, 0.08)",
      restColor: "#1A1A1A",
      hoverBg: "#EFF2F0",
      hoverBorder: "rgba(0, 0, 0, 0.24)",
      hoverColor: "#1A1A1A",
      transition: "180ms ease",
      cssSnippet: ".pf-card { background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 8px; transition: all 180ms ease; }\n.pf-card:hover { background: #EFF2F0; border-color: rgba(0, 0, 0, 0.24); }"
    }
  ]
};
