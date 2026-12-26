import type { CatalogScrapedData } from "@/core/design-md";

export const layersScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-02",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "灵感瀑布流",
      titleEn: "Home Feed",
      path: "/",
      url: "https://layers.to/",
      desktopImg: "/catalog/layers/pages/home-desktop.webp",
      mobileImg: "/catalog/layers/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "左侧 240px 固定导航轨与分类筛条",
          nameEn: "Fixed Left Rail & Top Category Strip",
          layoutZh: "左轨加分类条",
          layoutEn: "Rail + Filter Bar",
          noteZh: "实测顶带 72px，左侧常驻纯白搜索与频道导航栏（含底部 Log in / Join for free），右区顶部排布 #F3F4F6 分类标签卡。",
          noteEn: "72px top filter bar paired with a monochrome left sidebar rail anchoring search, channel links, and auth actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.42 },
            mobile: { topPct: 0, heightPct: 3.1 }
          }
        },
        {
          index: "02",
          nameZh: "首屏三列设计作品墙与右侧招聘栏",
          nameEn: "Top 3-Col Shot Feed & Latest Jobs Card",
          layoutZh: "作品墙加招聘",
          layoutEn: "Shots + Jobs",
          noteZh: "零营销大标直奔主题：三列无边框高清 UI/品牌作品缩略图瀑布流，右上首栏嵌入简洁 Latest jobs 招聘简表。",
          noteEn: "Zero marketing banner—drops straight into a dense 3-column shot gallery alongside a compact Latest jobs list.",
          bounds: {
            desktop: { topPct: 2.42, heightPct: 29.58 },
            mobile: { topPct: 3.1, heightPct: 30.9 }
          }
        },
        {
          index: "03",
          nameZh: "中段精选仪表盘、动效界面与设计师新作流",
          nameEn: "Mid-Feed Dashboards & UI Shot Cards",
          layoutZh: "高清作品瀑布",
          layoutEn: "Masonry Grid",
          noteZh: "1px #E5E7EB 细描边圆角卡高密陈列深色图表、移动端与极简设计组件图，仅左下角保留迷你作者头像。",
          noteEn: "Crisp 10px-radius cards framed by 1px borders display high-density UI shots with minimal bottom-left author avatars.",
          bounds: {
            desktop: { topPct: 32.0, heightPct: 48.0 },
            mobile: { topPct: 34.0, heightPct: 48.0 }
          }
        },
        {
          index: "04",
          nameZh: "底部精选视觉卡收束区",
          nameEn: "Lower Curated Shot Grid",
          layoutZh: "底部作品收束",
          layoutEn: "Lower Shot Grid",
          noteZh: "延续三列纯粹作品陈列，全部界面装饰元素始终维持单色中性灰阶不喧宾夺主。",
          noteEn: "Continues the seamless monochrome gallery without promotional clutter.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 82.0, heightPct: 18.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "设计资源库",
      titleEn: "Resources",
      path: "/resources",
      url: "https://layers.to/resources",
      desktopImg: "/catalog/layers/pages/pricing-desktop.webp",
      mobileImg: "/catalog/layers/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "左栏导航与分组资源频道条",
          nameEn: "Left Rail & Resource Category Strip",
          layoutZh: "左轨加频道条",
          layoutEn: "Rail + Filter",
          noteZh: "延续左侧统一固定导航，顶部按 Trending / Category / Price 组织工具与组件筛选。",
          noteEn: "Preserves the monochrome left rail above Trending, Category, and Price resource controls.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.43 },
            mobile: { topPct: 0, heightPct: 1.4 }
          }
        },
        {
          index: "02",
          nameZh: "八大分类横滑工具卡片库（AI / MCP / Kits / Icons）",
          nameEn: "Categorized Tool & UI Kit Library Rows",
          layoutZh: "多行横向卡",
          layoutEn: "Category Rows",
          noteZh: "按 Design apps、AI builders、AI skills、MCP servers、Kits、Icons 等 11 个分类横排 16:9 封面 + 点赞收藏卡片。",
          noteEn: "Horizontal category shelves spanning Design Apps, AI Builders, MCP Servers, UI Kits, Icons, and Mockups.",
          bounds: {
            desktop: { topPct: 1.43, heightPct: 93.57 },
            mobile: { topPct: 1.4, heightPct: 92.6 }
          }
        },
        {
          index: "03",
          nameZh: "精选学习资源收尾行",
          nameEn: "Learning Shelf Closing Band",
          layoutZh: "学习卡收尾",
          layoutEn: "Closing Shelf",
          noteZh: "底部以设计书单与交互课程卡片收束全页。",
          noteEn: "Concludes cleanly with curated UI engineering and motion learning cards.",
          bounds: {
            desktop: { topPct: 95.0, heightPct: 5.0 },
            mobile: { topPct: 94.0, heightPct: 6.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "招聘广场",
      titleEn: "Jobs",
      path: "/jobs",
      url: "https://layers.to/jobs",
      desktopImg: "/catalog/layers/pages/changelog-desktop.webp",
      mobileImg: "/catalog/layers/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "左侧导航轨与 $99 发布岗位主标题区",
          nameEn: "Left Rail & $99 Job Post Hero",
          layoutZh: "左轨加发布台",
          layoutEn: "Rail + Job Hero",
          noteZh: "实测高 72px 顶部延续，居中 Find work you'll want to show off 标题配 6px 纯黑 Post a job for $99 主钮。",
          noteEn: "Centered masthead spotlighting the sharp obsidian $99 job-posting CTA above 62,000+ designer reach stats.",
          bounds: {
            desktop: { topPct: 0, heightPct: 14.0 },
            mobile: { topPct: 0, heightPct: 16.0 }
          }
        },
        {
          index: "02",
          nameZh: "Type/Experience/Remote 筛选条与极简岗位列表",
          nameEn: "Filter Bar & Monochrome Design Job List",
          layoutZh: "筛栏职位表",
          layoutEn: "Filter + Job Rows",
          noteZh: "单列细边框卡片展示 Figma、Perplexity、Duolingo、PostHog 等名企设计岗位，严格保持纯白底与灰度发布日期。",
          noteEn: "Single-column bordered rows listing design roles at Figma, Perplexity, Duolingo, and PostHog with zero decorative clutter.",
          bounds: {
            desktop: { topPct: 14.0, heightPct: 86.0 },
            mobile: { topPct: 16.0, heightPct: 84.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "设计师名录",
      titleEn: "Designers",
      path: "/designers",
      url: "https://layers.to/designers",
      desktopImg: "/catalog/layers/pages/docs-desktop.webp",
      mobileImg: "/catalog/layers/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "推荐设计师横卡与七维技能筛栏",
          nameEn: "Trending Designers & 7-Filter Toolbar",
          layoutZh: "横卡加筛栏",
          layoutEn: "Trending + Filters",
          noteZh: "顶部横向滚动陈列头部创作者头像及代表作缩略图，下方提供国家、技能、时薪与 Available for hire 拨片。",
          noteEn: "Horizontal featured creator carousel above Country, Skill, Experience, Budget, and Available-for-hire controls.",
          bounds: {
            desktop: { topPct: 0, heightPct: 24.0 },
            mobile: { topPct: 0, heightPct: 20.0 }
          }
        },
        {
          index: "02",
          nameZh: "三列设计师三联作品集卡矩阵与注册收口",
          nameEn: "3-Col Designer Trio-Shot Grid & Sign-Up Gate",
          layoutZh: "三联名片墙",
          layoutEn: "Trio-Shot Cards",
          noteZh: "每张名片内置三幅最新作品缩略图、头像昵称与纯黑 Follow 钮，底部以虚化渐变接 See every designer 注册卡片。",
          noteEn: "Each creator card pairs 3 mini-thumbnails with a sharp black Follow pill above the blurred See every designer CTA.",
          bounds: {
            desktop: { topPct: 24.0, heightPct: 76.0 },
            mobile: { topPct: 20.0, heightPct: 80.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "layers-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/layers/sections/01-header.webp",
      nameZh: "左侧导航轨顶端与横排分类筛选条",
      nameEn: "Left Rail Top & Horizontal Category Filter Strip",
      noteZh: "实测 72px 顶部在极简灰色标签（Minimalist / Mobile Design / Landing Page）旁右置 Trending 排序下拉。",
      noteEn: "72px filter header pairing #F3F4F6 category chips with the Trending sort dropdown and monochrome sidebar header."
    },
    {
      id: "layers-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 72px)",
      img: "/catalog/layers/sections/02-hero.webp",
      nameZh: "首屏三列高清作品瀑布流与右侧最新岗位卡",
      nameEn: "3-Column Masonry Shot Feed & Latest Jobs Card",
      noteZh: "无任何营销横幅遮挡，左 Rail 配三列设计师作品缩略图与右侧 SumUp/Perplexity/Figma 极简招聘列表同步入眼。",
      noteEn: "Direct-to-feed layout pairing the 200px left sidebar, 3-column creator shots, and crisp Latest jobs card."
    },
    {
      id: "layers-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 920px)",
      img: "/catalog/layers/sections/03-section.webp",
      nameZh: "高密度设计系统、硬件及暗黑图表作品网格",
      nameEn: "High-Density UI Systems & Dark Telemetry Shots",
      noteZh: "统一 10px 圆角与 1px 细描边承托高反差仪表盘、实体品牌与网页概念作品，底角仅保留迷你创作者头像。",
      noteEn: "10px-radius monochrome card grid putting 100% focus on community UI dashboards and brand explorations."
    },
    {
      id: "layers-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (/docs y: 60px)",
      img: "/catalog/layers/sections/04-section.webp",
      nameZh: "设计师名录页三联作品卡片与纯黑 Follow 按钮",
      nameEn: "Designers Directory Trio-Shot Cards & Follow Pill",
      noteZh: "七维条件筛选栏下方按三列排布每位设计师的三连作品缩略图、@账号与 6px 纯黑 Follow 按钮。",
      noteEn: "Filter toolbar above 3-column creator cards featuring trio thumbnails and sharp obsidian Follow buttons."
    },
    {
      id: "layers-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 60px)",
      img: "/catalog/layers/sections/05-pricing-tiers.webp",
      nameZh: "设计资源库分组货架（Design Apps / AI Builders）",
      nameEn: "Resources Library Shelves (Design Apps & Code Tools)",
      noteZh: "清晰分类横列 Figma、Framer、Webflow、Sketch 与前端 AI 工具卡，保持整洁统一纯白灰阶骨架。",
      noteEn: "Categorized resource shelves showcasing Figma, Framer, Webflow, Sketch, and developer tools."
    },
    {
      id: "layers-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 480px (/docs y: 1547px)",
      img: "/catalog/layers/sections/06-footer.webp",
      nameZh: "模糊渐隐预览与 See every designer 引导收尾",
      nameEn: "Blurred Gallery Tail & See Every Designer Gate",
      noteZh: "在设计师名录末排轻柔雾化渐变之上居中落位 See every designer 注册双按钮，保持瀑布流克制收束。",
      noteEn: "Centered Log in / Join for free directory gate floating over softly faded portfolio rows."
    }
  ],
  measuredColors: [
    {
      roleZh: "侧栏、筛选区与瀑布流主画布",
      roleEn: "Canvas Pure White",
      cssVar: "--brand-c1",
      hex: "#FFFFFF",
      share: "79.2%"
    },
    {
      roleZh: "深色界面作品缩略图高对比占比",
      roleEn: "Shot Showcase Dark",
      cssVar: "--brand-c2",
      hex: "#000000",
      share: "19.3%"
    },
    {
      roleZh: "顶部分类标签块与搜索输入框浅底",
      roleEn: "Filter Chip Gray",
      cssVar: "--brand-c3",
      hex: "#F3F4F6",
      share: "1.4%"
    },
    {
      roleZh: "Join for free 主行动按钮与主墨色",
      roleEn: "Obsidian Primary CTA",
      cssVar: "--brand-c4",
      hex: "#030712",
      share: "0.1%"
    },
    {
      roleZh: "导航条目与标签文案默认字色",
      roleEn: "Slate Secondary Ink",
      cssVar: "--brand-c5",
      hex: "#374151",
      share: "—"
    },
    {
      roleZh: "岗位发布时间、次级导航与版权细字",
      roleEn: "Muted Meta Ink",
      cssVar: "--brand-c6",
      hex: "#6B7280",
      share: "—"
    }
  ],
  measuredTypography: [
    {
      level: "Section Heading",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "13px",
      weight: "600",
      lineHeight: "20px",
      tracking: "0px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 13px; font-weight: 600; line-height: 20px; letter-spacing: 0px; color: #111827;"
    },
    {
      level: "Nav & Filter Body",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px",
      tracking: "0px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 14px; font-weight: 400; line-height: 20px; letter-spacing: 0px; color: #374151;"
    },
    {
      level: "Job Meta Micro",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "12px",
      weight: "500",
      lineHeight: "16px",
      tracking: "0px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 12px; font-weight: 500; line-height: 16px; letter-spacing: 0px; color: #6B7280;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "32px 紧凑高度炭黑实心主钮，配 6px 利落小圆角",
      targetEn: "Primary Button",
      radius: "6px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "102px × 32px · bg #030712 · radius 6px",
      cssSnippet: "border-radius: 6px; border: 1px solid transparent; /* 102px × 32px · bg #030712 · radius 6px */"
    },
    {
      targetZh: "顶部分类筛选块高度 32px、6px 圆角浅灰底",
      targetEn: "Category Tag Chip",
      radius: "6px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "32px height · bg #F3F4F6 · radius 6px",
      cssSnippet: "border-radius: 6px; border: 1px solid transparent; /* 32px height · bg #F3F4F6 · radius 6px */"
    },
    {
      targetZh: "12px 紧凑栅格间距承载三列 10px 圆角作品卡片",
      targetEn: "3-Col Shot Masonry",
      radius: "8px",
      border: "",
      shadow: "none",
      extra: "10px card radius · 1px #E5E7EB border · tight 12px gutter",
      cssSnippet: "border-radius: 8px; border: ; /* 10px card radius · 1px #E5E7EB border · tight 12px gutter */"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "分类标签悬停略微加深灰底并提升字色对比",
      targetEn: "Filter Chip",
      restBg: "#F3F4F6",
      restBorder: "transparent",
      restColor: "#374151",
      hoverBg: "#E5E7EB",
      hoverBorder: "transparent",
      hoverColor: "#030712",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".layers-interactive { background: #F3F4F6; border-color: transparent; color: #374151; transition: all 180ms ease; }\n.layers-interactive:hover { background: #E5E7EB; border-color: transparent; color: #030712; }"
    },
    {
      targetZh: "作品卡片悬停浮现轻量作者与快捷操作层",
      targetEn: "Design Shot Tile",
      restBg: "transparent",
      restBorder: "#E5E7EB",
      restColor: "#111827",
      hoverBg: "transparent",
      hoverBorder: "#E5E7EB",
      hoverColor: "#111827",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".layers-interactive { background: transparent; border-color: #E5E7EB; color: #111827; transition: all 180ms ease; }\n.layers-interactive:hover { background: transparent; border-color: #E5E7EB; color: #111827; }"
    }
  ]
};
