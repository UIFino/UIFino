import type { CatalogScrapedData } from "@/core/design-md";

export const miseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://mise.jdx.dev/",
      desktopImg: "/catalog/mise/pages/home-desktop.webp",
      mobileImg: "/catalog/mise/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖宣白极简导航栏",
          nameEn: "Warm Paper Dev Navbar",
          layoutZh: "单行白顶栏",
          layoutEn: "Simple Bar",
          noteZh: "64px 高暖象牙白（#FFFCF9）顶栏左置标志性 mise-en-place 徽标，右侧排列核心指南入口、搜索触发框与 GitHub。",
          noteEn: "64px warm #FFFCF9 top bar pairing the mise-en-place mark with crisp documentation links, search box, and version switcher.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.89 },
            mobile: { topPct: 0, heightPct: 0.54 }
          }
        },
        {
          index: "02",
          nameZh: "酒红粗标双栏主首屏",
          nameEn: "Burgundy Editorial Hero",
          layoutZh: "左文右终端",
          layoutEn: "Copy + Terminal",
          noteZh: "左列 60px Roc Grotesk 深酒红（#8B2252）负字距主标配 Get started 按钮，右列呈现交互式 mise.toml 配置卡。",
          noteEn: "Left 60px tight-tracked burgundy (#8B2252) display wordmark and CTA beside an interactive mise.toml configuration preview.",
          bounds: {
            desktop: { topPct: 0.89, heightPct: 9.71 },
            mobile: { topPct: 0.54, heightPct: 9.46 }
          }
        },
        {
          index: "03",
          nameZh: "黑底演练视频放映厅",
          nameEn: "Dark Showreel Terminal",
          layoutZh: "黑底演示框",
          layoutEn: "Video Terminal",
          noteZh: "深墨（#251D26）宽屏放映窗动态演示目录切换时自动同步 Node 版本。",
          noteEn: "High-contrast #251D26 terminal showreel demonstrating automatic per-directory tool version switching.",
          bounds: {
            desktop: { topPct: 10.6, heightPct: 10.9 },
            mobile: { topPct: 10.0, heightPct: 10.0 }
          }
        },
        {
          index: "04",
          nameZh: "四大核心能力分栏墙",
          nameEn: "What Mise Manages Grid",
          layoutZh: "四列细线阵",
          layoutEn: "4-Col Pillars",
          noteZh: "暖沙米细线（#E2D9D3）清晰区隔 Dev tools、Environments、Tasks 与 Bootstrap 四大场景。",
          noteEn: "Warm #E2D9D3 hairline columns detailing Dev tools, Environments, Tasks, and Bootstrap workflows.",
          bounds: {
            desktop: { topPct: 21.5, heightPct: 10.0 },
            mobile: { topPct: 20.0, heightPct: 12.0 }
          }
        },
        {
          index: "05",
          nameZh: "环境变量与锁文件演练",
          nameEn: "Env, Lockfile & Bootstrap",
          layoutZh: "图文交替阵",
          layoutEn: "Feature Zigzag",
          noteZh: "暖米底（#F4EFEB）交替展开千级工具注册表、锁文件校验与多步首日上手命令。",
          noteEn: "Alternates #F4EFEB warm sand bands detailing 1,000+ tool registries, lockfile verification, and interactive first-run steps.",
          bounds: {
            desktop: { topPct: 31.5, heightPct: 49.5 },
            mobile: { topPct: 32.0, heightPct: 51.0 }
          }
        },
        {
          index: "06",
          nameZh: "团队集成特性与网格",
          nameEn: "Fit Into Your Setup Grid",
          layoutZh: "三列特性格",
          layoutEn: "3-Col Features",
          noteZh: "收拢 CI 集成、IDE 插件、密钥加密与 Monorepo 任务支持。",
          noteEn: "Structured three-column overview covering CI pipelines, editor hooks, secrets, and monorepo tasks.",
          bounds: {
            desktop: { topPct: 81.0, heightPct: 9.6 },
            mobile: { topPct: 83.0, heightPct: 8.5 }
          }
        },
        {
          index: "07",
          nameZh: "深酒红号召带与极简页脚",
          nameEn: "Burgundy CTA & Footer",
          layoutZh: "红带加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "全宽 #4E1626 深酒红横幅居中展示 Allez. Prep your station. 安装命令与简洁开源赞助底栏。",
          noteEn: "Full-bleed #4E1626 burgundy CTA strip highlighting curl install command above minimalist sponsor credits.",
          bounds: {
            desktop: { topPct: 90.6, heightPct: 9.4 },
            mobile: { topPct: 91.5, heightPct: 8.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "mise-sec-01",
      index: "01",
      nameZh: "暖象牙白极简顶栏",
      nameEn: "Warm Paper Top Navbar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/mise/sections/01-header.webp",
      noteZh: "64px 清爽 #FFFCF9 顶栏配暖灰细线搜索框与精炼导航。",
      noteEn: "64px warm-ivory navbar uniting the mise mark, concise links, and subtle search button."
    },
    {
      id: "mise-sec-02",
      index: "02",
      nameZh: "深酒红主标与配置首屏",
      nameEn: "Burgundy Hero & TOML Card",
      selector: "<section>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/mise/sections/02-hero.webp",
      noteZh: "将法式厨房秩序感融入 CLI 官网：酒红主标配暖米细框 mise.toml 配置。",
      noteEn: "Brings editorial culinary calm to CLI tooling via #8B2252 typography and crisp TOML previews."
    },
    {
      id: "mise-sec-03",
      index: "03",
      nameZh: "深墨交互终端演示窗",
      nameEn: "Dark Terminal Showreel",
      selector: "<section>",
      bbox: "1440 × 700px (y: 760px)",
      img: "/catalog/mise/sections/03-showreel.webp",
      noteZh: "深紫炭（#251D26）宽幕放映窗直观展示自动环境切换。",
      noteEn: "High-contrast #251D26 terminal showcase illustrating effortless version switching."
    },
    {
      id: "mise-sec-04",
      index: "04",
      nameZh: "四列工具管理能力矩阵",
      nameEn: "What Mise Manages Columns",
      selector: "<section>",
      bbox: "1440 × 680px (y: 1580px)",
      img: "/catalog/mise/sections/04-manages.webp",
      noteZh: "极细 #E2D9D3 暖沙分割线清爽呈现工具、环境、任务与初始化四大能力。",
      noteEn: "Balanced four-column breakdown covering tools, env vars, tasks, and bootstrapping."
    },
    {
      id: "mise-sec-05",
      index: "05",
      nameZh: "环境变量与工具注册表",
      nameEn: "Env Switching & Registry",
      selector: "<section>",
      bbox: "1440 × 680px (y: 2260px)",
      img: "/catalog/mise/sections/05-env.webp",
      noteZh: "直观双栏演示多目录切换并罗列 1,000+ 开箱工具生态徽标。",
      noteEn: "Two-column environment showcase anchored by the 1,000+ supported tools index."
    },
    {
      id: "mise-sec-06",
      index: "06",
      nameZh: "深酒红号召带与赞助页脚",
      nameEn: "Burgundy Closing CTA Band",
      selector: "<footer>",
      bbox: "1440 × 672px (y: 6500px)",
      img: "/catalog/mise/sections/06-cta-footer.webp",
      noteZh: "#4E1626 深酒红通栏以诗意文案配一行安装指令优雅收束全站。",
      noteEn: "Striking #4E1626 burgundy band framing the one-line installer above understated sponsor marks."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖象牙白主画布底色",
      roleEn: "Warm Ivory Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFCF9",
      share: "64.4%"
    },
    {
      roleZh: "暖沙米交替区块底色",
      roleEn: "Warm Sand Surface",
      cssVar: "--brand-surface",
      hex: "#F4EFEB",
      share: "22.6%"
    },
    {
      roleZh: "深酒红底部号召通栏",
      roleEn: "Deep Burgundy Band",
      cssVar: "--brand-burgundy",
      hex: "#4E1626",
      share: "6.6%"
    },
    {
      roleZh: "暖石细线分割与边框",
      roleEn: "Warm Stone Border",
      cssVar: "--brand-border",
      hex: "#E2D9D3",
      share: "2.6%"
    },
    {
      roleZh: "深梅紫墨终端展示底",
      roleEn: "Plum Charcoal Terminal",
      cssVar: "--brand-terminal",
      hex: "#251D26",
      share: "1.4%"
    },
    {
      roleZh: "玫瑰酒红核心强调色",
      roleEn: "Rosewood Brand Accent",
      cssVar: "--brand-accent",
      hex: "#8B2252",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Roc Grotesk",
      freeAlternative: "Space Grotesk",
      size: "60px",
      weight: "700",
      lineHeight: "66px (1.10)",
      tracking: "-3px",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 60px; font-weight: 700; line-height: 1.1; letter-spacing: -0.05em; color: #8B2252;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "22.4px",
      weight: "500",
      lineHeight: "24.64px (1.10)",
      tracking: "-0.22px",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 22.4px; font-weight: 500; line-height: 1.1; letter-spacing: -0.01em; color: #2C2428;"
    },
    {
      level: "Body Copy",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #60565B;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "DM Sans",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.54; color: #2C2428;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "暖米底快捷键搜索框",
      targetEn: "Warm Paper Search Trigger",
      radius: "7px",
      border: "1px solid #E2D9D3",
      shadow: "none",
      extra: "height: 40px · bg #F7F3EF · color #60565B",
      cssSnippet:
        "height: 40px; padding: 0 12px; border-radius: 7px; background: #F7F3EF; border: 1px solid #E2D9D3; color: #60565B;"
    },
    {
      targetZh: "暖沙细线配置文件卡",
      targetEn: "Hairline TOML Config Card",
      radius: "8px",
      border: "1px solid #E2D9D3",
      shadow: "none",
      extra: "bg #FFFFFF · clean monospace syntax",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E2D9D3; border-radius: 8px; padding: 20px;"
    },
    {
      targetZh: "酒红全幅收尾行动通栏",
      targetEn: "Burgundy Closing Banner",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "bg #4E1626 · color #FFFCF9",
      cssSnippet:
        "background: #4E1626; color: #FFFCF9; padding: 80px 24px; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "酒红主行动按钮",
      targetEn: "Burgundy Primary CTA",
      restBg: "#8B2252",
      restBorder: "#8B2252",
      restColor: "#FFFFFF",
      hoverBg: "#4E1626",
      hoverBorder: "#4E1626",
      hoverColor: "#FFFCF9",
      transition: "180ms ease",
      cssSnippet:
        ".mise-cta { background: #8B2252; color: #FFFFFF; border-radius: 7px; transition: background-color 180ms ease; }\n.mise-cta:hover { background: #4E1626; }"
    },
    {
      targetZh: "暖石细框搜索按钮",
      targetEn: "Warm Search Control",
      restBg: "#F7F3EF",
      restBorder: "#E2D9D3",
      restColor: "#60565B",
      hoverBg: "#FFFFFF",
      hoverBorder: "#8B2252",
      hoverColor: "#8B2252",
      transition: "200ms ease",
      cssSnippet:
        ".mise-search { background: #F7F3EF; border: 1px solid #E2D9D3; color: #60565B; border-radius: 7px; transition: all 200ms ease; }\n.mise-search:hover { background: #FFFFFF; border-color: #8B2252; color: #8B2252; }"
    }
  ]
};
