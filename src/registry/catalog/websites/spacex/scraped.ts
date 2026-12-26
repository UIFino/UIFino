import type { CatalogScrapedData } from "@/core/design-md";

export const spacexScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "发射首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.spacex.com/",
      desktopImg: "/catalog/spacex/pages/home-desktop.jpg",
      mobileImg: "/catalog/spacex/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全透明悬浮顶栏与发射倒计时",
          nameEn: "Translucent Launch Header",
          layoutZh: "单栏悬浮条",
          layoutEn: "Floating Bar",
          noteZh: "高 70px，直接叠置于火箭发射塔首屏之上，左置矢量 SpaceX 字标，右侧嵌细框 T-倒计时入口。",
          noteEn: "70px translucent header over the launchpad hero uniting the SpaceX wordmark, uppercase nav, and countdown chip.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.83 },
            mobile: { topPct: 0, heightPct: 0.86 }
          }
        },
        {
          index: "02",
          nameZh: "星舰第 16 次飞行满幅首屏",
          nameEn: "Starship Flight 16 Hero",
          layoutZh: "左下压字图",
          layoutEn: "Launch Hero",
          noteZh: "发射台喷涌浓烟的满幅电影级实拍，左下角排布等宽任务日期、70px 标题与高对比白底 Watch 按钮。",
          noteEn: "Full-bleed launchpad plume photography anchoring a crisp date eyebrow, 70px title, and stark white Watch button.",
          bounds: {
            desktop: { topPct: 0.83, heightPct: 10.17 },
            mobile: { topPct: 0.86, heightPct: 10.14 }
          }
        },
        {
          index: "03",
          nameZh: "火星与多行星生命双章节",
          nameEn: "Don't Panic & Mars Chapters",
          layoutZh: "双幅暗调屏",
          layoutEn: "Mission Bands",
          noteZh: "连续衔接太空公路星际视角与深红火星晨昏线实拍，传递跨行星宏大叙事。",
          noteEn: "Full-bleed sequential bands pairing deep-space vehicle imagery with a dramatic lit Mars horizon.",
          bounds: {
            desktop: { topPct: 11.0, heightPct: 22.0 },
            mobile: { topPct: 11.0, heightPct: 22.5 }
          }
        },
        {
          index: "04",
          nameZh: "可回收火箭与发射服务双屏",
          nameEn: "Reusability & Launch Services",
          layoutZh: "左右交替幕",
          layoutEn: "Split Missions",
          noteZh: "夕阳塔架与暗夜轨迹长曝交替展现猎鹰系列高可靠商业发射实力。",
          noteEn: "Sunset launchpad towers and orbital ascent trails highlighting reusable rocket leadership.",
          bounds: {
            desktop: { topPct: 33.0, heightPct: 22.5 },
            mobile: { topPct: 33.5, heightPct: 22.5 }
          }
        },
        {
          index: "05",
          nameZh: "载人航天宇航员特写章节",
          nameEn: "Human Spaceflight Chapter",
          layoutZh: "人像满幅幕",
          layoutEn: "Crew Feature",
          noteZh: "舱内面罩反光宇航员特写配合简洁反白大标与行动入口，聚焦载人探索。",
          noteEn: "Close-up pressurized helmet portrait framing the Advancing Human Spaceflight chapter.",
          bounds: {
            desktop: { topPct: 55.5, heightPct: 11.5 },
            mobile: { topPct: 56.0, heightPct: 11.5 }
          }
        },
        {
          index: "06",
          nameZh: "星链通信与轨道算力三章",
          nameEn: "Starlink & Orbital Compute",
          layoutZh: "三连满幅屏",
          layoutEn: "Tech Chapters",
          noteZh: "连续呈现高速卫星宽带、地面超算中心与轨道计算三大前沿基础设施篇章。",
          noteEn: "Three crisp dark-field bands covering Starlink broadband, supercomputing clusters, and orbital compute.",
          bounds: {
            desktop: { topPct: 67.0, heightPct: 27.5 },
            mobile: { topPct: 67.5, heightPct: 27.5 }
          }
        },
        {
          index: "07",
          nameZh: "纯黑单行极简品牌页脚",
          nameEn: "Minimal Black Legal Footer",
          layoutZh: "单行暗页脚",
          layoutEn: "Black Footer",
          noteZh: "极简纯黑单排收束社媒链接、隐私政策与 © SpaceX 版权标识，毫无多余噪点。",
          noteEn: "Stark single-band #000000 footer aligning social icons, compliance links, and copyright notice.",
          bounds: {
            desktop: { topPct: 94.5, heightPct: 5.5 },
            mobile: { topPct: 95.0, heightPct: 5.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "spacex-sec-01",
      index: "01",
      nameZh: "悬浮透明顶栏与倒计时条",
      nameEn: "Floating Launch Top Header",
      selector: "<header>",
      bbox: "1440 × 70px (y: 0px)",
      img: "/catalog/spacex/sections/01-header.webp",
      noteZh: "高 70px，极细宽距菜单配右上角发射倒计时状态边框。",
      noteEn: "70px transparent header pairing crisp uppercase navigation with the live countdown chip."
    },
    {
      id: "spacex-sec-02",
      index: "02",
      nameZh: "星舰第 16 次飞行发射台",
      nameEn: "Starship Flight 16 Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 70px)",
      img: "/catalog/spacex/sections/02-starship.webp",
      noteZh: "840px 实拍聚焦发射尾焰浓烟与左下高对比白底按钮。",
      noteEn: "840px cinematic launchpad band anchored by crisp white type and a compact Watch CTA."
    },
    {
      id: "spacex-sec-03",
      index: "03",
      nameZh: "多行星火星晨昏线幕墙",
      nameEn: "Making Life Multiplanetary",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1720px)",
      img: "/catalog/spacex/sections/03-mars.webp",
      noteZh: "极致黑空托出赤红火星半影轮廓，视觉张力十足。",
      noteEn: "Deep-black void spotlighting a dramatic lit Mars crescent behind crisp mission copy."
    },
    {
      id: "spacex-sec-04",
      index: "04",
      nameZh: "可回收火箭暮光塔架章节",
      nameEn: "Space Technology Tower Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2700px)",
      img: "/catalog/spacex/sections/04-technology.webp",
      noteZh: "冷蓝暮空与橙暖发射光影交织，突出重型工程尺度感。",
      noteEn: "Twilight launch complex framing steel infrastructure with clean geometric copy."
    },
    {
      id: "spacex-sec-05",
      index: "05",
      nameZh: "载人航天头盔特写章节",
      nameEn: "Human Spaceflight Portrait",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4475px)",
      img: "/catalog/spacex/sections/05-human.webp",
      noteZh: "太空暗舱内高清晰宇航员肖像赋予硬核工程人文温度。",
      noteEn: "Intimate helmet portrait balancing orbital engineering rigor with human presence."
    },
    {
      id: "spacex-sec-06",
      index: "06",
      nameZh: "星链卫星通信基础设施章",
      nameEn: "Starlink Broadband Chapter",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5375px)",
      img: "/catalog/spacex/sections/06-starlink.webp",
      noteZh: "低轨弧光地球背景直述高速太空互联网覆盖能力。",
      noteEn: "Low-Earth-orbit horizon frame highlighting global high-speed Starlink connectivity."
    }
  ],
  measuredColors: [
    {
      roleZh: "极致纯黑深空底",
      roleEn: "Pure Orbital Black",
      cssVar: "--brand-canvas",
      hex: "#000000",
      share: "82.4%"
    },
    {
      roleZh: "冷白星光主字色",
      roleEn: "Starlight White Ink",
      cssVar: "--brand-ink",
      hex: "#F0F0FA",
      share: "6.8%"
    },
    {
      roleZh: "炭灰深空次层",
      roleEn: "Orbital Surface Charcoal",
      cssVar: "--brand-surface",
      hex: "#0B0B0D",
      share: "5.2%"
    },
    {
      roleZh: "高纯白主操作钮",
      roleEn: "Stark White Action Fill",
      cssVar: "--brand-accent",
      hex: "#FFFFFF",
      share: "3.1%"
    },
    {
      roleZh: "冷银灰说明文字",
      roleEn: "Silver Muted Metadata",
      cssVar: "--brand-muted",
      hex: "#A0A0AD",
      share: "1.6%"
    },
    {
      roleZh: "微透细框状态线",
      roleEn: "Hairline Countdown Border",
      cssVar: "--brand-border",
      hex: "#2C2C32",
      share: "0.9%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "D-DIN",
      freeAlternative: "Space Grotesk",
      size: "70px",
      weight: "400",
      lineHeight: "74px (1.05)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 70px; font-weight: 400; line-height: 1.05; letter-spacing: 0.02em; color: #F0F0FA;'
    },
    {
      level: "H2 Nav & Chip",
      detectedFamily: "D-DIN",
      freeAlternative: "Inter",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.08em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: #F0F0FA;'
    },
    {
      level: "Date Eyebrow",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0.06em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; font-weight: 400; letter-spacing: 0.06em; color: #A0A0AD;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "高对比纯白实心主按钮（Watch）",
      targetEn: "Compact White Launch CTA",
      radius: "2px",
      border: "1px solid #FFFFFF",
      shadow: "none",
      extra: "height: 36px · padding: 0 20px",
      cssSnippet: "height: 36px; padding: 0 20px; border-radius: 2px; background: #FFFFFF; color: #000000; font-size: 12px; font-weight: 600;"
    },
    {
      targetZh: "顶栏细框发射倒计时胶囊",
      targetEn: "Framed Launch Countdown Chip",
      radius: "2px",
      border: "1px solid rgba(255,255,255,0.28)",
      shadow: "none",
      extra: "height: 28px · padding: 0 12px",
      cssSnippet: "height: 28px; padding: 0 12px; border-radius: 2px; background: rgba(0,0,0,0.45); border: 1px solid rgba(255,255,255,0.28); font-size: 11px; color: #F0F0FA;"
    },
    {
      targetZh: "满幅航天任务章节容器",
      targetEn: "Full-Bleed Mission Section",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "background: #000000 · width: 100%",
      cssSnippet: "background: #000000; border-radius: 0px; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "白底实心任务按钮",
      targetEn: "Solid White Mission CTA",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#000000",
      hoverBg: "transparent",
      hoverBorder: "#FFFFFF",
      hoverColor: "#FFFFFF",
      transition: "250ms ease",
      cssSnippet: ".sx-btn { background: #FFFFFF; color: #000000; border: 1px solid #FFFFFF; transition: all 250ms ease; }\n.sx-btn:hover { background: transparent; color: #FFFFFF; }"
    },
    {
      targetZh: "透明细框次级按钮",
      targetEn: "Translucent Outline Button",
      restBg: "transparent",
      restBorder: "#F0F0FA",
      restColor: "#F0F0FA",
      hoverBg: "#F0F0FA",
      hoverBorder: "#F0F0FA",
      hoverColor: "#000000",
      transition: "250ms ease",
      cssSnippet: ".sx-ghost { background: transparent; color: #F0F0FA; border: 1px solid #F0F0FA; transition: all 250ms ease; }\n.sx-ghost:hover { background: #F0F0FA; color: #000000; }"
    }
  ]
};
