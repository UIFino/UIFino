import type { CatalogScrapedData } from "@/core/design-md";

export const angellistScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.angellist.com/",
      desktopImg: "/catalog/angellist/pages/home-desktop.webp",
      mobileImg: "/catalog/angellist/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深墨青透明导航顶栏",
          nameEn: "Deep Teal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "80px 极简透明导航条，左侧白色 AngelList 字标，右侧登录与淡薰衣紫联系按钮。",
          noteEn: "80px transparent navbar anchoring the AngelList wordmark left and #BDBBFF Contact sales CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.8 },
            mobile: { topPct: 0, heightPct: 1.32 }
          }
        },
        {
          index: "02",
          nameZh: "深渊青衬线首屏舞台",
          nameEn: "Abyss Teal Serif Hero",
          layoutZh: "居中大字图",
          layoutEn: "Hero + Stats",
          noteZh: "80px 优雅衬线大标题置于 #001D21 深渊青画布，下方紧接极细白线平台规模指标条。",
          noteEn: "80px editorial display headline over #001D21 deep teal above hairline-divided AUM scale metrics.",
          bounds: {
            desktop: { topPct: 1.8, heightPct: 14.2 },
            mobile: { topPct: 1.32, heightPct: 8.68 }
          }
        },
        {
          index: "03",
          nameZh: "私募四大板块图文带",
          nameEn: "Private Market Pillars",
          layoutZh: "左右交替栏",
          layoutEn: "4-Row Split",
          noteZh: "纯白与暖石灰（#F3F4F2）交替排布 Funds、USVC、Meridian 与 Nova 四大产品线摄影卡片。",
          noteEn: "Four editorial split rows pairing calm copy with rich photography for Funds, USVC, Meridian, and Nova.",
          bounds: {
            desktop: { topPct: 16.0, heightPct: 58.0 },
            mobile: { topPct: 10.0, heightPct: 71.0 }
          }
        },
        {
          index: "04",
          nameZh: "深渊青巨幅水印页脚",
          nameEn: "Deep Teal Watermark Footer",
          layoutZh: "暗底五列格",
          layoutEn: "5-Col Dark Foot",
          noteZh: "全幅 #001D21 底板整齐排布五列业务链接与高雅大字 AngelList 品牌水印。",
          noteEn: "Full-bleed #001D21 footer closing with disciplined columns and the iconic AngelList wordmark.",
          bounds: {
            desktop: { topPct: 74.0, heightPct: 26.0 },
            mobile: { topPct: 81.0, heightPct: 19.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "angellist-sec-01",
      index: "01",
      nameZh: "80px 深墨青品牌顶栏",
      nameEn: "80px Deep Teal Header",
      selector: "<header>",
      bbox: "1440 × 80px (y: 0px)",
      img: "/catalog/angellist/sections/01-header.webp",
      noteZh: "简洁克制的 80px 单行顶栏，以淡薰衣紫（#BDBBFF）主按钮制造柔和反差。",
      noteEn: "Poised 80px header accented by the soft periwinkle #BDBBFF Contact sales button."
    },
    {
      id: "angellist-sec-02",
      index: "02",
      nameZh: "私募金融体系衬线首屏",
      nameEn: "Private Markets Serif Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 80px)",
      img: "/catalog/angellist/sections/02-div.webp",
      noteZh: "深渊青底色托举 80px 精致展示字，传递机构级私募股权信赖感。",
      noteEn: "Deep #001D21 canvas framing 80px display typography with quiet institutional authority."
    },
    {
      id: "angellist-sec-03",
      index: "03",
      nameZh: "USVC 风险投资摄影分栏",
      nameEn: "USVC Editorial Split Row",
      selector: "<section>",
      bbox: "1440 × 667px (y: 1335px)",
      img: "/catalog/angellist/sections/04-usvc.webp",
      noteZh: "温暖石白底板左右对称呈现风险投资品牌故事与黑白人文肖像。",
      noteEn: "Warm off-white split pairing understated investment narrative with monochrome photography."
    },
    {
      id: "angellist-sec-04",
      index: "04",
      nameZh: "Meridian 财富管理展板",
      nameEn: "Meridian Wealth Band",
      selector: "<section>",
      bbox: "1440 × 667px (y: 2002px)",
      img: "/catalog/angellist/sections/05-meridian.webp",
      noteZh: "温暖棕金几何线条艺术图衬托极简文本与 4px 俐落按钮。",
      noteEn: "Warm bronze geometric line art paired with minimal copy and crisp 4px button geometry."
    },
    {
      id: "angellist-sec-05",
      index: "05",
      nameZh: "深渊青目录与巨幅水印",
      nameEn: "Dark Teal Directory Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 3330px)",
      img: "/catalog/angellist/sections/03-footer.webp",
      noteZh: "首尾呼应的深渊青底板收敛五列导航、合规披露与标志性品牌字标。",
      noteEn: "Cohesive #001D21 footer unifying sitemap columns, disclosures, and brand lockup."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "38.0%" },
    { roleZh: "深渊青首尾暗底", roleEn: "Abyss Teal Dark Base", cssVar: "--brand-dark", hex: "#001D21", share: "33.1%" },
    { roleZh: "暖石浅灰正文带", roleEn: "Warm Stone Wash", cssVar: "--brand-surface", hex: "#F3F4F2", share: "22.2%" },
    { roleZh: "柔雾灰线分割底", roleEn: "Light Pebble Tint", cssVar: "--brand-border", hex: "#EBECEB", share: "6.4%" },
    { roleZh: "淡薰衣紫主按钮", roleEn: "Periwinkle CTA Accent", cssVar: "--brand-accent", hex: "#BDBBFF", share: "0.2%" },
    { roleZh: "象牙白标题前景色", roleEn: "Ivory Headline Ink", cssVar: "--brand-ivory", hex: "#F9F9F7", share: "0.1%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "angellistDisplay",
      freeAlternative: "Newsreader",
      size: "80px",
      weight: "400",
      lineHeight: "84px (1.05)",
      tracking: "-0.8px (-0.01em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 80px; font-weight: 400; line-height: 1.05; letter-spacing: -0.01em; color: #F9F9F7;"
    },
    {
      level: "H2 Section",
      detectedFamily: "angellistDisplay",
      freeAlternative: "Newsreader",
      size: "60px",
      weight: "400",
      lineHeight: "69px (1.15)",
      tracking: "-0.9px (-0.015em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 60px; font-weight: 400; line-height: 1.15; letter-spacing: -0.015em; color: #001D21;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "angellist",
      freeAlternative: "Inter",
      size: "18px",
      weight: "500",
      lineHeight: "25.2px (1.40)",
      tracking: "-0.09px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 500; line-height: 1.4; color: #BDBBFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "angellist",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28.8px (1.60)",
      tracking: "-0.045px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.6; color: #001D21;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "淡薰衣紫微圆按钮",
      targetEn: "Periwinkle Primary CTA",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "height: 48px · bg: #BDBBFF · color: #001D21",
      cssSnippet: "height: 48px; padding: 0 16px; border-radius: 4px; background: #BDBBFF; color: #001D21; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "极简摄影图文板块",
      targetEn: "Editorial Split Card",
      radius: "8px",
      border: "1px solid #EBECEB",
      shadow: "none",
      extra: "bg: #FFFFFF / #F3F4F2",
      cssSnippet: "background: #F3F4F2; border: 1px solid #EBECEB; border-radius: 8px;"
    },
    {
      targetZh: "80px 深渊青导航栏",
      targetEn: "Transparent Dark Header",
      radius: "0px",
      border: "1px solid rgba(255, 255, 255, 0.20)",
      shadow: "none",
      extra: "height: 80px · bg: #001D21",
      cssSnippet: "height: 80px; background: #001D21; border-bottom: 1px solid rgba(255, 255, 255, 0.2);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "淡薰衣紫主行动按钮",
      targetEn: "Periwinkle Primary CTA",
      restBg: "#BDBBFF",
      restBorder: "#BDBBFF",
      restColor: "#001D21",
      hoverBg: "#D5D4FF",
      hoverBorder: "#D5D4FF",
      hoverColor: "#001D21",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".al-btn { background: #BDBBFF; color: #001D21; border-radius: 4px; transition: background-color 200ms ease; }\n.al-btn:hover { background: #D5D4FF; }"
    },
    {
      targetZh: "暗底细线次级按钮",
      targetEn: "Dark Ghost Outline",
      restBg: "#001D21",
      restBorder: "#4A666B",
      restColor: "#F9F9F7",
      hoverBg: "#002B31",
      hoverBorder: "#BDBBFF",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".al-ghost { background: #001D21; border: 1px solid #4A666B; color: #F9F9F7; border-radius: 4px; transition: all 200ms ease; }\n.al-ghost:hover { background: #002B31; border-color: #BDBBFF; }"
    }
  ]
};
