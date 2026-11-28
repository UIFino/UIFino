import type { CatalogScrapedData } from "@/core/design-md";

export const posthogScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "979px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://posthog.com/",
      desktopImg: "/catalog/posthog/pages/home-desktop.jpg",
      mobileImg: "/catalog/posthog/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "复古桌面悬浮顶栏",
          nameEn: "Retro Desktop Floating Menu Bar",
          layoutZh: "左四色刺猬标与 6 项菜单右琥珀行动钮与搜索",
          layoutEn: "Floating OS Menu Bar",
          noteZh: "高度 56px，悬浮在青草虚化壁纸与圆角窗口之上，暖灰绿玻璃底配 6 项紧凑菜单与高饱和琥珀金 Get started – free 实体边按钮。",
          noteEn: "56px floating sage-tinted OS menu bar over blurred meadow wallpaper with 6 compact menu links, amber 3D-bordered CTA, and utility icons.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.33
            },
            mobile: {
              topPct: 0,
              heightPct: 3.25
            }
          }
        },
        {
          index: "02",
          nameZh: "上下文层首屏、品红标签窗与双栏客户墙",
          nameEn: "Context-Layer Hero, Magenta Tabs & Dual Logo Wall",
          layoutZh: "桌面图标夹抱主窗 + 荧光蓝标 + 3 标签交互盒 + 客户双栏",
          layoutEn: "OS Window Hero + Tabbed Demo + Logos",
          noteZh: "左右两侧分布 Home/MCP/Docs/Changelog 等桌面图标；主窗内以 36px/800 RoundHog 标题配浅蓝荧光块、右置免费安装白卡（#CD8407 实体钮），下接亮品红（#B62AD9）标签交互窗与 Colorful / Sleek 趣味双栏客户墙。",
          noteEn: "Flanked by retro desktop shortcut icons, pairing a 36px/800 RoundHog headline and sky-blue highlight with a floating setup card, a vivid #B62AD9 tabbed Q&A window, and humorous Colorful vs. Sleek logo cards.",
          bounds: {
            desktop: {
              topPct: 1.33,
              heightPct: 22.29
            },
            mobile: {
              topPct: 3.25,
              heightPct: 19.26
            }
          }
        },
        {
          index: "03",
          nameZh: "实时信号采集与 AI 遥测箱线图",
          nameEn: "Live Event Stream & AI Telemetry Box Plots",
          layoutZh: "深色示例应用 + 实时事件表 + 箱线图卡片",
          layoutEn: "App Mockup + Event Stream + AI Chart",
          noteZh: "通过深黑 Fetch 示例界面与白底 Live events 实时表同屏联动，下方叠放带四色分布须线的 AI analytics 延迟/Token 成本箱线图，直观证明数据采集与分析密度。",
          noteEn: "Combines a dark interactive Fetch demo app with a live event ingestion table and a crisp multi-metric AI latency/token/cost box-plot card.",
          bounds: {
            desktop: {
              topPct: 23.62,
              heightPct: 23.1
            },
            mobile: {
              topPct: 22.51,
              heightPct: 21.45
            }
          }
        },
        {
          index: "04",
          nameZh: "自动诊断队列与 Self-Driving PR 工作流",
          nameEn: "Autonomous Issue Triage & Self-Driving PR Flow",
          layoutZh: "优先级诊断卡 + 仿 GitHub PR 合并窗",
          layoutEn: "Triage List + Automated PR Window",
          noteZh: "展示按受影响用户数排序的自动问题诊断卡片（P3/fix/feat 标签），并顺承至 PostHog 自动提交代码修复的 Pull Request 审阅面板（+4 -1 绿红差异块）。",
          noteEn: "Shows prioritized automated issue diagnostics followed by an authentic GitHub-style automated PR review card (+4/-1 diff indicator) for self-driving bug fixes.",
          bounds: {
            desktop: {
              topPct: 46.72,
              heightPct: 24.06
            },
            mobile: {
              topPct: 43.96,
              heightPct: 21.45
            }
          }
        },
        {
          index: "05",
          nameZh: "全栈产品矩阵与工程师透明证言",
          nameEn: "Full Product Suite & Engineer Proof",
          layoutZh: "暖纸卡片网格 + 开发者证言",
          layoutEn: "Warm-Paper Bento + Testimonials",
          noteZh: "串联分析、回放、特性开关、A/B 实验、问卷与数仓全系产品卡片，保持一贯的直白口语化工程文案与高信息密度。",
          noteEn: "Walks through the unified analytics, replay, flags, experiments, surveys, and warehouse suite with PostHog's signature candid developer copy.",
          bounds: {
            desktop: {
              topPct: 70.78,
              heightPct: 16.36
            },
            mobile: {
              topPct: 65.41,
              heightPct: 14.59
            }
          }
        },
        {
          index: "06",
          nameZh: "PostHog 3000 复古软件盒与访问计数器收尾",
          nameEn: "PostHog 3000 Retro Box CTA & Hit Counter Footer",
          layoutZh: "3D 软件光盘盒 + 区域选择 + 复古计数器",
          layoutEn: "Retro Box CTA + Hit Counter",
          noteZh: "以 90 年代 PostHog 3000 光盘盒视觉配合 US/EU 区域切换、$0 FREE 划价行动按钮、经典机械数字访问计数器与幽默 Cookie 提示弹窗收口。",
          noteEn: "Closes with the nostalgic PostHog 3000 CD-ROM software box, US/EU region toggle, $0 FREE amber CTA, retro odometer hit counter, and self-aware cookie banner.",
          bounds: {
            desktop: {
              topPct: 87.14,
              heightPct: 12.86
            },
            mobile: {
              topPct: 80,
              heightPct: 20
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://posthog.com/pricing",
      desktopImg: "/catalog/posthog/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/posthog/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "复古桌面悬浮顶栏",
          nameEn: "Retro Desktop Menu Bar",
          layoutZh: "通栏悬浮 OS 顶栏",
          layoutEn: "Floating OS Menu Bar",
          noteZh: "高度 56px，保持全站统一的桌面系统菜单条。",
          noteEn: "56px floating desktop menu bar shared across routes.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.75
            },
            mobile: {
              topPct: 0,
              heightPct: 3.25
            }
          }
        },
        {
          index: "02",
          nameZh: "97% 免费宣言与每月免费额度条",
          nameEn: "97% Free Hero & Monthly Allowance Strip",
          layoutZh: "左大字宣言右软件光盘盒 + 6 项免费额度",
          layoutEn: "Split Retro Box Hero + Free Tier Strip",
          noteZh: "点阵米白主卡展示 97% of companies use PostHog for free.（绿色荧光高亮）与 PostHog 3000 实体盒图，下方横排 1M Flags / 100K Errors / 1500 Surveys 等每月永久免费额度。",
          noteEn: "Dot-grid warm-ivory card pairing the '97% free' headline and PostHog 3000 box art above a horizontal monthly free-allowance breakdown.",
          bounds: {
            desktop: {
              topPct: 1.75,
              heightPct: 20.87
            },
            mobile: {
              topPct: 3.25,
              heightPct: 19.71
            }
          }
        },
        {
          index: "03",
          nameZh: "按量阶梯计费矩阵与平台增值包",
          nameEn: "Usage-Based Pricing Matrix & Platform Add-Ons",
          layoutZh: "分产品单价表 + 交互估算器 + 批量折扣",
          layoutEn: "Per-Product Calculator & Discounts",
          noteZh: "透明列出各产品超出免费额度的阶梯单价、用量估算滑块以及企业合规/大客户折扣说明。",
          noteEn: "Transparently details per-product usage tiers, interactive calculators, platform add-ons, and volume discounts.",
          bounds: {
            desktop: {
              topPct: 22.62,
              heightPct: 60.5
            },
            mobile: {
              topPct: 22.96,
              heightPct: 57.04
            }
          }
        },
        {
          index: "04",
          nameZh: "计费常见问题与收尾区",
          nameEn: "Pricing FAQ & Window Footer",
          layoutZh: "双栏问答 + 桌面窗口底部",
          layoutEn: "FAQ + OS Window Base",
          noteZh: "解答预算上限（Billing limits）与按量计费常见疑问并收束桌面窗口。",
          noteEn: "Answers billing-limit and usage questions at the bottom of the OS window.",
          bounds: {
            desktop: {
              topPct: 83.12,
              heightPct: 16.88
            },
            mobile: {
              topPct: 80,
              heightPct: 20
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://posthog.com/changelog",
      desktopImg: "/catalog/posthog/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/posthog/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "复古桌面悬浮顶栏",
          nameEn: "Retro Desktop Menu Bar",
          layoutZh: "通栏悬浮 OS 顶栏",
          layoutEn: "Floating OS Menu Bar",
          noteZh: "高度 56px，复用全局悬浮 OS 菜单条。",
          noteEn: "56px global OS menu bar.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 3.06
            },
            mobile: {
              topPct: 0,
              heightPct: 3.25
            }
          }
        },
        {
          index: "02",
          nameZh: "按月归档的工程发布日志流",
          nameEn: "Monthly Engineering Changelog Stream",
          layoutZh: "月份过滤 + 紧凑图文卡片流",
          layoutEn: "Month-Grouped Release Cards",
          noteZh: "在复古 OS 窗口内以月份标题与高密度产品卡片展示 C/C++ SDK、移动端大版本与离线评估等高频更新。",
          noteEn: "Displays high-velocity releases (C/C++ SDK, Mobile SDKs, offline evals) grouped by month inside the warm-paper OS window.",
          bounds: {
            desktop: {
              topPct: 3.06,
              heightPct: 76.94
            },
            mobile: {
              topPct: 3.25,
              heightPct: 76.75
            }
          }
        },
        {
          index: "03",
          nameZh: "窗口底部导航与状态收口",
          nameEn: "OS Window Bottom Edge",
          layoutZh: "窗口底栏 + 快捷入口",
          layoutEn: "Window Footer",
          noteZh: "简洁收口桌面窗口并提供周边文档与社区跳转。",
          noteEn: "Clean OS window footer with quick navigation.",
          bounds: {
            desktop: {
              topPct: 80,
              heightPct: 20
            },
            mobile: {
              topPct: 80,
              heightPct: 20
            }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://posthog.com/docs",
      desktopImg: "/catalog/posthog/pages/docs-desktop.jpg",
      mobileImg: "/catalog/posthog/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "复古桌面悬浮顶栏",
          nameEn: "Retro Desktop Menu Bar",
          layoutZh: "通栏悬浮 OS 顶栏",
          layoutEn: "Floating OS Menu Bar",
          noteZh: "高度 56px，保持全站桌面系统框架一致。",
          noteEn: "56px consistent desktop menu bar.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 5.6
            },
            mobile: {
              topPct: 0,
              heightPct: 3.25
            }
          }
        },
        {
          index: "02",
          nameZh: "PostHog Docs 产品模块索引与快速集成",
          nameEn: "PostHog Docs Product Index & Quickstarts",
          layoutZh: "左侧目录树 + 主区产品卡片列表",
          layoutEn: "Sidebar Tree + Product Docs List",
          noteZh: "在浅米纸窗口内以紧凑条目组织 Self-driving、AI Observability、Data Stack、Session Replay、Feature Flags 与 Error Tracking 全部文档入口。",
          noteEn: "Organizes Self-driving, AI Observability, Data Stack, Session Replay, Product Analytics, Feature Flags, and Error Tracking docs inside the paper-toned window.",
          bounds: {
            desktop: {
              topPct: 5.6,
              heightPct: 74.4
            },
            mobile: {
              topPct: 3.25,
              heightPct: 76.75
            }
          }
        },
        {
          index: "03",
          nameZh: "文档窗口底部收口",
          nameEn: "Docs Window Footer",
          layoutZh: "社区问答 + 窗口收尾",
          layoutEn: "Community Links + Footer",
          noteZh: "衔接社区问答与 GitHub 开源贡献入口。",
          noteEn: "Connects to community Q&A and open-source GitHub links.",
          bounds: {
            desktop: {
              topPct: 80,
              heightPct: 20
            },
            mobile: {
              topPct: 80,
              heightPct: 20
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "posthog-sec-01",
      index: "01",
      nameZh: "复古桌面悬浮菜单栏与琥珀主钮",
      nameEn: "Retro OS Menu Bar & Amber CTA",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/posthog/sections/01-header.jpg",
      noteZh: "高度 56px 的圆角悬浮顶栏横跨青草壁纸上方，左置极简刺猬标与 6 项菜单，右侧以高饱和琥珀金（#CD8407）实体底边按钮与搜索/帮助/账号图标收口。",
      noteEn: "56px floating rounded OS bar over meadow wallpaper, combining the hedgehog icon, 6 menu items, a tactile #CD8407 amber CTA, and utility icons."
    },
    {
      id: "posthog-sec-02",
      index: "02",
      nameZh: "OS 桌面图标、荧光高亮首屏与品红交互标签",
      nameEn: "OS Icons, Highlighted Hero & Magenta Tabs",
      selector: "<section>",
      bbox: "1440 × 840px (y: 72px)",
      img: "/catalog/posthog/sections/02-hero.jpg",
      noteZh: "左右桌面快捷图标环绕 #D3DAC6 鼠尾草窗口；36px/800 RoundHog 主标题以蓝色荧光块突出 context layer，配合白底浮动安装卡与亮品红（#B62AD9）Ask PostHog anything 交互面板。",
      noteEn: "Desktop icons frame the #D3DAC6 sage window; 36px/800 RoundHog headline with blue highlight pairs with a floating setup card and #B62AD9 tabbed AI query panel."
    },
    {
      id: "posthog-sec-03",
      index: "03",
      nameZh: "实时事件流与 AI 遥测箱线图模块",
      nameEn: "Live Event Stream & AI Analytics Box Plots",
      selector: "<section>",
      bbox: "1440 × 860px (y: 1657px)",
      img: "/catalog/posthog/sections/03-section.jpg",
      noteZh: "暗黑 Fetch 示例应用与暖白 Live events 表格错落叠加，左下嵌高精四色 AI analytics 延迟与 Token 成本箱线图，打破常规 SaaS 静态配图套路。",
      noteEn: "Overlapping dark Fetch demo app, warm-white live events stream, and precision multi-color AI latency/token box-plot chart."
    },
    {
      id: "posthog-sec-04",
      index: "04",
      nameZh: "问题自动诊断列表与 Self-Driving PR 审阅窗",
      nameEn: "Automated Triage & Self-Driving PR Card",
      selector: "<section>",
      bbox: "1440 × 860px (y: 3712px)",
      img: "/catalog/posthog/sections/04-section.jpg",
      noteZh: "白纸圆角工单卡用等宽代码标签（fix(docs) / feat(billing)）标注优先级与受影响人数，并直连仿 GitHub Open 状态的自动 PR 面板。",
      noteEn: "Warm-paper issue cards tagged with Source Code Pro badges leading directly into an authentic GitHub-style automated PR review card."
    },
    {
      id: "posthog-sec-05",
      index: "05",
      nameZh: "PostHog 3000 复古软件盒与免费额度宣言",
      nameEn: "PostHog 3000 Retro Box & Free Tier Hero",
      selector: "<section>",
      bbox: "1440 × 860px (/pricing y: 72px)",
      img: "/catalog/posthog/sections/05-pricing-tiers.jpg",
      noteZh: "点阵米白主卡把 97% 免费宣言与 90 年代光盘软件包装盒同框呈现，下方水平罗列 1M Flags、100K Errors、1500 Surveys 等永久免费额度。",
      noteEn: "Dot-grid ivory card pairing the '97% free' claim with 1990s PostHog 3000 CD-ROM box art and a horizontal monthly free-allowance bar."
    },
    {
      id: "posthog-sec-06",
      index: "06",
      nameZh: "复古光盘转化盒、访问计数器与合规提示",
      nameEn: "Retro CD Box CTA, Hit Counter & Cookie Banner",
      selector: "<footer>",
      bbox: "1440 × 640px (y: 5988px)",
      img: "/catalog/posthog/sections/06-footer.jpg",
      noteZh: "窗口底部以 PostHog 3000 盒装购买彩蛋、$0 FREE 划价琥珀大按钮、16361023 机械计数器与幽默欧盟合规提示卡完成品牌性格闭环。",
      noteEn: "Playful footer featuring the PostHog 3000 box checkout gag, $0 FREE amber CTA, mechanical hit counter, and witty cookie banner."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖羊皮纸内容卡底",
      roleEn: "Warm Parchment Card Surface",
      cssVar: "--brand-surface",
      hex: "#FDFDF8",
      share: "22.3%"
    },
    {
      roleZh: "灰绿次级结构底板",
      roleEn: "Muted Sage Panel Surface",
      cssVar: "--brand-elevated",
      hex: "#E5E7E0",
      share: "19.8%"
    },
    {
      roleZh: "复古米白画布底色",
      roleEn: "Warm Off-White Canvas",
      cssVar: "--brand-canvas",
      hex: "#EEEFE9",
      share: "17.9%"
    },
    {
      roleZh: "鼠尾草桌面主窗底",
      roleEn: "Sage OS Window Frame",
      cssVar: "--brand-window",
      hex: "#D3DAC6",
      share: "12.6%"
    },
    {
      roleZh: "纯白交互演示内底",
      roleEn: "Pure White Interactive Panel",
      cssVar: "--brand-panel",
      hex: "#FFFFFF",
      share: "7.5%"
    },
    {
      roleZh: "亮品红交互标签强调",
      roleEn: "Vivid Magenta Tab Accent",
      cssVar: "--brand-magenta",
      hex: "#B62AD9",
      share: "6.5%"
    },
    {
      roleZh: "琥珀金核心行动按钮",
      roleEn: "Tactile Amber Primary CTA",
      cssVar: "--brand-accent",
      hex: "#CD8407",
      share: "3.5%"
    },
    {
      roleZh: "深石墨墨色与暗窗底",
      roleEn: "Deep Charcoal Ink & Mockup",
      cssVar: "--brand-ink",
      hex: "#111827",
      share: "5.2%"
    },
    {
      roleZh: "橄榄灰结构细线边框",
      roleEn: "Olive-Gray Structural Border",
      cssVar: "--brand-border",
      hex: "#BFC1B7",
      share: "4.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "RoundHog",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "800",
      lineHeight: "40px (1.11)",
      tracking: "-0.9px (-0.025em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 800; line-height: 1.11; letter-spacing: -0.025em; color: #111827;"
    },
    {
      level: "H2 Section",
      detectedFamily: "RoundHog",
      freeAlternative: "Plus Jakarta Sans",
      size: "30px",
      weight: "700",
      lineHeight: "40px (1.33)",
      tracking: "-0.75px (-0.025em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 30px; font-weight: 700; line-height: 1.33; letter-spacing: -0.025em; color: #111827;"
    },
    {
      level: "Body Copy",
      detectedFamily: "RoundHog",
      freeAlternative: "Plus Jakarta Sans",
      size: "15px",
      weight: "500",
      lineHeight: "22.5px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 15px; font-weight: 500; line-height: 1.5; color: #374151;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Source Code Pro",
      freeAlternative: "Source Code Pro",
      size: "13px",
      weight: "500",
      lineHeight: "18.85px (1.45)",
      tracking: "normal",
      cssSnippet: "font-family: \"Source Code Pro\", Menlo, Consolas, monospace; font-size: 13px; font-weight: 500; line-height: 1.45; color: #111111;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "琥珀金实体按压主按钮（Get started）",
      targetEn: "Tactile Amber Primary CTA",
      radius: "8px",
      border: "1px solid #B17816",
      shadow: "0 3px 0 #B17816 (tactile bottom lip)",
      extra: "height: 47px (hero) / 32px (nav) · bg: #CD8407 · ink: #111111",
      cssSnippet: "height: 47px; padding: 0 20px; border-radius: 8px; background: #CD8407; color: #111111; border: 1px solid #B17816; border-bottom-width: 3px; font-weight: 700;"
    },
    {
      targetZh: "鼠尾草 OS 主窗口与纸质内卡",
      targetEn: "Sage OS Window & Parchment Cards",
      radius: "12px",
      border: "1px solid #BFC1B7",
      shadow: "0 12px 32px rgba(17, 24, 39, 0.12)",
      extra: "window: #D3DAC6 · card: #FDFDF8 · content max-width: 979px",
      cssSnippet: "border-radius: 12px; background: #FDFDF8; border: 1px solid #BFC1B7; box-shadow: 0 12px 32px rgba(17, 24, 39, 0.12);"
    },
    {
      targetZh: "复古桌面悬浮顶部菜单栏",
      targetEn: "Floating Retro OS Menu Bar",
      radius: "8px",
      border: "1px solid rgba(191, 193, 183, 0.85)",
      shadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
      extra: "height: 56px · bg: rgba(211, 218, 198, 0.92)",
      cssSnippet: "height: 56px; border-radius: 8px; background: rgba(211, 218, 198, 0.92); border: 1px solid #BFC1B7;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀金主按钮（Get started – free）",
      targetEn: "Amber Primary Button",
      restBg: "#CD8407",
      restBorder: "#B17816",
      restColor: "#111111",
      hoverBg: "#EB9D2A",
      hoverBorder: "#9A650F",
      hoverColor: "#111111",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".posthog-btn-primary { background: #CD8407; color: #111111; border: 1px solid #B17816; border-bottom-width: 3px; border-radius: 8px; transition: background-color 150ms ease, transform 150ms ease; }\n.posthog-btn-primary:hover { background: #EB9D2A; transform: translateY(-1px); }"
    },
    {
      targetZh: "白底双轨辅助按钮（Install with AI）",
      targetEn: "Parchment Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#B17816",
      restColor: "#111111",
      hoverBg: "#FDFDF8",
      hoverBorder: "#CD8407",
      hoverColor: "#111111",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".posthog-btn-secondary { background: #FFFFFF; color: #111111; border: 1px solid #B17816; border-bottom-width: 3px; border-radius: 8px; transition: background-color 150ms ease, border-color 150ms ease; }\n.posthog-btn-secondary:hover { background: #FDFDF8; border-color: #CD8407; }"
    },
    {
      targetZh: "交互演示品红标签页（Ask PostHog anything）",
      targetEn: "Magenta Demo Tab",
      restBg: "#E5E7E0",
      restBorder: "#BFC1B7",
      restColor: "#374151",
      hoverBg: "#B62AD9",
      hoverBorder: "#B62AD9",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".posthog-tab { background: #E5E7E0; color: #374151; border-radius: 8px 8px 0 0; transition: background-color 150ms ease, color 150ms ease; }\n.posthog-tab[data-active='true'], .posthog-tab:hover { background: #B62AD9; color: #FFFFFF; }"
    }
  ]
};
