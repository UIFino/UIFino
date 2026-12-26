import type { CatalogScrapedData } from "@/core/design-md";

export const humeAiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.hume.ai/",
      desktopImg: "/catalog/hume-ai/pages/home-desktop.webp",
      mobileImg: "/catalog/hume-ai/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖炭全局公告与导航栏",
          nameEn: "Warm Charcoal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测 92px 含顶部细公告条与 56px 暖炭（#1E1E1D）导航栏，左侧点阵 hume 徽标，右侧白底胶囊 Talk to Hume 按钮。",
          noteEn: "92px combined announcement strip and 56px #1E1E1D header featuring the hume dotted logo and pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.19 },
            mobile: { topPct: 0, heightPct: 0.83 }
          }
        },
        {
          index: "02",
          nameZh: "音频决策模型首屏与数据卡",
          nameEn: "Audio-Native Hero & Metrics",
          layoutZh: "居中叠卡片",
          layoutEn: "Hero + Cards",
          noteZh: "暖炭底居中 58px 轻衬线标题，下方重叠浅象牙三栏通话演示卡与科研指标带。",
          noteEn: "Centered 58px light serif title over #1E1E1D overlapping ivory call-demo cards and proof metrics.",
          bounds: {
            desktop: { topPct: 1.19, heightPct: 19.05 },
            mobile: { topPct: 0.83, heightPct: 19.66 }
          }
        },
        {
          index: "03",
          nameZh: "语音情感叙事图文分栏",
          nameEn: "Voice Beyond Words Feature",
          layoutZh: "双栏图文区",
          layoutEn: "2-Col Split",
          noteZh: "极简暖白背景托起左侧衬线短句与右侧真人对话剧照。",
          noteEn: "Clean warm-white band pairing restrained serif copy with candid conversational photography.",
          bounds: {
            desktop: { topPct: 20.24, heightPct: 10.44 },
            mobile: { topPct: 20.49, heightPct: 6.86 }
          }
        },
        {
          index: "04",
          nameZh: "单一模型架构对比区",
          nameEn: "Pipeline vs One Model Band",
          layoutZh: "双卡架构图",
          layoutEn: "2-Col Compare",
          noteZh: "左右对比复杂碎片管线与统一结构化音频决策模型输出。",
          noteEn: "Side-by-side schematic comparing fragmented pipelines with unified structured outputs.",
          bounds: {
            desktop: { topPct: 30.68, heightPct: 11.68 },
            mobile: { topPct: 27.35, heightPct: 9.83 }
          }
        },
        {
          index: "05",
          nameZh: "暖炭统一评测平台界面",
          nameEn: "Dark Evaluation Platform UI",
          layoutZh: "暗色样机区",
          layoutEn: "Dark Console",
          noteZh: "切换至深炭章节展示语音模型与智能体评测工作台界面。",
          noteEn: "Velvety charcoal chapter showcasing the voice model and agent evaluation workspace.",
          bounds: {
            desktop: { topPct: 42.36, heightPct: 10.3 },
            mobile: { topPct: 37.18, heightPct: 8.8 }
          }
        },
        {
          index: "06",
          nameZh: "主流模型实测榜单图表",
          nameEn: "Voice Model Benchmark Chart",
          layoutZh: "横向对比条",
          layoutEn: "Bench Bars",
          noteZh: "纯白底细横线对齐多个前沿语音模型真实场景对比进度条。",
          noteEn: "Crisp hairline horizontal bar chart comparing leading voice models on real-world tasks.",
          bounds: {
            desktop: { topPct: 52.66, heightPct: 11.08 },
            mobile: { topPct: 45.98, heightPct: 12.02 }
          }
        },
        {
          index: "07",
          nameZh: "语音基础设施与研究故事",
          nameEn: "Voice Infra & Research Stories",
          layoutZh: "三列卡片格",
          layoutEn: "3-Col Cards",
          noteZh: "暖象牙网格结合温暖琥珀与晚霞渐变图板呈现前沿研究与案例。",
          noteEn: "Warm ivory grid pairing soft orb visuals and sunset-gradient story cards.",
          bounds: {
            desktop: { topPct: 63.74, heightPct: 21.76 },
            mobile: { topPct: 58, heightPct: 26.5 }
          }
        },
        {
          index: "08",
          nameZh: "深炭行动召唤与多栏页脚",
          nameEn: "Dark Closing CTA & Footer",
          layoutZh: "召唤加目录",
          layoutEn: "CTA + Footer",
          noteZh: "暖炭底收束于情感智能大标语、双胶囊按钮与整洁四列站点地图。",
          noteEn: "Warm charcoal closing statement above a calm four-column sitemap footer.",
          bounds: {
            desktop: { topPct: 85.5, heightPct: 14.5 },
            mobile: { topPct: 84.5, heightPct: 15.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hume-sec-01",
      index: "01",
      nameZh: "暖炭全局公告与导航栏",
      nameEn: "Warm Charcoal Header Bar",
      selector: "<header>",
      bbox: "1440 × 92px (y: 0px)",
      img: "/catalog/hume-ai/sections/01-header.webp",
      noteZh: "顶部细公告条叠接 #1E1E1D 导航栏，点阵品牌标配白底胶囊 Talk to Hume 按钮。",
      noteEn: "Announcement bar paired with #1E1E1D navbar, dotted hume logo, and crisp pill CTA."
    },
    {
      id: "hume-sec-02",
      index: "02",
      nameZh: "音频决策模型衬线首屏",
      nameEn: "Audio-Native Serif Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 92px)",
      img: "/catalog/hume-ai/sections/02-section.webp",
      noteZh: "58px 轻字重衬线标题居中呈现，底部穿插微暖玻璃态交互演示卡。",
      noteEn: "Centered 58px light serif title floating above layered voice decision cards."
    },
    {
      id: "hume-sec-03",
      index: "03",
      nameZh: "语音情感双栏图文区",
      nameEn: "Voice Beyond Words Split",
      selector: "<section>",
      bbox: "1440 × 805px (y: 1561px)",
      img: "/catalog/hume-ai/sections/03-section.webp",
      noteZh: "暖白画布左侧克制短句配右侧真人对话纪实摄影。",
      noteEn: "Warm white canvas pairing editorial copy with documentary portrait photography."
    },
    {
      id: "hume-sec-04",
      index: "04",
      nameZh: "管线与单模型标题导语",
      nameEn: "Pipeline Shift Section Title",
      selector: "<section>",
      bbox: "1440 × 323px (y: 2366px)",
      img: "/catalog/hume-ai/sections/04-section.webp",
      noteZh: "充裕留白下的轻量衬线标题过渡带。",
      noteEn: "Airy warm-paper transition band anchored by a 32px serif heading."
    },
    {
      id: "hume-sec-05",
      index: "05",
      nameZh: "模型架构对比图板",
      nameEn: "Architecture Comparison Card",
      selector: "<article>",
      bbox: "1440 × 578px (y: 2689px)",
      img: "/catalog/hume-ai/sections/05-article.webp",
      noteZh: "清晰对比传统多模型串联与单一结构化模型输出差异。",
      noteEn: "Side-by-side comparison visualizing fragmented pipelines vs single structured model."
    },
    {
      id: "hume-sec-06",
      index: "06",
      nameZh: "暖炭评测工作台展示",
      nameEn: "Dark Evaluation Console",
      selector: "<section>",
      bbox: "1440 × 794px (y: 3267px)",
      img: "/catalog/hume-ai/sections/06-section.webp",
      noteZh: "深炭背景下直观呈现多维度语音评测与人类反馈界面。",
      noteEn: "Deep charcoal showcase framing the interactive audio evaluation console."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖象牙纸主画布",
      roleEn: "Warm Ivory Canvas",
      cssVar: "--hume-canvas",
      hex: "#FDFDFC",
      share: "21.2%"
    },
    {
      roleZh: "燕麦浅暖表面色",
      roleEn: "Oat Linen Surface",
      cssVar: "--hume-surface",
      hex: "#F6F4F1",
      share: "14.9%"
    },
    {
      roleZh: "暖炭黑章节底色",
      roleEn: "Warm Charcoal Chapter",
      cssVar: "--hume-charcoal",
      hex: "#1E1E1D",
      share: "13.2%"
    },
    {
      roleZh: "纯白卡片高亮底",
      roleEn: "Pure White Card",
      cssVar: "--hume-white",
      hex: "#FFFFFF",
      share: "11.4%"
    },
    {
      roleZh: "深墨页脚过渡底",
      roleEn: "Obsidian Footer Surface",
      cssVar: "--hume-obsidian",
      hex: "#191917",
      share: "4.4%"
    },
    {
      roleZh: "暖墨主文字颜色",
      roleEn: "Warm Espresso Ink",
      cssVar: "--hume-ink",
      hex: "#1B1918",
      share: "1.6%"
    },
    {
      roleZh: "中性灰辅文字色",
      roleEn: "Muted Stone Text",
      cssVar: "--hume-muted",
      hex: "#474644",
      share: "0.8%"
    },
    {
      roleZh: "暖灰细边框线条",
      roleEn: "Warm Hairline Border",
      cssVar: "--hume-border",
      hex: "#ECE9E5",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Martina Plantijn",
      freeAlternative: "Newsreader",
      size: "58px",
      weight: "300",
      lineHeight: "66.7px (1.15)",
      tracking: "-1px",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 58px; font-weight: 300; line-height: 1.15; letter-spacing: -1px;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Martina Plantijn",
      freeAlternative: "Newsreader",
      size: "32px",
      weight: "300",
      lineHeight: "36.8px (1.15)",
      tracking: "-1px",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 32px; font-weight: 300; line-height: 1.15; letter-spacing: -1px; color: #1B1918;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "PP Fraktion Mono",
      freeAlternative: "IBM Plex Mono",
      size: "11px",
      weight: "500",
      lineHeight: "16px (1.45)",
      tracking: "1px",
      cssSnippet:
        "font-family: \"IBM Plex Mono\", monospace; font-size: 11px; font-weight: 500; line-height: 1.45; letter-spacing: 0.08em; text-transform: uppercase;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "暖炭胶囊主按钮（Talk to Hume）",
      targetEn: "Warm Charcoal Pill CTA",
      radius: "9999px",
      border: "0px none",
      shadow: "0 1px 2px 1px rgba(255,255,255,0.05), 0 0 1px rgba(255,255,255,0.25)",
      extra: "height: 32px · padding: 0 14px · bg: #222220",
      cssSnippet:
        "height: 32px; padding: 0 14px; border-radius: 9999px; background: #222220; color: #FFFFFF; box-shadow: inset 0 0 1px rgba(255,255,255,0.25);"
    },
    {
      targetZh: "暖象牙评测数据卡片",
      targetEn: "Warm Ivory Benchmark Card",
      radius: "12px",
      border: "1px solid #ECE9E5",
      shadow: "none",
      extra: "background: #F6F4F1",
      cssSnippet:
        "background: #F6F4F1; border: 1px solid #ECE9E5; border-radius: 12px;"
    },
    {
      targetZh: "暖炭全局吸顶导航栏",
      targetEn: "Warm Charcoal Top Header",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 56px · background: #1E1E1D",
      cssSnippet:
        "height: 56px; background: #1E1E1D; color: #FDFDFC;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "暖炭胶囊主按钮（Talk to Hume）",
      targetEn: "Primary Charcoal Pill CTA",
      restBg: "#222220",
      restBorder: "rgba(255,255,255,0.25)",
      restColor: "#FFFFFF",
      hoverBg: "#33332F",
      hoverBorder: "rgba(255,255,255,0.40)",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".hume-cta { background: #222220; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.hume-cta:hover { background: #33332F; }"
    },
    {
      targetZh: "暖纸次级文字按钮",
      targetEn: "Warm Paper Ghost Link",
      restBg: "#FDFDFC",
      restBorder: "#ECE9E5",
      restColor: "#1B1918",
      hoverBg: "#F6F4F1",
      hoverBorder: "#D6D3D1",
      hoverColor: "#1B1918",
      transition: "150ms ease",
      cssSnippet:
        ".hume-ghost { background: #FDFDFC; border: 1px solid #ECE9E5; color: #1B1918; border-radius: 9999px; }\n.hume-ghost:hover { background: #F6F4F1; border-color: #D6D3D1; }"
    }
  ]
};
