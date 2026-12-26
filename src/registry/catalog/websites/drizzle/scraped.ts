import type { CatalogScrapedData } from "@/core/design-md";

export const drizzleScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1024px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://orm.drizzle.team/",
      desktopImg: "/catalog/drizzle/pages/home-desktop.webp",
      mobileImg: "/catalog/drizzle/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "品牌标识 + 主导航链接 + 核心行动按钮",
          layoutEn: "Brand Mark + Primary Links + Action CTA",
          noteZh: "固定于页面顶部的导航条（约 76px），承接核心文档、定价与登录注册入口。",
          noteEn: "Top navigation bar (~76px) anchoring brand mark, navigation links, and primary sign-up CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.9
            },
            mobile: {
              topPct: 0,
              heightPct: 0.83
            }
          }
        },
        {
          index: "02",
          nameZh: "手绘水滴首屏与极客特性长流",
          nameEn: "Hand-Drawn Raindrop Hero & Geek Feature Feed",
          layoutZh: "1024px 居中白纸单轨 + 胶囊导航 + 互动小游戏首屏 + 代码对照卡",
          layoutEn: "1024px White Rail + Centered Pill Nav + Playful Hero + Code Demos",
          noteZh: "全站聚焦 1024px 极简纯白 #FFFFFF 画布，顶部悬浮圆弧描边胶囊导航，首屏以手写蓝色涂鸦“ship ship ship”划掉“settle”并搭配简笔画水滴数据库小人与复古交互小游戏，向下延续快速发版进度条、零依赖 SQL 对照卡与赞助墙。",
          noteEn: "Focused 1024px #FFFFFF canvas topped by a centered pill nav, pairing hand-drawn blue marker annotations, doodle raindrop mascots, and an embedded mini-game with ship-fast release logs and zero-overhead SQL comparisons.",
          bounds: {
            desktop: {
              topPct: 0.9,
              heightPct: 96.6
            },
            mobile: {
              topPct: 0.83,
              heightPct: 92.55
            }
          }
        },
        {
          index: "03",
          nameZh: "极简开源社区底部收束带",
          nameEn: "Minimalist Open-Source Footer Band",
          layoutZh: "210px 紧凑纯白底栏 + 开源链接",
          layoutEn: "210px Compact White Footer + OSS Links",
          noteZh: "零冗余收束文档、GitHub、Discord、Twitter 与开源协议声明，保持独立开发团队的克制节奏。",
          noteEn: "Compact 210px white footer indexing docs, GitHub, Discord, and open-source licensing with zero corporate bloat.",
          bounds: {
            desktop: {
              topPct: 97.5,
              heightPct: 2.5
            },
            mobile: {
              topPct: 93.38,
              heightPct: 6.62
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "drizzle-sec-01",
      index: "01",
      nameZh: "胶囊导航、手写涂鸦首屏与水滴插画区",
      nameEn: "Pill Nav, Marker-Scribble Hero & Raindrop Doodles",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/drizzle/sections/01-div.webp",
      noteZh: "纯白 #FFFFFF 画布上以浅灰 #F6F6F7 紧凑入口网格（Get Started / Docs / Search / Talk to creator）配蓝色手绘批注与简笔画小游戏，反叛千篇一律的企业 SaaS 模板。",
      noteEn: "Pure #FFFFFF canvas combining compact #F6F6F7 quick-action tiles, blue hand-drawn marker text, doodle raindrops, and an interactive whiteboard mini-game."
    },
    {
      id: "drizzle-sec-02",
      index: "02",
      nameZh: "紧凑开源底部导航带",
      nameEn: "Compact Open-Source Footer Strip",
      selector: "<div>",
      bbox: "1440 × 210px (y: 8203px)",
      img: "/catalog/drizzle/sections/02-div.webp",
      noteZh: "210px 轻量白底页脚延续 1024px 居中收束秩序，简洁直达核心开源频道。",
      noteEn: "Lightweight 210px white footer aligned to the 1024px reading rail."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白极简主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "98.0%"
    },
    {
      roleZh: "浅雾灰快捷动作块",
      roleEn: "Soft Gray Tile Surface",
      cssVar: "--brand-surface",
      hex: "#F6F6F7",
      share: "1.8%"
    },
    {
      roleZh: "深墨炭黑核心标题",
      roleEn: "Deep Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#222222",
      share: "0.9%"
    },
    {
      roleZh: "中灰阅读正文墨",
      roleEn: "Neutral Body Ink",
      cssVar: "--brand-body",
      hex: "#444444",
      share: "0.7%"
    },
    {
      roleZh: "手绘马克笔钴蓝强调",
      roleEn: "Marker Sketch Blue Accent",
      cssVar: "--brand-accent",
      hex: "#3B82F6",
      share: "0.5%"
    },
    {
      roleZh: "发版进度亮绿状态色",
      roleEn: "Shipped Status Green",
      cssVar: "--brand-green",
      hex: "#4BB74B",
      share: "0.5%"
    },
    {
      roleZh: "淡灰极细分割线",
      roleEn: "Subtle Hairline Border",
      cssVar: "--brand-border",
      hex: "#E8E8E8",
      share: "0.4%"
    },
    {
      roleZh: "次级灰说明文字",
      roleEn: "Muted Metadata Ink",
      cssVar: "--brand-muted",
      hex: "#626262",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 / H2 Display",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "32px",
      weight: "600",
      lineHeight: "48px (1.50)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", ui-sans-serif, system-ui, sans-serif; font-size: 32px; font-weight: 600; line-height: 1.5; color: #222222;"
    },
    {
      level: "H3 Tile & Subhead",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "14px",
      weight: "600",
      lineHeight: "21px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", ui-sans-serif, system-ui, sans-serif; font-size: 14px; font-weight: 600; line-height: 1.5; color: #222222;"
    },
    {
      level: "Body & Helper",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", ui-sans-serif, system-ui, sans-serif; font-size: 12px; font-weight: 400; line-height: 1.5; color: #626262;"
    },
    {
      level: "SQL & CLI Code",
      detectedFamily: "Menlo",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", Menlo, monospace; font-size: 13px; font-weight: 400; line-height: 1.54; color: #0A0A0A;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "浅灰快捷功能砖（Get Started / Documentation）",
      targetEn: "Soft Gray Quick-Action Tile",
      radius: "6px",
      border: "1px solid #E8E8E8",
      shadow: "none",
      extra: "height: 40px · background: #F6F6F7 · color: #222222",
      cssSnippet: "height: 40px; padding: 0 14px; border-radius: 6px; background: #F6F6F7; border: 1px solid #E8E8E8; color: #222222; font-weight: 600;"
    },
    {
      targetZh: "居中弧形描边胶囊导航容器",
      targetEn: "Centered Pill Navbar Container",
      radius: "9999px",
      border: "1px solid #E8E8E8",
      shadow: "none",
      extra: "background: #FFFFFF · compact 4-link centered pill",
      cssSnippet: "border-radius: 9999px; background: #FFFFFF; border: 1px solid #E8E8E8; padding: 8px 24px;"
    },
    {
      targetZh: "1024px 紧凑开发者内容中轴",
      targetEn: "1024px Compact Developer Reading Rail",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "max-width: 1024px · 98% crisp white whitespace ratio",
      cssSnippet: "max-width: 1024px; margin: 0 auto; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "浅灰快捷动作砖（Get Started）",
      targetEn: "Soft Gray Quick-Action Tile",
      restBg: "#F6F6F7",
      restBorder: "#E8E8E8",
      restColor: "#222222",
      hoverBg: "#EAECEF",
      hoverBorder: "#222222",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".dz-tile { background: #F6F6F7; border: 1px solid #E8E8E8; color: #222222; border-radius: 6px; transition: all 150ms ease; }\n.dz-tile:hover { background: #EAECEF; border-color: #222222; color: #000000; }"
    },
    {
      targetZh: "开源星标计数按钮（35k+）",
      targetEn: "GitHub Star Counter Button",
      restBg: "#FFFFFF",
      restBorder: "#E8E8E8",
      restColor: "#222222",
      hoverBg: "#F6F6F7",
      hoverBorder: "#212931",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".dz-star { background: #FFFFFF; border: 1px solid #E8E8E8; color: #222222; border-radius: 6px; transition: all 150ms ease; }\n.dz-star:hover { background: #F6F6F7; border-color: #212931; }"
    }
  ]
};
