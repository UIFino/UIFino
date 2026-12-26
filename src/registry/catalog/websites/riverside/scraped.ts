import type { CatalogScrapedData } from "@/core/design-md";

export const riversideScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1380px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://riverside.fm/",
      desktopImg: "/catalog/riverside/pages/home-desktop.jpg",
      mobileImg: "/catalog/riverside/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "工作室首屏与实拍舞台",
          nameEn: "Studio Hero & Video Stage",
          layoutZh: "居中叠层",
          layoutEn: "Centered Stage",
          noteZh: "60px Sharp Grotesk 锐利无衬线标题搭配柔和紫调按钮，下方直接展开播客录制实景窗口。",
          noteEn: "60px crisp Sharp Grotesk headline with soft violet pill CTA directly above a live studio recording frame.",
          bounds: {
            desktop: { topPct: 0, heightPct: 10 },
            mobile: { topPct: 0, heightPct: 11 }
          }
        },
        {
          index: "02",
          nameZh: "暗夜创作工作流专章",
          nameEn: "Dark Creation Flow Chapter",
          layoutZh: "暗色通栏",
          layoutEn: "Dark Stage",
          noteZh: "深炭黑（#111111）底板串联录制、剪辑、音频增强与多端分发四大制作环节。",
          noteEn: "Deep #111111 studio band walking through Record, Edit, Audio Magic, and Publish workflows.",
          bounds: {
            desktop: { topPct: 10, heightPct: 50 },
            mobile: { topPct: 11, heightPct: 50 }
          }
        },
        {
          index: "03",
          nameZh: "浅灰企业案例与创作者墙",
          nameEn: "Teams & Creator Proof Bands",
          layoutZh: "网格加图文",
          layoutEn: "Proof Grid",
          noteZh: "交替展现白底（#FFFFFF）与冷浅灰（#F6F6F6）客户故事、评分徽章与播客主理人实拍。",
          noteEn: "Alternates #FFFFFF and #F6F6F6 bands with enterprise testimonials, review scores, and podcaster portraits.",
          bounds: {
            desktop: { topPct: 60, heightPct: 31 },
            mobile: { topPct: 61, heightPct: 29 }
          }
        },
        {
          index: "04",
          nameZh: "深炭黑多列目录页脚",
          nameEn: "Dark Multi-Column Footer",
          layoutZh: "五列网格",
          layoutEn: "5-Col Footer",
          noteZh: "深炭色全站索引囊括工具、用例、资源、公司与多平台移动应用下载入口。",
          noteEn: "Deep-charcoal directory footer covering studio tools, use cases, resources, and app downloads.",
          bounds: {
            desktop: { topPct: 91, heightPct: 9 },
            mobile: { topPct: 90, heightPct: 10 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://riverside.fm/pricing",
      desktopImg: "/catalog/riverside/pages/pricing-desktop.webp",
      mobileImg: "/catalog/riverside/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页首屏与四档方案",
          nameEn: "Pricing Hero & Tier Grid",
          layoutZh: "四列细框",
          layoutEn: "4-Col Cards",
          noteZh: "简洁白底排列免费版、标准版、专业版与企业版，紫色边框高亮推荐档位。",
          noteEn: "Crisp white pricing grid featuring Free, Standard, Pro, and Business plans with violet highlight.",
          bounds: {
            desktop: { topPct: 0, heightPct: 26 },
            mobile: { topPct: 0, heightPct: 22 }
          }
        },
        {
          index: "02",
          nameZh: "功能对比矩阵与问答",
          nameEn: "Compare Table & FAQ",
          layoutZh: "宽表加折叠",
          layoutEn: "Matrix + FAQ",
          noteZh: "详细列出录制分辨率、剪辑时长与团队协同权限并附常见问答折叠。",
          noteEn: "Detailed feature matrix covering 4K capture, editing limits, and team roles plus FAQ rows.",
          bounds: {
            desktop: { topPct: 26, heightPct: 52 },
            mobile: { topPct: 22, heightPct: 42 }
          }
        },
        {
          index: "03",
          nameZh: "行动横幅与深色页脚",
          nameEn: "Studio CTA & Dark Footer",
          layoutZh: "通栏加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "紫调转化卡片衔接全站统一的五列深炭黑页脚。",
          noteEn: "Closing studio callout anchored directly above the 5-column dark directory footer.",
          bounds: {
            desktop: { topPct: 78, heightPct: 22 },
            mobile: { topPct: 64, heightPct: 36 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "riverside-sec-01",
      index: "01",
      nameZh: "工作室首屏与实拍舞台",
      nameEn: "Studio Hero Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/riverside/sections/01-hero.webp",
      noteZh: "深炭黑影棚级首屏搭配实拍播客画面与电紫品牌圆点，凸显专业录制品质。",
      noteEn: "Charcoal studio hero pairing authentic podcast footage with violet accents for broadcast-grade polish."
    },
    {
      id: "riverside-sec-02",
      index: "02",
      nameZh: "端到端创作暗夜流程",
      nameEn: "End-to-End Studio Flow",
      selector: "<section>",
      bbox: "1440 × 880px (y: 1100px)",
      img: "/catalog/riverside/sections/02-flow.webp",
      noteZh: "暗夜横带清晰串联录制、剪辑、切片与分发四步一体化音视频工作流。",
      noteEn: "Dark narrative strip walking through the unified record, edit, clip, and publish production pipeline."
    },
    {
      id: "riverside-sec-03",
      index: "03",
      nameZh: "高清录制多机位演示",
      nameEn: "HD Recording Studio",
      selector: "<section>",
      bbox: "1440 × 880px (y: 2600px)",
      img: "/catalog/riverside/sections/03-record.webp",
      noteZh: "演示本地分轨 4K 视频与无损音频同步录制的多机位协作演播室界面。",
      noteEn: "Interactive preview of multi-track 4K local recording and remote guest studio controls."
    },
    {
      id: "riverside-sec-04",
      index: "04",
      nameZh: "智能剪辑与字幕界面",
      nameEn: "AI Editing Timeline",
      selector: "<section>",
      bbox: "1440 × 880px (y: 4800px)",
      img: "/catalog/riverside/sections/04-edit.webp",
      noteZh: "突出基于文本转写稿快速删减气口、自动加字幕与音色增强的智能时间线。",
      noteEn: "Text-based AI timeline demo showcasing one-click filler removal, captions, and audio enhancement."
    },
    {
      id: "riverside-sec-05",
      index: "05",
      nameZh: "多渠道分发与切片区",
      nameEn: "Clips & Publishing",
      selector: "<section>",
      bbox: "1440 × 880px (y: 7600px)",
      img: "/catalog/riverside/sections/05-publish.webp",
      noteZh: "展示长视频自动提取竖版短视频切片并直发多社媒平台的效率增益。",
      noteEn: "Highlights automatic Magic Clips extraction formatted for rapid multi-channel social publishing."
    },
    {
      id: "riverside-sec-06",
      index: "06",
      nameZh: "深炭黑多列目录页脚",
      nameEn: "Dark Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 942px (y: 11600px)",
      img: "/catalog/riverside/sections/06-footer.webp",
      noteZh: "纯黑多列目录整齐归档工具集、播客方案、社区资源与企业支持入口。",
      noteEn: "Structured obsidian sitemap organizing tools, creator solutions, resources, and support links."
    }
  ],
  measuredColors: [
    {
      roleZh: "深炭黑工作室暗夜底",
      roleEn: "Studio Charcoal Dark Bg",
      cssVar: "--brand-dark",
      hex: "#111111",
      share: "43.4%"
    },
    {
      roleZh: "纯白主体内容画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "33.3%"
    },
    {
      roleZh: "冷浅灰次级过渡背景",
      roleEn: "Cool Light Grey Band",
      cssVar: "--brand-surface",
      hex: "#F6F6F6",
      share: "20.9%"
    },
    {
      roleZh: "浅薰衣草弱高亮衬底",
      roleEn: "Soft Violet Tint",
      cssVar: "--brand-violet-soft",
      hex: "#F2EEFF",
      share: "0.9%"
    },
    {
      roleZh: "录音紫品牌主高亮色",
      roleEn: "Studio Violet Accent",
      cssVar: "--brand-accent",
      hex: "#9671FF",
      share: "0.8%"
    },
    {
      roleZh: "深石墨主文字墨色",
      roleEn: "Deep Graphite Ink",
      cssVar: "--brand-ink",
      hex: "#1D1D1D",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Sharp Grotesk",
      freeAlternative: "Space Grotesk",
      size: "60px",
      weight: "400",
      lineHeight: "75px (1.25)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Space Grotesk\", sans-serif; font-size: 60px; font-weight: 500; line-height: 1.15; letter-spacing: -0.02em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Sharp Grotesk",
      freeAlternative: "Space Grotesk",
      size: "50px",
      weight: "400",
      lineHeight: "62.5px (1.25)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Space Grotesk\", sans-serif; font-size: 50px; font-weight: 500; line-height: 1.2; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Instrument Sans",
      freeAlternative: "Instrument Sans",
      size: "30px",
      weight: "500",
      lineHeight: "37.5px (1.25)",
      tracking: "0.3px (0.01em)",
      cssSnippet: "font-family: \"Instrument Sans\", sans-serif; font-size: 30px; font-weight: 500; line-height: 1.25; color: #383838;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Instrument Sans",
      freeAlternative: "Instrument Sans",
      size: "18px",
      weight: "400",
      lineHeight: "27.9px (1.55)",
      tracking: "0.16px",
      cssSnippet: "font-family: \"Instrument Sans\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.55; color: #555555;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "录音紫主行动按钮",
      targetEn: "Studio Violet Pill CTA",
      radius: "10px",
      border: "0px none",
      shadow: "none",
      extra: "height: 44px · padding: 0 22px",
      cssSnippet: "height: 44px; padding: 0 22px; border-radius: 10px; background: #6B42E0; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "录制与剪辑暗夜窗口",
      targetEn: "Dark Studio Media Frame",
      radius: "16px",
      border: "1px solid rgba(255, 255, 255, 0.16)",
      shadow: "none",
      extra: "background: #1D1D1D",
      cssSnippet: "background: #1D1D1D; border: 1px solid rgba(255,255,255,0.16); border-radius: 16px; overflow: hidden;"
    },
    {
      targetZh: "定价卡片浅灰边框容器",
      targetEn: "Pricing Plan Card",
      radius: "12px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 12px; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "录音紫开始录制按钮",
      targetEn: "Primary Violet Record CTA",
      restBg: "#6B42E0",
      restBorder: "#6B42E0",
      restColor: "#FFFFFF",
      hoverBg: "#5932C8",
      hoverBorder: "#5932C8",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".rs-cta { background: #6B42E0; color: #FFFFFF; border-radius: 10px; transition: background-color 160ms ease; }\n.rs-cta:hover { background: #5932C8; }"
    },
    {
      targetZh: "暗夜次级描边控制按钮",
      targetEn: "Dark Outlined Button",
      restBg: "#111111",
      restBorder: "#383838",
      restColor: "#FFFFFF",
      hoverBg: "#28282A",
      hoverBorder: "#6B42E0",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".rs-btn-dark { background: #111111; border: 1px solid #383838; color: #FFFFFF; border-radius: 10px; transition: all 160ms ease; }\n.rs-btn-dark:hover { background: #28282A; border-color: #6B42E0; }"
    }
  ]
};
