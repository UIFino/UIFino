import type { CatalogScrapedData } from "@/core/design-md";

export const hasselbladScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.hasselblad.com/",
      desktopImg: "/catalog/hasselblad/pages/home-desktop.webp",
      mobileImg: "/catalog/hasselblad/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑宽距主导航栏",
          nameEn: "Minimal Dark Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高 60px，纯黑透明顶栏承载斜体 HASSELBLAD 字标、宽字距大写品类链与右侧 0px 细框 STORE 按钮。",
          noteEn: "60px stark black header aligning the italic Hasselblad wordmark, wide-tracked links, and a 0px framed STORE action.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.99 },
            mobile: { topPct: 0, heightPct: 1.17 }
          }
        },
        {
          index: "02",
          nameZh: "XCD 1,7/65E 暗调镜头首屏",
          nameEn: "XCD 1,7/65E Prime Lens Hero",
          layoutZh: "居中暗调图",
          layoutEn: "Center Hero",
          noteZh: "聚光灯底面居中悬浮中画幅定焦镜头，下方以宽字距白标配双细线幽灵按钮。",
          noteEn: "Spotlight-lit prime lens centered over pure black darkness with crisp white copy and twin ghost buttons.",
          bounds: {
            desktop: { topPct: 0.99, heightPct: 14.23 },
            mobile: { topPct: 1.17, heightPct: 9.46 }
          }
        },
        {
          index: "03",
          nameZh: "哈苏大师赛 2026 金冕展板",
          nameEn: "Hasselblad Masters 2026",
          layoutZh: "日冕全幅幕",
          layoutEn: "Event Banner",
          noteZh: "金色日环蚀暗场居中排布超大字距白金标题与单一细框阅读入口。",
          noteEn: "Solar-eclipse gold ring floating in blackness behind wide-tracked exhibition typography and a single hairline CTA.",
          bounds: {
            desktop: { topPct: 15.22, heightPct: 14.24 },
            mobile: { topPct: 10.63, heightPct: 9.43 }
          }
        },
        {
          index: "04",
          nameZh: "X2D II 100C 旗舰机身展示",
          nameEn: "X2D II 100C Body Showcase",
          layoutZh: "暗场特写屏",
          layoutEn: "Body Feature",
          noteZh: "纯黑背景下双手持机硬光特写突出机身金属切面与光学镜头细节。",
          noteEn: "Dramatic studio silhouette spotlighting the X2D II 100C ergonomic grip and medium-format barrel.",
          bounds: {
            desktop: { topPct: 29.46, heightPct: 14.23 },
            mobile: { topPct: 20.06, heightPct: 9.46 }
          }
        },
        {
          index: "05",
          nameZh: "XCD 35-100E 变焦镜头特写",
          nameEn: "XCD 2,8-4/35-100E Feature",
          layoutZh: "居中微距图",
          layoutEn: "Lens Feature",
          noteZh: "垂直构图精密变焦镜头微距立于暗底渐变之上，与前章形成克制重复韵律。",
          noteEn: "Vertical macro study of the 35-100E zoom lens echoing the monochrome exhibition rhythm.",
          bounds: {
            desktop: { topPct: 43.69, heightPct: 14.23 },
            mobile: { topPct: 29.52, heightPct: 9.45 }
          }
        },
        {
          index: "06",
          nameZh: "镜头搭配与摄影故事双列网格",
          nameEn: "Lens Pairings & Story Grid",
          layoutZh: "双列画廊墙",
          layoutEn: "2-Col Gallery",
          noteZh: "以无边框双列方图并置镜头套装、经典瞬间与女性摄影师专题，打破全幅纵向节奏。",
          noteEn: "Seamless edge-to-edge 2-column gallery pairing kit builders, Earth narratives, and Iconic Moments.",
          bounds: {
            desktop: { topPct: 57.92, heightPct: 17.83 },
            mobile: { topPct: 38.97, heightPct: 36.03 }
          }
        },
        {
          index: "07",
          nameZh: "邮件订阅与暗黑多列页脚",
          nameEn: "Newsletter & Dark Footer",
          layoutZh: "订阅加多列",
          layoutEn: "Dark Footer",
          noteZh: "纯黑极简下划线订阅框下接六组细字导航列、社媒圆标与全球语言版权行。",
          noteEn: "Underline newsletter form anchored above compact directory columns, social links, and regional footer chrome.",
          bounds: {
            desktop: { topPct: 75.75, heightPct: 24.25 },
            mobile: { topPct: 75.0, heightPct: 25.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hasselblad-sec-01",
      index: "01",
      nameZh: "纯黑宽距全局导航栏",
      nameEn: "Dark Global Top Header",
      selector: "<header>",
      bbox: "1440 × 60px (y: 0px)",
      img: "/catalog/hasselblad/sections/01-header.webp",
      noteZh: "高 60px，极黑底板整齐排布斜体字标、大写光学系统菜单与直角 STORE 框。",
      noteEn: "60px stark black bar aligning the italic wordmark, wide-tracked links, and rectangular STORE CTA."
    },
    {
      id: "hasselblad-sec-02",
      index: "02",
      nameZh: "XCD 1,7/65E 定焦镜头首屏",
      nameEn: "XCD 1,7/65E Hero Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 60px)",
      img: "/catalog/hasselblad/sections/02-div.webp",
      noteZh: "840px 暗场聚光渲染突出大光圈定焦镜片与极简双白框按钮。",
      noteEn: "840px spotlight frame isolating the large-aperture prime lens over pure black."
    },
    {
      id: "hasselblad-sec-03",
      index: "03",
      nameZh: "哈苏大师赛 2026 金色日冕",
      nameEn: "Masters 2026 Eclipse Band",
      selector: "<div>",
      bbox: "1440 × 840px (y: 924px)",
      img: "/catalog/hasselblad/sections/03-div.webp",
      noteZh: "暗金光晕与超宽字距标题营造高端影像赛事仪式感。",
      noteEn: "Minimal gold solar eclipse framing wide-tracked exhibition copy."
    },
    {
      id: "hasselblad-sec-04",
      index: "04",
      nameZh: "X2D II 100C 旗舰机身章节",
      nameEn: "X2D II 100C Feature Band",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1788px)",
      img: "/catalog/hasselblad/sections/04-div.webp",
      noteZh: "侧逆光刻画一亿像素中画幅机身轮廓与握持质感。",
      noteEn: "Edge-lit portrait highlighting the 100MP medium-format camera body."
    },
    {
      id: "hasselblad-sec-05",
      index: "05",
      nameZh: "XCD 35-100E 变焦镜头章节",
      nameEn: "XCD 35-100E Zoom Band",
      selector: "<div>",
      bbox: "1440 × 840px (y: 2652px)",
      img: "/catalog/hasselblad/sections/05-div.webp",
      noteZh: "静物级单品竖拍保持全站统一暗室光学节奏。",
      noteEn: "Studio lens study preserving vertical darkroom symmetry."
    },
    {
      id: "hasselblad-sec-06",
      index: "06",
      nameZh: "镜头套装与地球纪实双栏图",
      nameEn: "Pairings & Stories Split",
      selector: "<div>",
      bbox: "1440 × 541px (y: 3516px)",
      img: "/catalog/hasselblad/sections/06-div.webp",
      noteZh: "左右无隙拼接器材套装与高对比烈焰摄影作品。",
      noteEn: "Borderless dual showcase contrasting hardware pairings against bold editorial photography."
    }
  ],
  measuredColors: [
    {
      roleZh: "极致纯黑暗房底",
      roleEn: "Pure Black Darkroom",
      cssVar: "--brand-canvas",
      hex: "#000000",
      share: "86.0%"
    },
    {
      roleZh: "微光炭灰辅助层",
      roleEn: "Deep Charcoal Layer",
      cssVar: "--brand-surface",
      hex: "#0A0A0A",
      share: "8.2%"
    },
    {
      roleZh: "纯粹反白文字与框",
      roleEn: "Pure White Ink & Rules",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "3.1%"
    },
    {
      roleZh: "中性银灰副文与图标",
      roleEn: "Silver Muted Copy",
      cssVar: "--brand-muted",
      hex: "#A3A3A3",
      share: "1.4%"
    },
    {
      roleZh: "细线框暗灰分隔",
      roleEn: "Hairline Rule Border",
      cssVar: "--brand-border",
      hex: "#2C2C2C",
      share: "0.8%"
    },
    {
      roleZh: "大师赛日冕暗金点缀",
      roleEn: "Eclipse Gold Accent",
      cssVar: "--brand-gold",
      hex: "#C8A464",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Tw Cen",
      freeAlternative: "Outfit",
      size: "36px",
      weight: "400",
      lineHeight: "44px (1.22)",
      tracking: "5.0px (0.14em)",
      cssSnippet: 'font-family: "Outfit", system-ui, sans-serif; font-size: 36px; font-weight: 400; letter-spacing: 0.14em; text-transform: uppercase; color: #FFFFFF;'
    },
    {
      level: "H2 Nav & Meta",
      detectedFamily: "Tw Cen",
      freeAlternative: "Inter",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "2.0px (0.17em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 12px; font-weight: 400; letter-spacing: 0.17em; text-transform: uppercase; color: #FFFFFF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Outfit",
      freeAlternative: "IBM Plex Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0px",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 14px; font-weight: 400; line-height: 1.43; color: #A3A3A3;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "0px 直角白线幽灵按钮",
      targetEn: "0px Hairline Ghost CTA",
      radius: "0px",
      border: "1px solid #FFFFFF",
      shadow: "none",
      extra: "height: 36px · padding: 0 18px",
      cssSnippet: "height: 36px; padding: 0 18px; border-radius: 0px; background: transparent; color: #FFFFFF; border: 1px solid #FFFFFF; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;"
    },
    {
      targetZh: "顶部 STORE 线框入口",
      targetEn: "Framed Store Header Button",
      radius: "0px",
      border: "1px solid #FFFFFF",
      shadow: "none",
      extra: "height: 32px · padding: 0 10px",
      cssSnippet: "height: 32px; padding: 0 10px; border-radius: 0px; background: #000000; color: #FFFFFF; border: 1px solid #FFFFFF; font-size: 11px;"
    },
    {
      targetZh: "纯黑全幅章节容器",
      targetEn: "Full-Bleed Darkroom Band",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "background: #000000 · width: 100%",
      cssSnippet: "background: #000000; border-radius: 0px; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "细线白框幽灵按钮",
      targetEn: "Hairline Ghost Button",
      restBg: "transparent",
      restBorder: "#FFFFFF",
      restColor: "#FFFFFF",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#000000",
      transition: "300ms ease",
      cssSnippet: ".hb-btn { background: transparent; color: #FFFFFF; border: 1px solid #FFFFFF; transition: all 300ms ease; }\n.hb-btn:hover { background: #FFFFFF; color: #000000; }"
    },
    {
      targetZh: "顶部宽距文字导航",
      targetEn: "Wide-Tracked Header Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#D4D4D4",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "250ms ease",
      cssSnippet: ".hb-link { color: #D4D4D4; letter-spacing: 0.16em; transition: color 250ms ease; }\n.hb-link:hover { color: #FFFFFF; }"
    }
  ]
};
