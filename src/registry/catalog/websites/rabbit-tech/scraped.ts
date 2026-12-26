import type { CatalogScrapedData } from "@/core/design-md";

export const rabbitTechScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1000px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.rabbit.tech/",
      desktopImg: "/catalog/rabbit-tech/pages/home-desktop.jpg",
      mobileImg: "/catalog/rabbit-tech/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "国际橙通栏顶栏",
          nameEn: "International Orange Header",
          layoutZh: "橙底单行栏",
          layoutEn: "Orange Top Bar",
          noteZh: "实测高度 65px，满幅高亮国际橙（#FF5705）配全小写 rabbit 字标、黑色 new OS3 胶囊、六项导航与购物袋图标。",
          noteEn: "Measured 65px solid international-orange (#FF5705) header with lowercase rabbit wordmark, OS3 badge, and bag icon.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.56 },
            mobile: { topPct: 0, heightPct: 0.8 }
          }
        },
        {
          index: "02",
          nameZh: "棚拍视频与 OS3 首屏宣言",
          nameEn: "Studio Film & OS3 Hero",
          layoutZh: "棚拍接大字",
          layoutEn: "Film + Display",
          noteZh: "顶部硬件棚拍横幅配橙色播放圆钮，下方冷工业灰（#D5D8DC）画布居中排布 128px 纤细标题与橙色全圆胶囊。",
          noteEn: "Studio video banner with orange play puck above a #D5D8DC industrial-gray stage with 128px ultra-light type and orange pill.",
          bounds: {
            desktop: { topPct: 0.56, heightPct: 7.19 },
            mobile: { topPct: 0.8, heightPct: 6.17 }
          }
        },
        {
          index: "03",
          nameZh: "意图驱动交互演示章",
          nameEn: "Intent-First OS Story",
          layoutZh: "左橙右文流",
          layoutEn: "Orange Split Chat",
          noteZh: "左侧 72px 纤细橙色宣言配右侧阐释、三列使用场景及大圆角浅灰对话气泡演练流。",
          noteEn: "Left 72px ultra-light orange headline with right copy, 3-column scenario notes, and rounded light-gray task chat stream.",
          bounds: {
            desktop: { topPct: 7.75, heightPct: 14.51 },
            mobile: { topPct: 6.97, heightPct: 13.11 }
          }
        },
        {
          index: "04",
          nameZh: "托管模型起步说明",
          nameEn: "Hosted Model Free Start",
          layoutZh: "左标三栏条",
          layoutEn: "Split + 3 Cols",
          noteZh: "左右非对称阐述免密钥免费托管机制，下接三列起步/订阅/自有模型横排对照与定价直达链。",
          noteEn: "Asymmetric overview of zero-key hosted inference over a 3-column free/plan/BYO breakdown and pricing link.",
          bounds: {
            desktop: { topPct: 22.26, heightPct: 7.85 },
            mobile: { topPct: 20.08, heightPct: 11.68 }
          }
        },
        {
          index: "05",
          nameZh: "跨端续接与实拍场景章",
          nameEn: "Continuity & Multi-Device",
          layoutZh: "图文接棚拍",
          layoutEn: "Copy + Photography",
          noteZh: "连续两段左橙右黑排版配暗色笔记本与极简工作室摄影大图，演绎跨 Web、Telegram 与 r1 协同。",
          noteEn: "Consecutive orange-headline editorial blocks paired with atmospheric hardware photography across web, Telegram, and r1.",
          bounds: {
            desktop: { topPct: 30.11, heightPct: 28.23 },
            mobile: { topPct: 31.76, heightPct: 26.52 }
          }
        },
        {
          index: "06",
          nameZh: "模型矩阵与口袋 r1 特写",
          nameEn: "Model Bar & Pocket r1",
          layoutZh: "徽标加特写",
          layoutEn: "Model Strip + r1",
          noteZh: "列出多款兼容大模型图标带，下接手持橙色 r1 硬件特写摄影强化软硬一体记忆点。",
          noteEn: "Compatible LLM provider icon strip above a full-bleed handheld orange r1 hardware close-up.",
          bounds: {
            desktop: { topPct: 58.34, heightPct: 16.66 },
            mobile: { topPct: 58.28, heightPct: 14.72 }
          }
        },
        {
          index: "07",
          nameZh: "问答折叠列表与极简页脚",
          nameEn: "FAQ List & Minimal Footer",
          layoutZh: "问答加底栏",
          layoutEn: "FAQ + Compact Foot",
          noteZh: "十九条紧凑细线问答右配橙色加号圆点，下接橙色收口按钮与极简法律单行页脚。",
          noteEn: "Nineteen hairline FAQ rows with orange circular plus icons leading into a closing pill CTA and compact legal footer.",
          bounds: {
            desktop: { topPct: 75, heightPct: 25 },
            mobile: { topPct: 73, heightPct: 27 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.rabbit.tech/pricing",
      desktopImg: "/catalog/rabbit-tech/pages/pricing-desktop.webp",
      mobileImg: "/catalog/rabbit-tech/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "国际橙通栏顶栏",
          nameEn: "International Orange Header",
          layoutZh: "橙底单行栏",
          layoutEn: "Orange Top Bar",
          noteZh: "实测高度 65px，全站统一的 #FF5705 国际橙纯色顶栏。",
          noteEn: "Measured 65px solid #FF5705 orange navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.07 },
            mobile: { topPct: 0, heightPct: 1.67 }
          }
        },
        {
          index: "02",
          nameZh: "OS3 定价标题与免费起步带",
          nameEn: "OS3 Pricing & Free Tier",
          layoutZh: "居中起步带",
          layoutEn: "Centered Free Band",
          noteZh: "纤细全小写主标下以工业灰分隔线托出免费额度说明与橙色 try OS3 行动胶囊。",
          noteEn: "Ultra-light lowercase pricing heading above hairline-separated free usage details and orange try OS3 pill.",
          bounds: {
            desktop: { topPct: 2.07, heightPct: 27.18 },
            mobile: { topPct: 1.67, heightPct: 16.45 }
          }
        },
        {
          index: "03",
          nameZh: "月度三档与加量包矩阵",
          nameEn: "Monthly Plans & Extra Credits",
          layoutZh: "三列细线表",
          layoutEn: "3-Col Hairline",
          noteZh: "以极简水平细线划出 $20 / $99 / $199 三档月付及 $5 / $40 / $120 加量积分包，无多余卡片框。",
          noteEn: "Borderless 3-column hairline layout laying out $20/$99/$199 monthly tiers and $5/$40/$120 top-up packs.",
          bounds: {
            desktop: { topPct: 29.25, heightPct: 37.13 },
            mobile: { topPct: 18.12, heightPct: 44.27 }
          }
        },
        {
          index: "04",
          nameZh: "两种运行模式与计费须知",
          nameEn: "Run Modes & Billing Notes",
          layoutZh: "双栏细则带",
          layoutEn: "2-Col Policy Grid",
          noteZh: "两列对比托管模型与自有密钥模式，下方以橙色小标呈现月结、升降级与五小时限额说明。",
          noteEn: "Two-column comparison of hosted vs. custom models followed by orange-labeled billing terms.",
          bounds: {
            desktop: { topPct: 66.38, heightPct: 31.87 },
            mobile: { topPct: 62.39, heightPct: 33.98 }
          }
        },
        {
          index: "05",
          nameZh: "单行极简页脚",
          nameEn: "Compact Legal Footer",
          layoutZh: "单行细页脚",
          layoutEn: "Minimal Footer",
          noteZh: "工业灰细线下方单行排布订单追踪、条款隐私与版权信息。",
          noteEn: "Single-row industrial-gray footer holding order tracking, warranty, and legal links.",
          bounds: {
            desktop: { topPct: 98.25, heightPct: 1.75 },
            mobile: { topPct: 96.37, heightPct: 3.63 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/updates",
      url: "https://www.rabbit.tech/updates",
      desktopImg: "/catalog/rabbit-tech/pages/changelog-desktop.webp",
      mobileImg: "/catalog/rabbit-tech/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "国际橙通栏顶栏",
          nameEn: "International Orange Header",
          layoutZh: "橙底单行栏",
          layoutEn: "Orange Top Bar",
          noteZh: "实测高度 65px，高亮国际橙顶栏锚定全站硬件工业识别度。",
          noteEn: "Measured 65px solid orange header anchoring brand consistency.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.28 },
            mobile: { topPct: 0, heightPct: 1.12 }
          }
        },
        {
          index: "02",
          nameZh: "公开构建宣言与里程碑头",
          nameEn: "Building in Public Hero",
          layoutZh: "大标配筛选",
          layoutEn: "Display + Filter",
          noteZh: "巨幅纤细“building in public”标题配黑橙圆环标志及全量/里程碑双点筛选条。",
          noteEn: "Oversized ultra-light 'building in public' title paired with orange ring mark and update filter toggles.",
          bounds: {
            desktop: { topPct: 1.28, heightPct: 16.5 },
            mobile: { topPct: 1.12, heightPct: 11.11 }
          }
        },
        {
          index: "03",
          nameZh: "年份橙点垂直更新长轨",
          nameEn: "Orange-Dot Release Timeline",
          layoutZh: "单轨时间轴",
          layoutEn: "Vertical Timeline",
          noteZh: "按 2026 / 2025 / 2024 黑色年份胶囊分段，以实心橙点与白色圆角胶囊卡串起 18 条软硬件里程碑。",
          noteEn: "Year-badged vertical rail using solid orange nodes and white rounded cards across 18 hardware and OS milestones.",
          bounds: {
            desktop: { topPct: 17.78, heightPct: 77.28 },
            mobile: { topPct: 12.23, heightPct: 83.32 }
          }
        },
        {
          index: "04",
          nameZh: "持续交付收口与单行页脚",
          nameEn: "Closing Strip & Footer",
          layoutZh: "收口单行脚",
          layoutEn: "Closing + Footer",
          noteZh: "“rabbit keeps shipping”简短收口直连发行说明与单行版权底栏。",
          noteEn: "Brief 'rabbit keeps shipping' closer linking to release notes above the minimal legal footer.",
          bounds: {
            desktop: { topPct: 95.06, heightPct: 4.94 },
            mobile: { topPct: 95.55, heightPct: 4.45 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "rabbit-tech-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 65px (y: 0px)",
      img: "/catalog/rabbit-tech/sections/01-header.webp",
      nameZh: "满幅国际橙导航顶栏",
      nameEn: "Full-Bleed Orange Header",
      noteZh: "实测高度 65px，通栏 #FF5705 橙底配纯黑小写字体与黑胶囊 OS3 标记。",
      noteEn: "Measured 65px solid #FF5705 header carrying pure black lowercase navigation and dark OS3 badge."
    },
    {
      id: "rabbit-tech-sec-02",
      index: "02",
      selector: "<div>",
      bbox: "1440 × 835px (y: 65px)",
      img: "/catalog/rabbit-tech/sections/02-div.webp",
      nameZh: "棚拍横幅与 128px 纤细首屏",
      nameEn: "Studio Video & 128px Light Hero",
      noteZh: "顶部工作室棚拍配居中橙色播放钮，下方冷灰画布排布 128px 200 字重主标与橙色黑字全圆胶囊。",
      noteEn: "Studio banner with orange play puck above #D5D8DC canvas with 128px 200-weight display type and black-on-orange pill."
    },
    {
      id: "rabbit-tech-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 900px)",
      img: "/catalog/rabbit-tech/sections/03-section.webp",
      nameZh: "全小写橙标非对称宣言区",
      nameEn: "Lowercase Orange Manifesto Split",
      noteZh: "左侧 72px 纤细橙色标题与右侧极简黑字阐释形成强对比，下以 1px 细线承接三列场景短句。",
      noteEn: "Asymmetric 72px ultra-light orange heading beside concise black body copy and a 3-column hairline scenario strip."
    },
    {
      id: "rabbit-tech-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2584px)",
      img: "/catalog/rabbit-tech/sections/04-section.webp",
      nameZh: "免密钥托管模型三栏说明",
      nameEn: "Zero-Key Hosted Model Trio",
      noteZh: "冷灰平面不加卡片外框，仅靠左对齐橙标、黑正文与细分隔线呈现三套运行路径。",
      noteEn: "Cardless industrial-gray layout relying solely on hairline dividers and orange micro-headings for three usage paths."
    },
    {
      id: "rabbit-tech-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3495px)",
      img: "/catalog/rabbit-tech/sections/05-section.webp",
      nameZh: "上下文续接与硬件摄影带",
      nameEn: "Persistent Memory & Hardware Shot",
      noteZh: "延续统一左橙右黑网格比例，无缝衔接近景笔记本屏幕实拍画面。",
      noteEn: "Consistent asymmetric typography grid flowing directly into moody close-up hardware photography."
    },
    {
      id: "rabbit-tech-sec-06",
      index: "06",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5143px)",
      img: "/catalog/rabbit-tech/sections/06-section.webp",
      nameZh: "跨端运行能力三列阐述",
      nameEn: "Cross-Surface Execution Grid",
      noteZh: "纯平面三列说明 Web、本地电脑与系统级接管能力，下方以棚拍灯具留白转场。",
      noteEn: "Flat 3-column breakdown of web, local machine, and OS-level execution transitioning into studio lighting photography."
    }
  ],
  measuredColors: [
    { roleZh: "冷工业灰主画布", roleEn: "Industrial Gray Canvas", cssVar: "--brand-canvas", hex: "#D5D8DC", share: "86.5%" },
    { roleZh: "浅灰气泡卡片面", roleEn: "Light Pill Surface", cssVar: "--brand-surface", hex: "#E6E8EB", share: "6.4%" },
    { roleZh: "国际橙顶栏焦点", roleEn: "International Orange", cssVar: "--brand-accent", hex: "#FF5705", share: "3.2%" },
    { roleZh: "橙红强调文字色", roleEn: "Signal Orange Ink", cssVar: "--brand-orange-ink", hex: "#FF5C00", share: "1.8%" },
    { roleZh: "纯黑正文与主标", roleEn: "Pure Black Primary Ink", cssVar: "--brand-ink", hex: "#000000", share: "1.4%" },
    { roleZh: "中灰结构分隔线", roleEn: "Industrial Hairline", cssVar: "--brand-border", hex: "#B7BCC2", share: "0.7%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Power Grotesk",
      freeAlternative: "Space Grotesk",
      size: "128px",
      weight: "200",
      lineHeight: "115.2px (0.90)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Space Grotesk", sans-serif; font-size: 128px; font-weight: 300; line-height: 0.9; letter-spacing: -0.02em; color: #000000;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Power Grotesk",
      freeAlternative: "Space Grotesk",
      size: "72px",
      weight: "200",
      lineHeight: "67px (0.93)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Space Grotesk", sans-serif; font-size: 72px; font-weight: 300; line-height: 0.93; letter-spacing: -0.02em; color: #FF5C00;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Power Grotesk",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #000000;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "JetBrains Mono", monospace; font-size: 12px; font-weight: 400; line-height: 1.5; color: #454A50;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "国际橙黑字全圆胶囊主钮（try OS3）",
      targetEn: "Orange Black-Ink Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 54px · bg: #FF5705 · ink: #000000",
      cssSnippet: "height: 54px; padding: 0 32px; border-radius: 9999px; background: #FF5705; color: #000000; font-weight: 400;"
    },
    {
      targetZh: "浅灰对话示例圆角容器",
      targetEn: "Light Gray Prompt Bubble",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "bg: #E6E8EB · flat industrial matte",
      cssSnippet: "border-radius: 16px; background: #E6E8EB; color: #454A50; padding: 20px 24px;"
    },
    {
      targetZh: "更新日志白色时间轴卡片",
      targetEn: "Timeline White Milestone Card",
      radius: "12px",
      border: "1px solid #C6CACF",
      shadow: "none",
      extra: "bg: #ECEEF0 · paired with 12px orange dot",
      cssSnippet: "border-radius: 12px; background: #ECEEF0; border: 1px solid #C6CACF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "国际橙全圆主胶囊",
      targetEn: "International Orange Pill",
      restBg: "#FF5705",
      restBorder: "none",
      restColor: "#000000",
      hoverBg: "#FF6B22",
      hoverBorder: "none",
      hoverColor: "#000000",
      transition: "180ms ease",
      cssSnippet: ".rabbit-pill { background: #FF5705; color: #000000; border-radius: 9999px; transition: background-color 180ms ease; }\n.rabbit-pill:hover { background: #FF6B22; }"
    },
    {
      targetZh: "问答行橙色加号触发器",
      targetEn: "FAQ Orange Plus Row",
      restBg: "transparent",
      restBorder: "#B7BCC2",
      restColor: "#000000",
      hoverBg: "#DFE2E6",
      hoverBorder: "#FF5705",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".rabbit-faq-row { border-bottom: 1px solid #B7BCC2; transition: background-color 150ms ease; }\n.rabbit-faq-row:hover { background: #DFE2E6; }"
    }
  ]
};
