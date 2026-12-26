import type { CatalogScrapedData } from "@/core/design-md";

export const celestiaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://celestia.org/",
      desktopImg: "/catalog/celestia/pages/home-desktop.webp",
      mobileImg: "/catalog/celestia/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深空暗黑顶部导航栏",
          nameEn: "Dark Space Navigation Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "65px 通透暗黑顶栏承载白色 Celestia 天体徽标、精简导航与纯白胶囊 Get in Touch 主按钮。",
          noteEn: "Translucent 65px dark header housing the white Celestia mark, crisp nav links, and pill Get in Touch button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.86 },
            mobile: { topPct: 0, heightPct: 0.56 }
          }
        },
        {
          index: "02",
          nameZh: "光纤环形主视觉与性能条",
          nameEn: "Fiber Torus Hero & Specs",
          layoutZh: "居中暗主屏",
          layoutEn: "Centered Hero",
          noteZh: "深邃 #040207 黑空舞台呈现发光紫白光纤圆环与 56px Escape Velocity 标题，底部紧接 1.2ms / 625M+ TPS / 25 Chains 实测指标。",
          noteEn: "Deep #040207 space canvas spotlighting a glowing fiber torus, 56px headline, and latency/TPS metrics.",
          bounds: {
            desktop: { topPct: 0.86, heightPct: 16.14 },
            mobile: { topPct: 0.56, heightPct: 11.44 }
          }
        },
        {
          index: "03",
          nameZh: "投资背书与 20+ 链生态带",
          nameEn: "$155M Backing & 20+ Chains",
          layoutZh: "反白指标带",
          layoutEn: "Contrast Band",
          noteZh: "切换至高反差 #FDFCFF 纯净白底展示 $155M 融资与单色机构墙，再承接暗底生态卡片与彩色网络标志。",
          noteEn: "High-contrast #FDFCFF white proof band highlighting $155M backing above dark ecosystem chain cards.",
          bounds: {
            desktop: { topPct: 17.0, heightPct: 18.0 },
            mobile: { topPct: 12.0, heightPct: 14.0 }
          }
        },
        {
          index: "04",
          nameZh: "吞吐基准对比与技术特质",
          nameEn: "Throughput Charts & Pillars",
          layoutZh: "白暗对比区",
          layoutEn: "Light + Dark",
          noteZh: "浅底清晰条形图对比支付吞吐量与毫秒延迟，随后切入暗底三栏线框架构优势面板。",
          noteEn: "Crisp light-mode benchmark bars followed by a dark 3-column architectural feature band.",
          bounds: {
            desktop: { topPct: 35.0, heightPct: 24.0 },
            mobile: { topPct: 26.0, heightPct: 25.0 }
          }
        },
        {
          index: "05",
          nameZh: "核心团队与模块化区块空间",
          nameEn: "Team & Blockspace Offerings",
          layoutZh: "卡片陈列带",
          layoutEn: "Product Cards",
          noteZh: "并列展示核心协议作者与 Private / Fibre Blockspace 两大产品线的几何光栅插图。",
          noteEn: "Highlights core research leadership plus Private and Fibre Blockspace cards with geometric line art.",
          bounds: {
            desktop: { topPct: 59.0, heightPct: 21.0 },
            mobile: { topPct: 51.0, heightPct: 22.0 }
          }
        },
        {
          index: "06",
          nameZh: "最新资讯、转化带与暗黑页脚",
          nameEn: "News, CTA Band & Dark Footer",
          layoutZh: "资讯加页脚",
          layoutEn: "News + Footer",
          noteZh: "三列暗底最新动态衔接定制链转化横幅与完整四列站点地图页脚。",
          noteEn: "3-column dark news rail transitioning into the closing CTA band and clean dark footer.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 73.0, heightPct: 27.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "celestia-sec-01",
      index: "01",
      nameZh: "深空暗黑顶部导航栏",
      nameEn: "Dark Space Top Bar",
      selector: "<header>",
      bbox: "1440 × 65px (y: 0px)",
      img: "/catalog/celestia/sections/01-header.webp",
      noteZh: "65px 无边框深黑顶栏承载简洁导航与纯白高反差胶囊主按钮。",
      noteEn: "Minimal 65px dark header balancing crisp navigation links with a white pill CTA."
    },
    {
      id: "celestia-sec-02",
      index: "02",
      nameZh: "光纤圆环速度主题首屏",
      nameEn: "Fiber Torus Speed Hero",
      selector: '<section class="hero-torus">',
      bbox: "1440 × 840px (y: 65px)",
      img: "/catalog/celestia/sections/02-section.webp",
      noteZh: "以紫白光学圆环隐喻毫秒级数据可用性网络，主标题居中克制有力。",
      noteEn: "Luminous violet-white fiber ring expressing millisecond-scale throughput with editorial poise."
    },
    {
      id: "celestia-sec-03",
      index: "03",
      nameZh: "反白 $155M 机构融资背书带",
      nameEn: "High-Contrast $155M Backing",
      selector: '<section class="backing-band">',
      bbox: "1440 × 519px (y: 1270px)",
      img: "/catalog/celestia/sections/03-section.webp",
      noteZh: "在纯黑叙事中插入 #FDFCFF 纯白横带，放大 $155M 融资金额与投资机构阵营。",
      noteEn: "Stark #FDFCFF white break isolating the $155M funding milestone and institutional investor rail."
    },
    {
      id: "celestia-sec-04",
      index: "04",
      nameZh: "20+ 合作链生态卡与图标带",
      nameEn: "20+ Rollup Ecosystem Showcase",
      selector: '<section class="ecosystem">',
      bbox: "1440 × 840px (y: 1789px)",
      img: "/catalog/celestia/sections/04-section.webp",
      noteZh: "暗色高质感案例卡片配底部彩色生态图标队列，清晰展示多链格局。",
      noteEn: "Curated dark ecosystem cards above a balanced row of participating chain emblems."
    },
    {
      id: "celestia-sec-05",
      index: "05",
      nameZh: "吞吐基准白底数据对比卡",
      nameEn: "TPS & Latency Benchmark Cards",
      selector: '<section class="benchmarks">',
      bbox: "1440 × 826px (y: 2633px)",
      img: "/catalog/celestia/sections/05-section.webp",
      noteZh: "浅底清朗双列基准卡直观凸显 625M+ TPS 与亚毫秒延迟差距。",
      noteEn: "Clean light benchmark cards spotlighting 625M+ TPS and millisecond latency advantages."
    },
    {
      id: "celestia-sec-06",
      index: "06",
      nameZh: "深黑细线架构特性三栏",
      nameEn: "Dark 3-Col Architecture Grid",
      selector: '<section class="architecture">',
      bbox: "1440 × 840px (y: 3459px)",
      img: "/catalog/celestia/sections/06-section.webp",
      noteZh: "精细线框几何图形配三等列暗色特性阐述，极具底层协议硬核美感。",
      noteEn: "Crisp hairline wireframe geometry framing three core modular blockchain advantages."
    }
  ],
  measuredColors: [
    {
      roleZh: "深空曜石暗黑全局画布",
      roleEn: "Deep Obsidian Canvas",
      cssVar: "--cel-canvas",
      hex: "#040207",
      share: "71.3%"
    },
    {
      roleZh: "反白背书与基准区块底",
      roleEn: "Stark Off-White Band",
      cssVar: "--cel-light",
      hex: "#FDFCFF",
      share: "16.9%"
    },
    {
      roleZh: "纯黑深层媒体底板",
      roleEn: "Pure Void Black",
      cssVar: "--cel-void",
      hex: "#000000",
      share: "6.9%"
    },
    {
      roleZh: "纯净白胶囊按钮主色",
      roleEn: "Pure White Action",
      cssVar: "--cel-white",
      hex: "#FFFFFF",
      share: "3.4%"
    },
    {
      roleZh: "幽邃暗紫层次过渡底",
      roleEn: "Midnight Violet Tint",
      cssVar: "--cel-surface",
      hex: "#0E0B16",
      share: "1.0%"
    },
    {
      roleZh: "星云紫发光点缀主色",
      roleEn: "Celestia Violet Accent",
      cssVar: "--cel-accent",
      hex: "#7C68F2",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "nuberNextWide",
      freeAlternative: "Space Grotesk",
      size: "56px",
      weight: "500",
      lineHeight: "61.6px (1.10)",
      tracking: "-2.24px (-0.04em)",
      cssSnippet: 'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.1; letter-spacing: -0.04em; color: #FDFCFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "nuberNextWide",
      freeAlternative: "Space Grotesk",
      size: "40px",
      weight: "500",
      lineHeight: "50px (1.25)",
      tracking: "-1px (-0.025em)",
      cssSnippet: 'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.25; letter-spacing: -0.025em; color: #120E1F;'
    },
    {
      level: "Body Copy",
      detectedFamily: "nuberNext",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "25.2px (1.40)",
      tracking: "-0.18px (-0.01em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.4; color: #E8EBEF;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "robotoMono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "24px (1.85)",
      tracking: "normal",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 400; font-variant-numeric: tabular-nums; color: #A39CB8;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白全圆角胶囊主按钮（Get in Touch）",
      targetEn: "White Full-Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · padding: 0 20px",
      cssSnippet: "height: 36px; padding: 0 20px; border-radius: 9999px; background: #FFFFFF; color: #0E1014; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "暗底细框生态展示卡片",
      targetEn: "Dark Hairline Ecosystem Card",
      radius: "12px",
      border: "1px solid #231D33",
      shadow: "none",
      extra: "background: #0E0B16 · minimal framing",
      cssSnippet: "border-radius: 12px; background: #0E0B16; border: 1px solid #231D33; padding: 24px;"
    },
    {
      targetZh: "反白性能基准对比卡片",
      targetEn: "Light Benchmark Comparison Card",
      radius: "12px",
      border: "1px solid #DFDCEB",
      shadow: "none",
      extra: "background: #FDFCFF · tabular data",
      cssSnippet: "border-radius: 12px; background: #FDFCFF; border: 1px solid #DFDCEB; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白胶囊主按钮",
      targetEn: "White Pill Button",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#0E1014",
      hoverBg: "#C49CFF",
      hoverBorder: "#C49CFF",
      hoverColor: "#120726",
      transition: "200ms cubic-bezier(0, 0, 0.2, 1)",
      cssSnippet: ".cel-btn { background: #FFFFFF; color: #0E1014; border-radius: 9999px; transition: background-color 200ms ease; }\n.cel-btn:hover { background: #C49CFF; color: #120726; }"
    },
    {
      targetZh: "暗底细框次级按钮",
      targetEn: "Dark Ghost Button",
      restBg: "transparent",
      restBorder: "#231D33",
      restColor: "#F5F3FA",
      hoverBg: "#0E0B16",
      hoverBorder: "#7C68F2",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".cel-ghost { background: transparent; border: 1px solid #231D33; color: #F5F3FA; border-radius: 9999px; transition: all 200ms ease; }\n.cel-ghost:hover { background: #0E0B16; border-color: #7C68F2; }"
    }
  ]
};
