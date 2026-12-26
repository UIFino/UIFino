import type { CatalogScrapedData } from "@/core/design-md";

export const xataScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://xata.io/",
      desktopImg: "/catalog/xata/pages/home-desktop.webp",
      mobileImg: "/catalog/xata/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "曜石黑公告与导航栏",
          nameEn: "Obsidian Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 93px（含顶部 ClickHouse 公告条），左侧蝴蝶徽标与 xata 字标，右侧锐角亮白行动按钮。",
          noteEn: "93px header including the top announcement bar, butterfly wordmark, and sharp 0px light action button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.24 },
            mobile: { topPct: 0, heightPct: 0.63 }
          }
        },
        {
          index: "02",
          nameZh: "代理工作负载暗色首屏",
          nameEn: "Agentic Postgres Hero",
          layoutZh: "居中大字屏",
          layoutEn: "Centered Hero",
          noteZh: "72px 人文衬线大标题配合 #09090B 曜石黑画布与极简 0px 锐角按钮，突出分支原生 Postgres 定位。",
          noteEn: "72px editorial serif headline centered over #09090B obsidian canvas with crisp 0px CTA controls.",
          bounds: {
            desktop: { topPct: 1.24, heightPct: 7.46 },
            mobile: { topPct: 0.63, heightPct: 6.33 }
          }
        },
        {
          index: "03",
          nameZh: "单色伙伴标识信任条",
          nameEn: "Monochrome Logo Strip",
          layoutZh: "横排标识带",
          layoutEn: "Logo Strip",
          noteZh: "在暗灰底板上以纯白反白单色标志低调展示企业级客户背书。",
          noteEn: "Low-glare monochrome white customer logos anchored cleanly on deep zinc charcoal.",
          bounds: {
            desktop: { topPct: 8.7, heightPct: 2.6 },
            mobile: { topPct: 6.96, heightPct: 2.97 }
          }
        },
        {
          index: "04",
          nameZh: "紫框分支冲突对比模块",
          nameEn: "Branch Conflict Showcase",
          layoutZh: "双列线框卡",
          layoutEn: "2-Col Wireframes",
          noteZh: "使用 #735ADC 电紫细框突出并发开发与隔离数据库分支的实时工作流对比。",
          noteEn: "Sharp #735ADC violet-outlined cards contrasting shared staging conflicts against isolated branches.",
          bounds: {
            desktop: { topPct: 11.3, heightPct: 12.94 },
            mobile: { topPct: 9.93, heightPct: 14.18 }
          }
        },
        {
          index: "05",
          nameZh: "写时复制与纯白编辑带",
          nameEn: "Copy-on-Write & Light Band",
          layoutZh: "暗白反差流",
          layoutEn: "Dark/Light Flip",
          noteZh: "中段切入高对比 #FFFFFF 纯白长文与生命周期图解，打破全暗色单调感。",
          noteEn: "Mid-page flip to crisp #FFFFFF canvas explaining ephemeral branch lifecycles and instant clones.",
          bounds: {
            desktop: { topPct: 24.24, heightPct: 30.76 },
            mobile: { topPct: 24.11, heightPct: 28.89 }
          }
        },
        {
          index: "06",
          nameZh: "生产指标紫带与暗黑页脚",
          nameEn: "Telemetry, CTA & Footer",
          layoutZh: "指标加页脚",
          layoutEn: "Metrics + Footer",
          noteZh: "以翡翠绿曲线监控卡、饱和紫 #735ADC 转化横幅收尾并衔接规整多列暗色站点目录。",
          noteEn: "Emerald telemetry chart, saturated #735ADC conversion band, and structured multi-column dark footer.",
          bounds: {
            desktop: { topPct: 55.0, heightPct: 45.0 },
            mobile: { topPct: 53.0, heightPct: 47.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://xata.io/pricing",
      desktopImg: "/catalog/xata/pages/pricing-desktop.webp",
      mobileImg: "/catalog/xata/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "曜石黑公告与导航栏",
          nameEn: "Obsidian Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与首页一致的 93px 顶栏导航与右上角主行动入口。",
          noteEn: "Consistent 93px obsidian header carrying over across the pricing route.",
          bounds: {
            desktop: { topPct: 0, heightPct: 7.01 },
            mobile: { topPct: 0, heightPct: 4.23 }
          }
        },
        {
          index: "02",
          nameZh: "定制报价说明与客户墙",
          nameEn: "Pricing Notice & Logos",
          layoutZh: "双栏网格墙",
          layoutEn: "Split Logo Grid",
          noteZh: "左侧说明定制计费模式与联系按钮，右侧以 2×6 暗色线框格呈现核心客户标志。",
          noteEn: "Left-aligned custom scoping notice paired with a 2x6 monochrome enterprise customer grid.",
          bounds: {
            desktop: { topPct: 7.01, heightPct: 40.58 },
            mobile: { topPct: 4.23, heightPct: 36.29 }
          }
        },
        {
          index: "03",
          nameZh: "团队规模评估引导横幅",
          nameEn: "Team Scoping Callout",
          layoutZh: "居中行动块",
          layoutEn: "Centered CTA",
          noteZh: "以极简衬线短标题和亮白 0px 方形按钮承接大客户咨询。",
          noteEn: "Minimal serif scoping headline anchored by a single sharp white button.",
          bounds: {
            desktop: { topPct: 47.59, heightPct: 26.32 },
            mobile: { topPct: 40.52, heightPct: 15.51 }
          }
        },
        {
          index: "04",
          nameZh: "多列暗色站点目录页脚",
          nameEn: "Multi-Column Dark Footer",
          layoutZh: "五列暗底栏",
          layoutEn: "5-Col Footer",
          noteZh: "完整保留 Xata 蝶翼标识、社媒图标及 Product/Solutions/Resources/Developers/Company 五栏链接。",
          noteEn: "Full dark footer with butterfly wordmark, social icons, and 5 structured sitemap columns.",
          bounds: {
            desktop: { topPct: 73.91, heightPct: 26.09 },
            mobile: { topPct: 56.03, heightPct: 43.97 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "xata-sec-01",
      index: "01",
      nameZh: "公告栏与暗色吸顶顶栏",
      nameEn: "Announcement & Top Navbar",
      selector: "<header>",
      bbox: "1440 × 93px (y: 0px)",
      img: "/catalog/xata/sections/01-header.webp",
      noteZh: "含 ClickHouse 并购公告条、xata 蝴蝶字标与直角导航按钮。",
      noteEn: "Top announcement strip plus obsidian navbar with butterfly wordmark and sharp CTA."
    },
    {
      id: "xata-sec-02",
      index: "02",
      nameZh: "衬线大标题代理库首屏",
      nameEn: "Agentic Postgres Hero",
      selector: "<section>",
      bbox: "1440 × 558px (y: 93px)",
      img: "/catalog/xata/sections/02-header.webp",
      noteZh: "72px 衬线标题在纯黑背景中展现强烈的开发工具编辑气质。",
      noteEn: "72px editorial serif headline establishing developer-first authority on obsidian."
    },
    {
      id: "xata-sec-03",
      index: "03",
      nameZh: "反白伙伴标志横向条",
      nameEn: "Partner Logo Strip",
      selector: "<section>",
      bbox: "1440 × 194px (y: 651px)",
      img: "/catalog/xata/sections/03-section.webp",
      noteZh: "低对比度排布十家技术团队标志，视觉重心不抢夺首屏。",
      noteEn: "Quiet horizontal grid of monochrome white partner marks."
    },
    {
      id: "xata-sec-04",
      index: "04",
      nameZh: "多分支工程痛点导语",
      nameEn: "Staging Problem Intro",
      selector: "<section>",
      bbox: "1440 × 256px (y: 845px)",
      img: "/catalog/xata/sections/04-section.webp",
      noteZh: "48px 衬线中标题直击单一测试库瓶颈痛点。",
      noteEn: "48px serif heading framing the bottleneck of shared staging databases."
    },
    {
      id: "xata-sec-05",
      index: "05",
      nameZh: "并发冲突紫框线框卡",
      nameEn: "Violet-Outlined Branch Cards",
      selector: "<section>",
      bbox: "1440 × 712px (y: 1101px)",
      img: "/catalog/xata/sections/05-header.webp",
      noteZh: "以极细 1px 紫色描边卡片并列呈现共享数据冲突与分支隔离。",
      noteEn: "Side-by-side 1px violet-bordered diagram cards illustrating isolated branching."
    },
    {
      id: "xata-sec-06",
      index: "06",
      nameZh: "秒级克隆能力分段标题",
      nameEn: "Instant Clone Headline",
      selector: "<section>",
      bbox: "1440 × 225px (y: 1813px)",
      img: "/catalog/xata/sections/06-section.webp",
      noteZh: "清晰引出写时复制存储与零停机分支创建能力。",
      noteEn: "Clean section opener introducing copy-on-write cloning primitives."
    }
  ],
  measuredColors: [
    {
      roleZh: "碳锌灰主体模块底色",
      roleEn: "Zinc Charcoal Surface",
      cssVar: "--brand-surface",
      hex: "#18181B",
      share: "51.1%"
    },
    {
      roleZh: "曜石黑主画布底色",
      roleEn: "Obsidian Hero Canvas",
      cssVar: "--brand-canvas",
      hex: "#09090B",
      share: "24.1%"
    },
    {
      roleZh: "高反差纯白编辑章节",
      roleEn: "Editorial White Band",
      cssVar: "--brand-white-band",
      hex: "#FFFFFF",
      share: "16.6%"
    },
    {
      roleZh: "标志性电紫强调主色",
      roleEn: "Signature Electric Violet",
      cssVar: "--brand-accent",
      hex: "#735ADC",
      share: "4.6%"
    },
    {
      roleZh: "深灰卡片抬升层级底",
      roleEn: "Elevated Zinc Panel",
      cssVar: "--brand-elevated",
      hex: "#27272A",
      share: "3.1%"
    },
    {
      roleZh: "近白主标题与正文墨",
      roleEn: "Primary Off-White Ink",
      cssVar: "--brand-ink",
      hex: "#FAFAFA",
      share: "0.5%"
    },
    {
      roleZh: "实时监控翡翠绿曲线",
      roleEn: "Telemetry Emerald Line",
      cssVar: "--brand-emerald",
      hex: "#05DF72",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "seasonMix",
      freeAlternative: "Newsreader",
      size: "72px",
      weight: "400",
      lineHeight: "72px (1.00)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 72px; font-weight: 400; line-height: 1; letter-spacing: -0.025em; color: #FAFAFA;"
    },
    {
      level: "H2 Section",
      detectedFamily: "seasonMix",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "400",
      lineHeight: "48px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 48px; font-weight: 400; line-height: 1; color: #FAFAFA;"
    },
    {
      level: "Body Copy",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "0em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 18px; line-height: 1.56; color: #FAFAFA;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "GeistMono",
      freeAlternative: "Geist Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0.05em",
      cssSnippet: "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 12px; letter-spacing: 0.05em; color: #A1A1AA;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "亮白 0px 直角主按钮",
      targetEn: "Sharp 0px White Primary CTA",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · padding: 0 16px",
      cssSnippet: "height: 36px; padding: 0 16px; border-radius: 0px; background: #FAFAFA; color: #18181B; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "电紫细线分支结构卡",
      targetEn: "Violet-Outlined Wireframe Card",
      radius: "0px",
      border: "1px solid #735ADC",
      shadow: "none",
      extra: "background: #18181B",
      cssSnippet: "background: #18181B; border: 1px solid #735ADC; border-radius: 0px;"
    },
    {
      targetZh: "暗灰细线内容容器块",
      targetEn: "Hairline Zinc Content Container",
      radius: "0px",
      border: "1px solid rgba(250, 250, 250, 0.1)",
      shadow: "none",
      extra: "background: #09090B",
      cssSnippet: "background: #09090B; border: 1px solid rgba(250,250,250,0.1); border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "亮白直角行动按钮",
      targetEn: "Sharp White Primary Button",
      restBg: "#FAFAFA",
      restBorder: "#FAFAFA",
      restColor: "#18181B",
      hoverBg: "#E4E4E7",
      hoverBorder: "#E4E4E7",
      hoverColor: "#09090B",
      transition: "150ms ease",
      cssSnippet: ".xata-cta { background: #FAFAFA; color: #18181B; border-radius: 0; transition: background-color 150ms ease; }\n.xata-cta:hover { background: #E4E4E7; color: #09090B; }"
    },
    {
      targetZh: "电紫边框次级交互卡",
      targetEn: "Violet Outline Interactive Card",
      restBg: "#18181B",
      restBorder: "#3F3F46",
      restColor: "#FAFAFA",
      hoverBg: "#27272A",
      hoverBorder: "#8468F6",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".xata-card { background: #18181B; border: 1px solid #3F3F46; border-radius: 0; transition: border-color 180ms ease, background-color 180ms ease; }\n.xata-card:hover { background: #27272A; border-color: #8468F6; }"
    }
  ]
};
