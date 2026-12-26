import type { CatalogScrapedData } from "@/core/design-md";

export const atipoFoundryScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "字体总览",
      titleEn: "Home",
      path: "/",
      url: "https://www.atipofoundry.com/",
      desktopImg: "/catalog/atipo-foundry/pages/home-desktop.webp",
      mobileImg: "/catalog/atipo-foundry/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑反白顶栏导航",
          nameEn: "Inverse Black Top Navbar",
          layoutZh: "黑底细顶栏",
          layoutEn: "Black Navbar",
          noteZh: "桌面高 60px（移动 50px），纯黑 #000000 底条承载极简白字导航与购物袋入口。",
          noteEn: "60px desktop (50px mobile) pure #000000 bar carrying minimal ivory navigation and cart controls.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.32 },
            mobile: { topPct: 0, heightPct: 0.52 }
          }
        },
        {
          index: "02",
          nameZh: "上半部字体样本长卷",
          nameEn: "Upper Type Specimen Roll",
          layoutZh: "细线样本表",
          layoutEn: "Specimen List",
          noteZh: "暖米纸面 #F9F8F6 上以利落黑线分隔巨型字体样张与字重数量。",
          noteEn: "Warm #F9F8F6 paper ground ruled with crisp black hairlines separating monumental typeface specimens.",
          bounds: {
            desktop: { topPct: 1.32, heightPct: 33.68 },
            mobile: { topPct: 0.52, heightPct: 34.48 }
          }
        },
        {
          index: "03",
          nameZh: "中段原创字体试写行",
          nameEn: "Mid Catalog Type Rows",
          layoutZh: "交互样本行",
          layoutEn: "Type Catalog",
          noteZh: "零多余图片，全凭字体自身骨架与字号反差撑起画廊张力。",
          noteEn: "Image-free editorial rows driven purely by expressive custom letterforms and scale contrast.",
          bounds: {
            desktop: { topPct: 35.0, heightPct: 45.0 },
            mobile: { topPct: 35.0, heightPct: 47.0 }
          }
        },
        {
          index: "04",
          nameZh: "底部样张与工作室页脚",
          nameEn: "Lower Specimens & Footer",
          layoutZh: "样本加页脚",
          layoutEn: "Specimens Footer",
          noteZh: "收束剩余授权字体清单、免费字体计划与版权说明。",
          noteEn: "Closes the index with remaining font releases, pay-what-you-want info, and studio colophon.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 82.0, heightPct: 18.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "af-sec-01",
      index: "01",
      nameZh: "纯黑极简顶部导航栏",
      nameEn: "Inverse Black Header",
      selector: "<header>",
      bbox: "1440 × 60px (y: 0px)",
      img: "/catalog/atipo-foundry/sections/01-header.webp",
      noteZh: "整幅纯黑反白顶栏与暖米画布形成锐利高对比开篇。",
      noteEn: "Full-bleed pure black header delivering razor-sharp contrast above the warm paper canvas."
    },
    {
      id: "af-sec-02",
      index: "02",
      nameZh: "顶部大字号样本陈列",
      nameEn: "Upper Specimen Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 60px)",
      img: "/catalog/atipo-foundry/sections/02-specimen-top.webp",
      noteZh: "纯粹 1px #000000 细线框定每款原创字体名称与巨型预览。",
      noteEn: "Crisp 1px #000000 horizontal rules framing each custom typeface name and bold specimen."
    },
    {
      id: "af-sec-03",
      index: "03",
      nameZh: "中段字体家族索引墙",
      nameEn: "Mid Foundry Index Rows",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1400px)",
      img: "/catalog/atipo-foundry/sections/03-specimen-mid.webp",
      noteZh: "黑白双色极简体系下每款字体的几何性格一览无余。",
      noteEn: "Stark monochrome framing lets the distinct geometric voice of each typeface shine."
    },
    {
      id: "af-sec-04",
      index: "04",
      nameZh: "下段经典字型试排区",
      nameEn: "Lower Typeface Specimens",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2800px)",
      img: "/catalog/atipo-foundry/sections/04-specimen-low.webp",
      noteZh: "延续严谨瑞士栅格韵律，每行右侧标注字重与许可信息。",
      noteEn: "Consistent Swiss-grid rhythm pairing giant letterforms with concise weight counts."
    },
    {
      id: "af-sec-05",
      index: "05",
      nameZh: "结尾样本与铸字厂页脚",
      nameEn: "Closing Index & Colophon",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 3717px)",
      img: "/catalog/atipo-foundry/sections/05-footer.webp",
      noteZh: "暖米底板俐落收尾，完整呈现工作室联络、许可条款与社媒入口。",
      noteEn: "Warm ivory close gathering licensing rules, studio contacts, and foundry links."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖米印艺纸感画布",
      roleEn: "Warm Paper Ivory",
      cssVar: "--af-canvas",
      hex: "#F9F8F6",
      share: "97.6%"
    },
    {
      roleZh: "纯黑墨水与细线框",
      roleEn: "Pure Press Black",
      cssVar: "--af-ink",
      hex: "#000000",
      share: "2.4%"
    },
    {
      roleZh: "纯白反衬内表面",
      roleEn: "Stark White Surface",
      cssVar: "--af-surface",
      hex: "#FFFFFF",
      share: "0.5%"
    },
    {
      roleZh: "淡暖石悬停微底",
      roleEn: "Warm Stone Elevated",
      cssVar: "--af-elevated",
      hex: "#EFEDE8",
      share: "0.5%"
    },
    {
      roleZh: "深暖灰辅助文案",
      roleEn: "Warm Graphite Muted",
      cssVar: "--af-muted",
      hex: "#52504B",
      share: "0.5%"
    },
    {
      roleZh: "暗夜纸炭反转底",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--af-dark",
      hex: "#12110F",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "Specimen Display",
      detectedFamily: "atipo",
      freeAlternative: "Inter",
      size: "64px",
      weight: "700",
      lineHeight: "64px (1.00)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 64px; font-weight: 700; line-height: 1.0; letter-spacing: -0.03em; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "atipo",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "23.4px (1.30)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.3; color: #000000;"
    },
    {
      level: "Index Meta",
      detectedFamily: "atipo",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 400; color: #52504B;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "锐利纯黑分隔横线",
      targetEn: "Razor Black Specimen Rule",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "52 horizontal hairline rules",
      cssSnippet: "border-bottom: 1px solid #000000; padding: 24px 0;"
    },
    {
      targetZh: "纯黑反白顶栏结构",
      targetEn: "Inverse Black Header Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 60px · bg: #000000 · ink: #F9F8F6",
      cssSnippet: "background: #000000; color: #F9F8F6; height: 60px; display: flex; align-items: center;"
    },
    {
      targetZh: "直角极简试写行块",
      targetEn: "Sharp Specimen Row",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "zero shadows · zero rounded corners",
      cssSnippet: "background: #F9F8F6; border-bottom: 1px solid #000000; padding: 32px 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "字体样本行悬停高亮",
      targetEn: "Specimen Row Hover",
      restBg: "#F9F8F6",
      restBorder: "#000000",
      restColor: "#000000",
      hoverBg: "#EFEDE8",
      hoverBorder: "#000000",
      hoverColor: "#000000",
      transition: "120ms ease",
      cssSnippet: ".af-row { background: #F9F8F6; border-bottom: 1px solid #000000; transition: background 120ms ease; }\n.af-row:hover { background: #EFEDE8; }"
    },
    {
      targetZh: "黑底白字导航操作",
      targetEn: "Navbar Inverse Link",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#F9F8F6",
      hoverBg: "#F9F8F6",
      hoverBorder: "#F9F8F6",
      hoverColor: "#000000",
      transition: "120ms ease",
      cssSnippet: ".af-nav-btn { background: #000000; color: #F9F8F6; transition: all 120ms ease; }\n.af-nav-btn:hover { background: #F9F8F6; color: #000000; }"
    }
  ]
};
