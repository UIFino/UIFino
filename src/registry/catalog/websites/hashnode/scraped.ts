import type { CatalogScrapedData } from "@/core/design-md";

export const hashnodeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-02",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://hashnode.com/",
      desktopImg: "/catalog/hashnode/pages/home-desktop.jpg",
      mobileImg: "/catalog/hashnode/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "左侧 48px 图标轨与顶部标识",
          nameEn: "Left Icon Rail & Top Masthead",
          layoutZh: "左轨加轻标识",
          layoutEn: "Slim Rail + Mark",
          noteZh: "实测首屏顶带高度 84px，左侧常驻 48px 圆角窄图标轨，主体内部居顶放置 Hashnode 菱环标志。",
          noteEn: "84px top band pairing a 48px slim left navigation rail with the centered Hashnode wordmark inside the hero stage.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.66 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "浅冰蓝大圆角舞台与编辑器及引用卡",
          nameEn: "Ice-Blue Hero Card, Editor & Citation Cards",
          layoutZh: "柔蓝编辑器",
          layoutEn: "Ice Wash + Editor",
          noteZh: "88px 双色紧凑大标居中锚定 56px 纯黑胶囊按钮，下方嵌入 Rich/Markdown 编辑器与 Google / ChatGPT / Perplexity 引用卡。",
          noteEn: "88px two-tone Inter headline and 56px black pill CTA over a live Rich/Markdown editor flanked by AI citation cards.",
          bounds: {
            desktop: { topPct: 0.66, heightPct: 12.34 },
            mobile: { topPct: 0.48, heightPct: 11.52 }
          }
        },
        {
          index: "03",
          nameZh: "AI 检索趋势数据、双模托管与前端 SDK 墙",
          nameEn: "AI Traffic Stats, Hosted Blog & Frontend SDK",
          layoutZh: "数字能力卡",
          layoutEn: "Stats + Bento",
          noteZh: "展示 15%→8% / 9.5B / 25.7% 大数字对比，衔接 Hosted blog 卡片预览与 Claude Code / GraphQL 多框架代码卡。",
          noteEn: "Contrasts 15%→8% and 9.5B shift counters with split Hosted Blog previews, GraphQL CLI cards, and 3-column feature checks.",
          bounds: {
            desktop: { topPct: 13.0, heightPct: 40.0 },
            mobile: { topPct: 12.0, heightPct: 41.0 }
          }
        },
        {
          index: "04",
          nameZh: "暖黄 Agent 能力卡、深黑 AEO 追踪与定价矩阵",
          nameEn: "Amber Agent Block, Dark AEO Panel & Pricing",
          layoutZh: "黑卡加定价",
          layoutEn: "Dark AEO + Plans",
          noteZh: "柔黄卡详述独立域名与一键对接编程代理，随后切入高反差深黑 Growth AEO 86 分仪表盘与 Free/Pro/Growth 三列套餐卡。",
          noteEn: "Warm amber domain/agent cards leading into the #111827 Growth AEO 86/100 dashboard and 3-column plan matrix.",
          bounds: {
            desktop: { topPct: 53.0, heightPct: 37.0 },
            mobile: { topPct: 53.0, heightPct: 37.0 }
          }
        },
        {
          index: "05",
          nameZh: "热门文章卡、迁移徽标条与巨型水印收口页脚",
          nameEn: "Community Feed, Migration Strip & Watermark CTA",
          layoutZh: "文摘水印脚",
          layoutEn: "Feed + Watermark",
          noteZh: "陈列精选开发者技术长文与一键迁移支持图标，底部在淡冰蓝舞台用巨型轮廓 hashnode 水印柔和收尾。",
          noteEn: "Curated technical articles and import platform logos above an ice-blue closing band anchored by an oversized hashnode watermark.",
          bounds: {
            desktop: { topPct: 90.0, heightPct: 10.0 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "付费方案",
      titleEn: "Pro Pricing",
      path: "/pro",
      url: "https://hashnode.com/pro",
      desktopImg: "/catalog/hashnode/pages/pricing-desktop.webp",
      mobileImg: "/catalog/hashnode/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "左侧窄图标轨与暖金 Pro 首屏带",
          nameEn: "Left Icon Rail & Warm Gold Pro Header",
          layoutZh: "左轨加暖金头",
          layoutEn: "Rail + Gold Lead",
          noteZh: "顶部采用柔和暖金微渐变卡区分个人免费版与 Pro 出版方案，左轨图标维持一致。",
          noteEn: "Top band preserves the 48px icon rail alongside a warm amber-gold Pro hero card.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.5 },
            mobile: { topPct: 0, heightPct: 1.2 }
          }
        },
        {
          index: "02",
          nameZh: "$5 Pro 双卡能力矩阵与 $34 深黑 Growth 引擎",
          nameEn: "$5 Pro Grid, $34 Dark Growth AEO & FAQ",
          layoutZh: "双卡黑面板",
          layoutEn: "Cards + Dark Panel",
          noteZh: "清晰呈现 $5/月 Pro 域名与 GraphQL 能力网格，下方切入深黑 $34/月 Growth AI 引流统计大盘与常见问题折叠条。",
          noteEn: "Pairs the $5/mo Pro custom domain & GraphQL Bento cards with the obsidian $34/mo Growth AI citation tracker and FAQ.",
          bounds: {
            desktop: { topPct: 1.5, heightPct: 86.5 },
            mobile: { topPct: 1.2, heightPct: 87.8 }
          }
        },
        {
          index: "03",
          nameZh: "暖金水印号召收口页脚",
          nameEn: "Warm Gold Watermark Closing Footer",
          layoutZh: "暖金水印脚",
          layoutEn: "Gold Watermark CTA",
          noteZh: "在柔和暖金圆角卡内以 Ready to go Pro 与琥珀胶囊按钮叠加巨型水印收尾。",
          noteEn: "Closes inside a warm amber card pairing the Ready to go Pro CTA with the giant watermark.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 89.0, heightPct: 11.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://hashnode.com/changelog",
      desktopImg: "/catalog/hashnode/pages/changelog-desktop.webp",
      mobileImg: "/catalog/hashnode/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "左侧图标轨与浅蓝更新日志抬头",
          nameEn: "Left Icon Rail & Changelog Masthead",
          layoutZh: "左轨更新头",
          layoutEn: "Rail + Masthead",
          noteZh: "实测首屏高度 84px，保持左轨快捷导航与纯净白底产品动态标题区。",
          noteEn: "Preserves the slim icon rail above the airy changelog header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.0 },
            mobile: { topPct: 0, heightPct: 1.8 }
          }
        },
        {
          index: "02",
          nameZh: "产品发版时间线与图文卡片",
          nameEn: "Chronological Release Feed & Previews",
          layoutZh: "时间轴配图",
          layoutEn: "Timeline + Cards",
          noteZh: "按日期纵列展示 AEO 推荐查询、代理技能等更新要点与编辑器配图。",
          noteEn: "Chronological product release notes illustrated with clean editor UI previews.",
          bounds: {
            desktop: { topPct: 2.0, heightPct: 86.0 },
            mobile: { topPct: 1.8, heightPct: 87.2 }
          }
        },
        {
          index: "03",
          nameZh: "轻量水印收口底栏",
          nameEn: "Watermark Closing Footer",
          layoutZh: "轻水印底栏",
          layoutEn: "Watermark Footer",
          noteZh: "收束全页阅读动线于大留白行动号召与版权底栏。",
          noteEn: "Concludes the changelog with the brand CTA and watermark band.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 89.0, heightPct: 11.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hashnode-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 84px (y: 0px)",
      img: "/catalog/hashnode/sections/01-header.webp",
      nameZh: "48px 左侧图标导航轨顶段与居中标志",
      nameEn: "48px Left Icon Rail Top & Centered Mark",
      noteZh: "实测 84px 顶段摒弃传统横铺导航条，左置 48px 极窄圆角图标轨，右侧冰蓝圆角卡顶部居中置入 Hashnode 徽标。",
      noteEn: "84px top frame replacing traditional horizontal menus with a 48px vertical icon rail and centered brand mark inside the ice-blue card."
    },
    {
      id: "hashnode-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 84px)",
      img: "/catalog/hashnode/sections/02-hero.webp",
      nameZh: "88px 双色标题、富文本编辑器与 AI 引用卡",
      nameEn: "88px Two-Tone Headline, Editor & Citation Cards",
      noteZh: "88px 紧密粗体大标与 56px 纯黑胶囊居于浅冰蓝柔和光晕中，下方直接呈现真实编辑器与 Google / ChatGPT / Perplexity 引用浮卡。",
      noteEn: "88px two-tone Inter headline and 56px obsidian pill over an interactive Rich/Markdown editor flanked by AI search citation cards."
    },
    {
      id: "hashnode-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1960px)",
      img: "/catalog/hashnode/sections/03-section.webp",
      nameZh: "Hosted Blog 卡片预览与 Claude Code / GraphQL 卡",
      nameEn: "Hosted Blog Preview & Claude Code SDK Card",
      noteZh: "双列白卡对比展示零配置托管博客预览与 Next.js / Astro / React 前端 GraphQL CLI 安装体验。",
      noteEn: "Split Bento cards comparing the turnkey hosted blog browser preview against developer-first GraphQL & coding-agent workflows."
    },
    {
      id: "hashnode-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 6820px)",
      img: "/catalog/hashnode/sections/04-section.webp",
      nameZh: "深炭黑 Growth AEO 86 分仪表盘与引用统计",
      nameEn: "Obsidian Growth AEO 86/100 Telemetry Panel",
      noteZh: "深暗容器内置 ChatGPT / Claude / Perplexity 引用状态列表、30 日流量柱状图与 86/100 实时写作评分卡。",
      noteEn: "High-contrast dark stage presenting live LLM citation tracking, 30-day AI referral bars, and an 86/100 AEO writing score gauge."
    },
    {
      id: "hashnode-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 960px)",
      img: "/catalog/hashnode/sections/05-pricing-tiers.webp",
      nameZh: "$5 Pro 自定义域名与 GraphQL API 能力双卡",
      nameEn: "$5 Pro Custom Domain & GraphQL Grid",
      noteZh: "极简居中 $5/month 价格标头下并排展示独立域名切换对比与深色 GraphQL 查询代码卡。",
      noteEn: "Clean $5/month Pro header above custom-domain before/after toggle and dark GraphQL query showcase cards."
    },
    {
      id: "hashnode-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 11936px)",
      img: "/catalog/hashnode/sections/06-footer.webp",
      nameZh: "巨型冰蓝轮廓水印与 Your blog is a minute away 收口",
      nameEn: "Giant Ice-Blue Watermark & Closing CTA Footer",
      noteZh: "浅冰蓝大圆角舞台底部嵌入巨型轮廓 hashnode 水印，上方居中锚定 56px 纯黑 Start your blog 按钮。",
      noteEn: "Calm ice-blue rounded closing band anchoring the 56px black pill CTA over an oversized cropped hashnode watermark."
    }
  ],
  measuredColors: [
    {
      roleZh: "页面底层、左侧图标栏与浮动白卡底色",
      roleEn: "Outer Pure White",
      cssVar: "--brand-c1",
      hex: "#FFFFFF",
      share: "58.0%"
    },
    {
      roleZh: "首屏大圆角氛围底板柔和渐变",
      roleEn: "Hero Ice-Blue Wash",
      cssVar: "--brand-c2",
      hex: "#E6EEFF",
      share: "32.0%"
    },
    {
      roleZh: "首行 88px 大标与主胶囊按钮底色",
      roleEn: "Primary Obsidian Ink",
      cssVar: "--brand-c3",
      hex: "#0F172A",
      share: "—"
    },
    {
      roleZh: "第二行对比标题、副说明与作者元数据",
      roleEn: "Secondary Slate Ink",
      cssVar: "--brand-c4",
      hex: "#64748B",
      share: "—"
    },
    {
      roleZh: "编辑器悬浮 AI Rephrase 富文本工具条",
      roleEn: "Toolbar Charcoal",
      cssVar: "--brand-c5",
      hex: "#18181B",
      share: "—"
    },
    {
      roleZh: "暖黄 Agent 区块与 Pro 方案容器柔光底",
      roleEn: "Warm Amber Highlight",
      cssVar: "--brand-c6",
      hex: "#FEF3C7",
      share: "—"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "88px",
      weight: "600",
      lineHeight: "91.5px",
      tracking: "-3.96px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 88px; font-weight: 600; line-height: 91.5px; letter-spacing: -3.96px; color: #0F172A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "56px",
      weight: "600",
      lineHeight: "60px",
      tracking: "-1.68px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 56px; font-weight: 600; line-height: 60px; letter-spacing: -1.68px; color: #0F172A;"
    },
    {
      level: "H3 Card",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "600",
      lineHeight: "28px",
      tracking: "0px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 20px; font-weight: 600; line-height: 28px; letter-spacing: 0px; color: #0F172A;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "56px 饱满高度的炭黑大胶囊按钮，居中锚定首屏转化",
      targetEn: "Primary Pill CTA",
      radius: "9999px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "241px × 56px · bg #111827 · radius 9999px",
      cssSnippet: "border-radius: 9999px; border: 1px solid transparent; /* 241px × 56px · bg #111827 · radius 9999px */"
    },
    {
      targetZh: "编辑器内嵌 28px 高、6px 圆角 Rich / Markdown 轻量切换器",
      targetEn: "Mode Toggle Tabs",
      radius: "6px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "28px height · radius 6px · Rich / Markdown switch",
      cssSnippet: "border-radius: 6px; border: 1px solid transparent; /* 28px height · radius 6px · Rich / Markdown switch */"
    },
    {
      targetZh: "8px 圆角深色悬浮编辑栏强化沉浸写作质感",
      targetEn: "Floating Editor Bar",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "32px height · dark #18181B · radius 8px",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 32px height · dark #18181B · radius 8px */"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "悬停略提亮炭黑底色并伴随右箭头轻位移",
      targetEn: "Primary CTA Pill",
      restBg: "#111827",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#1E293B",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".hashnode-interactive { background: #111827; border-color: transparent; color: #FFFFFF; transition: all 180ms ease; }\n.hashnode-interactive:hover { background: #1E293B; border-color: transparent; color: #FFFFFF; }"
    },
    {
      targetZh: "侧轨图标悬停出现柔和圆角灰底与深墨高亮",
      targetEn: "Left Rail Icon",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#64748B",
      hoverBg: "#F1F5F9",
      hoverBorder: "transparent",
      hoverColor: "#0F172A",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".hashnode-interactive { background: transparent; border-color: transparent; color: #64748B; transition: all 180ms ease; }\n.hashnode-interactive:hover { background: #F1F5F9; border-color: transparent; color: #0F172A; }"
    }
  ]
};
