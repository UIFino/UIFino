import type { CatalogScrapedData } from "@/core/design-md";

export const workLouderScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "模块化硬件首页",
      titleEn: "Home",
      path: "/",
      url: "https://worklouder.cc/",
      desktopImg: "/catalog/work-louder/pages/home-desktop.webp",
      mobileImg: "/catalog/work-louder/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑悬浮极简导航栏",
          nameEn: "Minimal Dark Overlay Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，纯黑底栏左置 work louder 字标，右置菜单入口与亮黄购物按钮。",
          noteEn: "64px black global bar pairing the lowercase wordmark with menu and bright yellow cart action.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.31 },
            mobile: { topPct: 0, heightPct: 1.24 }
          }
        },
        {
          index: "02",
          nameZh: "晴空蓝双模微控板首屏卡",
          nameEn: "Sky-Blue Modular Hero Card",
          layoutZh: "大圆角海报",
          layoutEn: "Poster Hero Card",
          noteZh: "24px 圆角蓝天背景卡片展示双叠层透明键帽控制器与 56px 紧字距主标，底部配亮黄胶囊购买钮。",
          noteEn: "24px-rounded sky backdrop highlighting stacked transparent macro pads, 56px copy, and yellow CTA pill.",
          bounds: {
            desktop: { topPct: 1.31, heightPct: 17.69 },
            mobile: { topPct: 1.24, heightPct: 16.76 }
          }
        },
        {
          index: "03",
          nameZh: "Nomad 与 Creator 双旗舰大卡",
          nameEn: "Nomad & Creator Poster Cards",
          layoutZh: "双幕满宽卡",
          layoutEn: "Stacked Posters",
          noteZh: "依次全宽陈列深炭灰旋钮全功能键盘与暗夜蓝色创作者编码板，视觉冲击力极强。",
          noteEn: "Two consecutive full-width dark posters showcasing Nomad [E] and Creator Board hardware.",
          bounds: {
            desktop: { topPct: 19, heightPct: 37 },
            mobile: { topPct: 18, heightPct: 24.5 }
          }
        },
        {
          index: "04",
          nameZh: "XYZ 键盘与翡翠桌垫双列卡",
          nameEn: "XYZ Board & Work Mat Split",
          layoutZh: "双列圆角卡",
          layoutEn: "2-Col Poster Split",
          noteZh: "左右等宽并置浅灰迷你键盘与翡翠绿几何桌垫两张大圆角视觉卡片。",
          noteEn: "Side-by-side rounded posters contrasting the compact XYZ Board with the emerald Work Mat.",
          bounds: {
            desktop: { topPct: 56, heightPct: 17 },
            mobile: { topPct: 42.5, heightPct: 28.5 }
          }
        },
        {
          index: "05",
          nameZh: "荧光黄无代码改键器横幅",
          nameEn: "Acid-Yellow Input Configurator",
          layoutZh: "亮黄斜切卡",
          layoutEn: "Yellow Banner",
          noteZh: "高饱和 #EEFF00 卡片直推自研免代码改键工具 get Input，与上下黑底形成炸裂反差。",
          noteEn: "High-energy #EEFF00 banner introducing the no-code Input keymap configurator software.",
          bounds: {
            desktop: { topPct: 73, heightPct: 13 },
            mobile: { topPct: 71, heightPct: 15 }
          }
        },
        {
          index: "06",
          nameZh: "积木几何标纯黑页脚",
          nameEn: "Modular-Glyph Black Footer",
          layoutZh: "黑底积木脚",
          layoutEn: "Dark Footer",
          noteZh: "纯黑底栏陈列蓝黄几何积木符号（+ / o / r）、核心导航按钮及精简版权合规信息。",
          noteEn: "Obsidian footer showcasing blue/yellow geometric brand glyphs, nav pills, and legal notices.",
          bounds: {
            desktop: { topPct: 86, heightPct: 14 },
            mobile: { topPct: 86, heightPct: 14 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "work-louder-sec-01",
      index: "01",
      nameZh: "晴空蓝模块化控制器首屏",
      nameEn: "Sky-Blue Modular Hero Card",
      selector: "<main>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/work-louder/sections/01-main.webp",
      noteZh: "纯黑外框包裹 24px 圆角晴空蓝卡片，悬浮双层键帽渲染搭配亮黄购买胶囊钮。",
      noteEn: "Pure black frame enveloping a rounded sky-blue poster hero with floating modular macro pads."
    },
    {
      id: "work-louder-sec-02",
      index: "02",
      nameZh: "Nomad 旋钮键盘炭灰海报卡",
      nameEn: "Nomad [E] Charcoal Poster",
      selector: "<section>",
      bbox: "1440 × 820px (y: 900px)",
      img: "/catalog/work-louder/sections/02-nomad.webp",
      noteZh: "深炭灰斜光棚拍突出双旋钮与彩色功能键，一秒传达硬核生产力玩具气质。",
      noteEn: "Charcoal studio render highlighting dual dials and bold keycap accents on Nomad [E]."
    },
    {
      id: "work-louder-sec-03",
      index: "03",
      nameZh: "Creator Board 暗蓝海报卡",
      nameEn: "Creator Board Dark-Blue Card",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1800px)",
      img: "/catalog/work-louder/sections/03-creator.webp",
      noteZh: "深海蓝底面凸显简洁黑色编码板与三枚可编程大旋钮。",
      noteEn: "Deep-blue showcase card centering the sleek black Creator Board with precision dials."
    },
    {
      id: "work-louder-sec-04",
      index: "04",
      nameZh: "几何积木标纯黑页脚",
      nameEn: "Geometric Modular Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 689px (y: 4200px)",
      img: "/catalog/work-louder/sections/04-footer.webp",
      noteZh: "纯黑底板上以蓝黄积木符号、胶囊跳转按钮与社媒图标干脆收束全页。",
      noteEn: "Obsidian footer unifying playful blue/yellow geometric glyphs with clean utility links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑深空主画布",
      roleEn: "Pure Obsidian Canvas",
      cssVar: "--brand-canvas",
      hex: "#000000",
      share: "99.6%"
    },
    {
      roleZh: "荧光亮黄行动主色",
      roleEn: "Acid-Yellow Accent",
      cssVar: "--brand-accent",
      hex: "#EEFF00",
      share: "0.5%"
    },
    {
      roleZh: "电光蓝积木标识色",
      roleEn: "Electric Blue Glyph",
      cssVar: "--brand-blue",
      hex: "#065BFF",
      share: "0.5%"
    },
    {
      roleZh: "纯白标题主墨",
      roleEn: "Primary White Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "0.5%"
    },
    {
      roleZh: "中性浅灰卡片底",
      roleEn: "Soft Studio Gray",
      cssVar: "--brand-gray",
      hex: "#EEEEEE",
      share: "0.5%"
    },
    {
      roleZh: "暗底银灰次级字",
      roleEn: "Muted Silver Copy",
      cssVar: "--brand-muted",
      hex: "#ADADAD",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "HK Nova Medium",
      freeAlternative: "Space Grotesk",
      size: "56px",
      weight: "500",
      lineHeight: "61.6px (1.10)",
      tracking: "-1.68px (-0.03em)",
      cssSnippet: 'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.1; letter-spacing: -0.03em; color: #FFFFFF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "HK Nova Regular",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "22px (1.38)",
      tracking: "-0.48px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.38; color: #FFFFFF;'
    },
    {
      level: "Badge & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "600",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; font-weight: 600; color: #000000;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "荧光亮黄胶囊主钮（Buy now）",
      targetEn: "Acid-Yellow Full-Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · padding: 0 18px",
      cssSnippet: "height: 36px; padding: 0 18px; border-radius: 9999px; background: #EEFF00; color: #000000; font-size: 13px; font-weight: 700;"
    },
    {
      targetZh: "大圆角硬件海报展示卡",
      targetEn: "24px Hardware Poster Card",
      radius: "24px",
      border: "none",
      shadow: "none",
      extra: "overflow: hidden · padding: 48px",
      cssSnippet: "border-radius: 24px; overflow: hidden; padding: 48px; background: #141414;"
    },
    {
      targetZh: "纯黑悬浮极简顶栏",
      targetEn: "Minimal Black Overlay Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 64px · background: #000000",
      cssSnippet: "height: 64px; background: #000000; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "荧光亮黄核心主按钮（Buy now）",
      targetEn: "Acid-Yellow Primary Pill CTA",
      restBg: "#EEFF00",
      restBorder: "#EEFF00",
      restColor: "#000000",
      hoverBg: "#065BFF",
      hoverBorder: "#065BFF",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".wl-cta { background: #EEFF00; color: #000000; border-radius: 9999px; transition: all 180ms ease; }\n.wl-cta:hover { background: #065BFF; color: #FFFFFF; }"
    },
    {
      targetZh: "暗底描边胶囊导航钮（Learn more）",
      targetEn: "Dark Ghost Capsule Link",
      restBg: "#141414",
      restBorder: "#3A3A3A",
      restColor: "#FFFFFF",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#000000",
      transition: "180ms ease",
      cssSnippet: ".wl-ghost { background: #141414; color: #FFFFFF; border: 1px solid #3A3A3A; border-radius: 9999px; transition: all 180ms ease; }\n.wl-ghost:hover { background: #FFFFFF; color: #000000; }"
    }
  ]
};
