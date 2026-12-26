import type { CatalogScrapedData } from "@/core/design-md";

export const ohnotypeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1088px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ohnotype.co/",
      desktopImg: "/catalog/ohnotype/pages/home-desktop.jpg",
      mobileImg: "/catalog/ohnotype/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简字厂导航栏",
          nameEn: "Foundry Top Bar",
          layoutZh: "单行极简栏",
          layoutEn: "Minimal Bar",
          noteZh: "高 65px（桌面 0.41% / 移动 0.41%），仅承载 OH no Type Company 标志性手绘字标与核心入口。",
          noteEn: "65px minimal masthead featuring the custom OH no Type Company wordmark and direct links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.41 },
            mobile: { topPct: 0, heightPct: 0.41 }
          }
        },
        {
          index: "02",
          nameZh: "开篇字形海报矩阵",
          nameEn: "Opening Type Posters",
          layoutZh: "三列瀑布流",
          layoutEn: "Masonry Hero",
          noteZh: "无留白直入高反差黑白字形海报（Montreuil、Cameleon、Meksiko 等），视觉冲击强烈。",
          noteEn: "Dense monochrome specimen wall opening with Montreuil, Cameleon, and Meksiko posters.",
          bounds: {
            desktop: { topPct: 0.41, heightPct: 24.59 },
            mobile: { topPct: 0.41, heightPct: 29.59 }
          }
        },
        {
          index: "03",
          nameZh: "零售字体样张中段",
          nameEn: "Retail Specimen Wall",
          layoutZh: "反色海报网",
          layoutEn: "Inverted Grid",
          noteZh: "黑白底色交替穿插展示 Ohno Softie、Grazie、Retail 与可变字轴实验样张。",
          noteEn: "Alternating black and white posters profiling Ohno Softie, Grazie, Retail, and variable axes.",
          bounds: {
            desktop: { topPct: 25.0, heightPct: 27.0 },
            mobile: { topPct: 30.0, heightPct: 25.0 }
          }
        },
        {
          index: "04",
          nameZh: "光学与字宽展示区",
          nameEn: "Optical & Width Wall",
          layoutZh: "实验排印带",
          layoutEn: "Type Matrix",
          noteZh: "聚焦 Variable Width、Optical Sizes、Elevator、Mezcal 等强性格标题字形。",
          noteEn: "Variable-width and optical-size specimen posters highlighting Elevator, Mezcal, and Classic.",
          bounds: {
            desktop: { topPct: 52.0, heightPct: 25.0 },
            mobile: { topPct: 55.0, heightPct: 23.0 }
          }
        },
        {
          index: "05",
          nameZh: "字库长廊下段延伸",
          nameEn: "Extended Catalog Wall",
          layoutZh: "密集样张流",
          layoutEn: "Catalog Wall",
          noteZh: "于 32000px 上限内清晰呈现 Vulf Sans、Charlie Display、Hobeaux 等丰富字库样张，完整页脚见切片 02。",
          noteEn: "Extended specimen feed showcasing Vulf Sans, Charlie Display, and Hobeaux; full footer captured in slice 02.",
          bounds: {
            desktop: { topPct: 77.0, heightPct: 23.0 },
            mobile: { topPct: 78.0, heightPct: 22.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ohnotype-sec-01",
      index: "01",
      nameZh: "开篇黑白海报矩阵",
      nameEn: "Opening Poster Wall",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/ohnotype/sections/01-div.webp",
      noteZh: "密集三列 0px 直角黑白字形海报，瞬间立住独立字厂气质。",
      noteEn: "Tight three-column 0px monochrome specimen posters announcing an unmistakable indie foundry."
    },
    {
      id: "ohnotype-sec-02",
      index: "02",
      nameZh: "中段字体实验样张",
      nameEn: "Mid Specimen Gallery",
      selector: "<div>",
      bbox: "1440 × 840px (y: 3600px)",
      img: "/catalog/ohnotype/sections/03-specimens-mid.webp",
      noteZh: "反色纯黑块与白纸样张交错陈列，展现极高排版密度。",
      noteEn: "Stark inverted black-and-white tiles demonstrating bold editorial contrast and density."
    },
    {
      id: "ohnotype-sec-03",
      index: "03",
      nameZh: "下段可变字体墙",
      nameEn: "Lower Variable Wall",
      selector: "<div>",
      bbox: "1440 × 840px (y: 7600px)",
      img: "/catalog/ohnotype/sections/04-specimens-lower.webp",
      noteZh: "密集呈现宽度变化与复古展示字体的视觉张力。",
      noteEn: "Expressive variable-width and display specimens packed inside crisp black borders."
    },
    {
      id: "ohnotype-sec-04",
      index: "04",
      nameZh: "多列极简索引页脚",
      nameEn: "Minimal Directory Footer",
      selector: "<footer>",
      bbox: "1440 × 578px (y: 16690px)",
      img: "/catalog/ohnotype/sections/02-footer.webp",
      noteZh: "清晰细线分栏列出字厂零售目录、授权条款与社区联络方式。",
      noteEn: "Hairline-ruled directory organizing retail families, licensing guides, and foundry contacts."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白纸面底",
      roleEn: "Pure Paper Canvas",
      cssVar: "--bg-canvas",
      hex: "#FFFFFF",
      share: "95.6%"
    },
    {
      roleZh: "纯黑墨色块",
      roleEn: "Solid Ink Block",
      cssVar: "--bg-ink",
      hex: "#000000",
      share: "4.4%"
    },
    {
      roleZh: "浅灰微底面",
      roleEn: "Subtle Surface",
      cssVar: "--bg-surface",
      hex: "#F5F5F5",
      share: "surface"
    },
    {
      roleZh: "中性灰副文",
      roleEn: "Muted Meta Ink",
      cssVar: "--text-muted",
      hex: "#999999",
      share: "text"
    },
    {
      roleZh: "锐利黑描边",
      roleEn: "Solid Black Border",
      cssVar: "--border-ink",
      hex: "#000000",
      share: "border"
    },
    {
      roleZh: "纯白反色字",
      roleEn: "Inverted White Ink",
      cssVar: "--text-invert",
      hex: "#FFFFFF",
      share: "text"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Covik Sans",
      freeAlternative: "Bricolage Grotesque",
      size: "64px",
      weight: "700",
      lineHeight: "64px",
      tracking: "-0.02em",
      cssSnippet: "font: 700 64px/1.0 'Bricolage Grotesque', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Covik Sans",
      freeAlternative: "Inter",
      size: "24px",
      weight: "600",
      lineHeight: "30px",
      tracking: "-0.01em",
      cssSnippet: "font: 600 24px/1.25 'Inter', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Covik Sans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "22.4px",
      tracking: "0em",
      cssSnippet: "font: 400 16px/1.4 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Covik Sans",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px",
      tracking: "0.02em",
      cssSnippet: "font: 500 12px/16px 'JetBrains Mono', monospace; letter-spacing: 0.02em;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "直角样张画框",
      targetEn: "Specimen Poster Frame",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "dense 3-column grid",
      cssSnippet: "border: 1px solid #000000; border-radius: 0px; background: #FFFFFF;"
    },
    {
      targetZh: "反色纯黑卡面",
      targetEn: "Inverted Ink Tile",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "high-contrast fill",
      cssSnippet: "background: #000000; color: #FFFFFF; border-radius: 0px;"
    },
    {
      targetZh: "目录分栏底线",
      targetEn: "Footer Divider Line",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "crisp hairline",
      cssSnippet: "border-top: 1px solid #000000; padding-top: 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "字体样张磁贴",
      targetEn: "Specimen Grid Tile",
      restBg: "#FFFFFF",
      restBorder: "1px solid #000000",
      restColor: "#000000",
      hoverBg: "#000000",
      hoverBorder: "1px solid #000000",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.15s ease, color 0.15s ease",
      cssSnippet: ".specimen-tile:hover { background: #000000; color: #FFFFFF; }"
    },
    {
      targetZh: "页脚索引链接",
      targetEn: "Directory Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#000000",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#525252",
      transition: "color 0.15s ease",
      cssSnippet: "footer a:hover { text-decoration: underline; color: #525252; }"
    }
  ]
};
