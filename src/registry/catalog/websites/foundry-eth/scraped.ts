import type { CatalogScrapedData } from "@/core/design-md";

export const foundryEthScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "工具首页",
      titleEn: "Home",
      path: "/",
      url: "https://getfoundry.sh/",
      desktopImg: "/catalog/foundry-eth/pages/home-desktop.webp",
      mobileImg: "/catalog/foundry-eth/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "锻造插画主视觉与安装条",
          nameEn: "Anvil Banner Hero & Install",
          layoutZh: "居中插画主屏",
          layoutEn: "Centered Hero",
          noteZh: "暖纸白 #FAFAFA 画布居中放置暗金铁砧版画横幅，紧接安装命令行条与 #F6B128 熔金主按钮。",
          noteEn: "Warm #FAFAFA canvas centering the dark-gold anvil banner above the curl install strip and #F6B128 CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 56.0 },
            mobile: { topPct: 0, heightPct: 43.0 }
          }
        },
        {
          index: "02",
          nameZh: "四大核心工具二乘二矩阵",
          nameEn: "Forge/Cast/Anvil/Chisel Grid",
          layoutZh: "四宫格工具卡",
          layoutEn: "2x2 Tool Grid",
          noteZh: "纯白 1px #E9E9E9 描边卡片对称展示 Forge、Cast、Anvil 与 Chisel 四件以太坊智能合约套件。",
          noteEn: "Crisp 1px-bordered white cards grouping Forge, Cast, Anvil, and Chisel smart contract tools.",
          bounds: {
            desktop: { topPct: 56.0, heightPct: 24.0 },
            mobile: { topPct: 43.0, heightPct: 35.0 }
          }
        },
        {
          index: "03",
          nameZh: "单色支持机构标志栏",
          nameEn: "Ecosystem Supporters Strip",
          layoutZh: "居中双徽标栏",
          layoutEn: "Centered Sponsors",
          noteZh: "页面底部克制居中排布 Paradigm 与 Tempo 单色徽标，衬托专业研究机构背书。",
          noteEn: "Minimal bottom band displaying monochrome Paradigm and Tempo sponsor wordmarks.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 78.0, heightPct: 22.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://getfoundry.sh/changelog",
      desktopImg: "/catalog/foundry-eth/pages/changelog-desktop.webp",
      mobileImg: "/catalog/foundry-eth/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "日志首屏与导语",
          nameEn: "Changelog Hero Intro",
          layoutZh: "单栏居中页头",
          layoutEn: "Editorial Intro",
          noteZh: "简洁单栏阅读宽度呈现 Changelog 大标题与发布记录导语。",
          noteEn: "Focused editorial column introducing the Foundry release changelog stream.",
          bounds: {
            desktop: { topPct: 0, heightPct: 8.15 },
            mobile: { topPct: 0, heightPct: 6.16 }
          }
        },
        {
          index: "02",
          nameZh: "v1.5 版本发布条目",
          nameEn: "Foundry v1.5 Release Notes",
          layoutZh: "单栏时间线块",
          layoutEn: "Release Entry",
          noteZh: "突出版本号徽标、日期元信息与清晰分级的新特性和兼容性改动列表。",
          noteEn: "Structured release entry combining version badge, date stamp, and scannable breaking-change callouts.",
          bounds: {
            desktop: { topPct: 8.15, heightPct: 27.49 },
            mobile: { topPct: 6.16, heightPct: 26.39 }
          }
        },
        {
          index: "03",
          nameZh: "v1.4 版本发布条目",
          nameEn: "Foundry v1.4 Release Notes",
          layoutZh: "单栏时间线块",
          layoutEn: "Release Entry",
          noteZh: "以一致的排版间距与代码高亮标签陈列中段历史版本变更细节。",
          noteEn: "Consistent typographic rhythm with inline code badges detailing v1.4 upgrades.",
          bounds: {
            desktop: { topPct: 35.64, heightPct: 27.49 },
            mobile: { topPct: 32.55, heightPct: 26.39 }
          }
        },
        {
          index: "04",
          nameZh: "v1.3 版本与底部收口",
          nameEn: "Foundry v1.3 & Feedback",
          layoutZh: "条目配反馈条",
          layoutEn: "Entry + Feedback",
          noteZh: "收尾历史条目附带轻量编辑建议链接与简洁文档底栏。",
          noteEn: "Closing release notes paired with lightweight documentation feedback and edit links.",
          bounds: {
            desktop: { topPct: 63.13, heightPct: 36.87 },
            mobile: { topPct: 58.94, heightPct: 41.06 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "实践指南",
      titleEn: "Guides",
      path: "/guides",
      url: "https://getfoundry.sh/guides",
      desktopImg: "/catalog/foundry-eth/pages/docs-desktop.webp",
      mobileImg: "/catalog/foundry-eth/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "指南首屏与部署",
          nameEn: "Guides Hero & Deploy",
          layoutZh: "双列文档卡片",
          layoutEn: "2-Col Doc Index",
          noteZh: "顶部汇总智能合约部署与确定性地址计算等高频实操指南入口。",
          noteEn: "Directory introduction grouping deployment workflows and deterministic address guides.",
          bounds: {
            desktop: { topPct: 0, heightPct: 28.0 },
            mobile: { topPct: 0, heightPct: 22.0 }
          }
        },
        {
          index: "02",
          nameZh: "测试与脚本化卡片网格",
          nameEn: "Testing & Scripting Matrix",
          layoutZh: "双列索引网格",
          layoutEn: "2-Col Card Grid",
          noteZh: "规整呈现模糊测试、覆盖率统计、Gas 快照与多链脚本指南链接。",
          noteEn: "Structured grid linking fuzzing, coverage, gas snapshots, and scripting recipes.",
          bounds: {
            desktop: { topPct: 28.0, heightPct: 36.0 },
            mobile: { topPct: 22.0, heightPct: 34.0 }
          }
        },
        {
          index: "03",
          nameZh: "调试优化与迁移底栏",
          nameEn: "Debugging & Migrations",
          layoutZh: "分组链接收尾",
          layoutEn: "Grouped Doc Links",
          noteZh: "集中收录性能优化、安全审计、Tempo 支付与框架迁移指南收尾。",
          noteEn: "Closing sections for gas optimization, auditing, Tempo payments, and migration guides.",
          bounds: {
            desktop: { topPct: 64.0, heightPct: 36.0 },
            mobile: { topPct: 56.0, heightPct: 44.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "foundry-eth-sec-01",
      index: "01",
      nameZh: "铁砧版画主视觉与安装栏",
      nameEn: "Anvil Hero & Install Bar",
      selector: "<article>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/foundry-eth/sections/01-article.webp",
      noteZh: "暖纸白底托起高对比暗金铁砧插画、命令行安装框与 #F6B128 熔金按钮。",
      noteEn: "Off-white paper canvas framing the dark-gold anvil emblem, install snippet, and #F6B128 button."
    },
    {
      id: "foundry-eth-sec-02",
      index: "02",
      nameZh: "四件套工具卡片与赞助墙",
      nameEn: "4-Tool Cards & Supporters",
      selector: "<article>",
      bbox: "1440 × 738px (y: 840px)",
      img: "/catalog/foundry-eth/sections/02-tools-supporters.webp",
      noteZh: "双行双列白卡陈列 Forge/Cast/Anvil/Chisel，底部居中排布单色支持者标志。",
      noteEn: "Clean two-by-two tool cards for Forge, Cast, Anvil, and Chisel above monochrome supporters."
    }
  ],
  measuredColors: [
    {
      roleZh: "柔和浅纸白画布底色",
      roleEn: "Soft Paper Canvas",
      cssVar: "--foundry-canvas",
      hex: "#FAFAFA",
      share: "91.7%"
    },
    {
      roleZh: "纯白卡片与代码底色",
      roleEn: "Pure White Card Surface",
      cssVar: "--foundry-surface",
      hex: "#FFFFFF",
      share: "6.9%"
    },
    {
      roleZh: "招牌熔金锻造强调色",
      roleEn: "Molten Forge Gold",
      cssVar: "--foundry-accent",
      hex: "#F6B128",
      share: "1.4%"
    },
    {
      roleZh: "深炭黑正文字体色",
      roleEn: "Charcoal Body Ink",
      cssVar: "--foundry-ink",
      hex: "#2B2B2B",
      share: "1.2%"
    },
    {
      roleZh: "冷灰元信息次级字色",
      roleEn: "Muted Technical Gray",
      cssVar: "--foundry-muted",
      hex: "#717171",
      share: "0.8%"
    },
    {
      roleZh: "发丝描边浅灰卡片框",
      roleEn: "Hairline Card Border",
      cssVar: "--foundry-border",
      hex: "#E9E9E9",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "24px",
      weight: "500",
      lineHeight: "24px (1.00)",
      tracking: "-0.025em",
      cssSnippet:
        'font-family: "Geist", sans-serif; font-size: 24px; font-weight: 500; line-height: 1.0; letter-spacing: -0.025em; color: #000000;'
    },
    {
      level: "Lead Body",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "24px",
      weight: "400",
      lineHeight: "32px (1.33)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Geist", sans-serif; font-size: 24px; font-weight: 400; line-height: 1.33; color: #2B2B2B;'
    },
    {
      level: "CLI Install",
      detectedFamily: "ui-monospace",
      freeAlternative: "Geist Mono",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0.005em",
      cssSnippet:
        'font-family: "Geist Mono", monospace; font-size: 16px; font-weight: 400; line-height: 1.5; color: #2B2B2B;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "熔金主行动按钮（Get Started）",
      targetEn: "Molten Gold CTA Button",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 45px · #000000 ink",
      cssSnippet:
        "height: 45px; padding: 0 20px; border-radius: 8px; background: #F6B128; color: #000000; font-weight: 500;"
    },
    {
      targetZh: "四件套白底细框工具卡",
      targetEn: "Hairline Tool Card",
      radius: "8px",
      border: "1px solid #E9E9E9",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet:
        "padding: 20px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E9E9E9; box-shadow: none;"
    },
    {
      targetZh: "单行终端安装指令条",
      targetEn: "CLI Install Command Box",
      radius: "8px",
      border: "1px solid #E9E9E9",
      shadow: "none",
      extra: "monospace inline copy",
      cssSnippet:
        "padding: 10px 16px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E9E9E9;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "熔金主按钮（Get Started）",
      targetEn: "Gold Primary CTA",
      restBg: "#F6B128",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#DF9C16",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "background-color 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".foundry-btn { background: #F6B128; color: #000000; border-radius: 8px; transition: background-color 150ms ease; }\n.foundry-btn:hover { background: #DF9C16; }"
    },
    {
      targetZh: "次级描边文档按钮（Guides）",
      targetEn: "Outlined Guides Button",
      restBg: "#FFFFFF",
      restBorder: "#E9E9E9",
      restColor: "#2B2B2B",
      hoverBg: "#F2F2F2",
      hoverBorder: "#D4D4D4",
      hoverColor: "#000000",
      transition: "all 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".foundry-btn-sec { background: #FFFFFF; border: 1px solid #E9E9E9; color: #2B2B2B; }\n.foundry-btn-sec:hover { background: #F2F2F2; color: #000000; }"
    }
  ]
};
