import type { CatalogScrapedData } from "@/core/design-md";

export const zulipScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://zulip.com/",
      desktopImg: "/catalog/zulip/pages/home-desktop.webp",
      mobileImg: "/catalog/zulip/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "晴蓝顶部导航栏",
          nameEn: "Global Top Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面高 68px（移动 64px），左侧 Z 渐变标志，居中功能定价菜单，右侧登录与注册按钮。",
          noteEn: "68px desktop / 64px mobile bar uniting the Z ribbon logo, menus, Login, and Sign up actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.48 },
            mobile: { topPct: 0, heightPct: 0.81 }
          }
        },
        {
          index: "02",
          nameZh: "首屏与聊天视窗",
          nameEn: "Hero & Chat Preview",
          layoutZh: "居中大标题",
          layoutEn: "Hero + App UI",
          noteZh: "58px 清爽白字宣言下方展示带话题分组的桌面端真实沟通界面截图。",
          noteEn: "Centered 58px Source Sans headline stacked above a bright topic-threaded chat interface.",
          bounds: {
            desktop: { topPct: 1.48, heightPct: 24.52 },
            mobile: { topPct: 0.81, heightPct: 18.19 }
          }
        },
        {
          index: "03",
          nameZh: "异步沟通演示带",
          nameEn: "Async Conversations",
          layoutZh: "双栏图文带",
          layoutEn: "Async Band",
          noteZh: "生动展示跨时区话题流阅读体验与移动端消息摘要截图。",
          noteEn: "Split narrative spotlighting calm asynchronous catch-up alongside mobile UI screens.",
          bounds: {
            desktop: { topPct: 26.0, heightPct: 18.0 },
            mobile: { topPct: 19.0, heightPct: 20.0 }
          }
        },
        {
          index: "04",
          nameZh: "远程团队赋能区",
          nameEn: "Remote & Flexible Work",
          layoutZh: "深紫卡片组",
          layoutEn: "Feature Cards",
          noteZh: "半透明边框卡片归纳集成生态、权限管控与高效键盘工作流。",
          noteEn: "Translucent indigo cards highlighting integrations, granular permissions, and shortcuts.",
          bounds: {
            desktop: { topPct: 44.0, heightPct: 19.0 },
            mobile: { topPct: 39.0, heightPct: 19.0 }
          }
        },
        {
          index: "05",
          nameZh: "数据主权与自托管",
          nameEn: "Own Your Data Band",
          layoutZh: "插画承诺带",
          layoutEn: "Data Freedom",
          noteZh: "强调 100% 开源无供应商锁定，提供自由自托管与云端迁移保证。",
          noteEn: "Open-source stewardship section emphasizing self-hosting freedom and data ownership.",
          bounds: {
            desktop: { topPct: 63.0, heightPct: 21.0 },
            mobile: { topPct: 58.0, heightPct: 19.0 }
          }
        },
        {
          index: "06",
          nameZh: "暮紫多列页脚",
          nameEn: "Twilight Footer",
          layoutZh: "深色多列尾",
          layoutEn: "Dark Footer",
          noteZh: "沉稳暮紫底色整齐列出产品、解决方案、资源与开源贡献链接。",
          noteEn: "Deep twilight footer organizing Product, Solutions, Resources, and Contributing columns.",
          bounds: {
            desktop: { topPct: 84.0, heightPct: 16.0 },
            mobile: { topPct: 77.0, heightPct: 23.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/plans/",
      url: "https://zulip.com/plans/",
      desktopImg: "/catalog/zulip/pages/pricing-desktop.webp",
      mobileImg: "/catalog/zulip/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面高 68px（移动 64px），与首页保持一致。",
          noteEn: "Shared 68px desktop / 64px mobile navigation bar across pricing views.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.96 },
            mobile: { topPct: 0, heightPct: 0.77 }
          }
        },
        {
          index: "02",
          nameZh: "云端与自托管套餐",
          nameEn: "Cloud & Self-Host",
          layoutZh: "三列定价卡",
          layoutEn: "Tier Cards",
          noteZh: "清晰对比 Free、Basic、Business 及教育/非营利赞助折扣政策。",
          noteEn: "Clear tier breakdown comparing Free, Basic, Business, and sponsored open-source plans.",
          bounds: {
            desktop: { topPct: 0.96, heightPct: 21.04 },
            mobile: { topPct: 0.77, heightPct: 21.23 }
          }
        },
        {
          index: "03",
          nameZh: "完整权益对比矩阵",
          nameEn: "Plan Feature Matrix",
          layoutZh: "全量对比表",
          layoutEn: "Feature Table",
          noteZh: "明亮卡片内以清晰勾选项列出消息历史、SSO 与审计日志全量参数。",
          noteEn: "Crisp white comparison matrix detailing history limits, SSO, and enterprise compliance.",
          bounds: {
            desktop: { topPct: 22.0, heightPct: 58.0 },
            mobile: { topPct: 22.0, heightPct: 55.43 }
          }
        },
        {
          index: "04",
          nameZh: "问答与全局页脚",
          nameEn: "FAQ & Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "精简计费问答无缝收束至暮紫多列导航页脚。",
          noteEn: "Concise billing questions transitioning smoothly into the twilight directory footer.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 77.43, heightPct: 22.57 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login/",
      url: "https://zulip.com/login/",
      desktopImg: "/catalog/zulip/pages/login-desktop.webp",
      mobileImg: "/catalog/zulip/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面 68px、移动 64px，清晰指引回到产品主页。",
          noteEn: "Shared navigation bar maintaining quick orientation during login lookup.",
          bounds: {
            desktop: { topPct: 0, heightPct: 5.67 },
            mobile: { topPct: 0, heightPct: 2.58 }
          }
        },
        {
          index: "02",
          nameZh: "工作区登录卡片",
          nameEn: "Workspace Login Card",
          layoutZh: "居中表单卡",
          layoutEn: "Centered Form",
          noteZh: "单一居中白卡输入组织邮箱即可定位专属 Zulip 工作区。",
          noteEn: "Focused white card guiding users to locate and authenticate into their organization.",
          bounds: {
            desktop: { topPct: 5.67, heightPct: 48.33 },
            mobile: { topPct: 2.58, heightPct: 26.42 }
          }
        },
        {
          index: "03",
          nameZh: "暮紫底部页脚",
          nameEn: "Twilight Footer",
          layoutZh: "深色多列尾",
          layoutEn: "Dark Footer",
          noteZh: "完整保留全站资源、社区与隐私导航。",
          noteEn: "Complete twilight directory footer keeping legal and help links handy.",
          bounds: {
            desktop: { topPct: 54.0, heightPct: 46.0 },
            mobile: { topPct: 29.0, heightPct: 71.0 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/features/",
      url: "https://zulip.com/features/",
      desktopImg: "/catalog/zulip/pages/features-desktop.webp",
      mobileImg: "/catalog/zulip/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面 68px、移动 64px，高亮当前特性清单入口。",
          noteEn: "Consistent top header anchoring the full team-chat capability index.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.16 },
            mobile: { topPct: 0, heightPct: 0.94 }
          }
        },
        {
          index: "02",
          nameZh: "特性标题导览",
          nameEn: "Features Intro",
          layoutZh: "居中主标题",
          layoutEn: "Centered Hero",
          noteZh: "简洁点明异步话题沟通相比传统群聊的效率优势。",
          noteEn: "Clear opening statement framing structured topic chat advantages.",
          bounds: {
            desktop: { topPct: 1.16, heightPct: 10.84 },
            mobile: { topPct: 0.94, heightPct: 9.06 }
          }
        },
        {
          index: "03",
          nameZh: "全量能力对比长表",
          nameEn: "Capability Matrix",
          layoutZh: "分类长表格",
          layoutEn: "Long Matrix",
          noteZh: "高亮白卡清单式展示数百项消息编辑、代码渲染、检索与管理能力。",
          noteEn: "Structured white matrix enumerating messaging, formatting, search, and admin features.",
          bounds: {
            desktop: { topPct: 12.0, heightPct: 76.0 },
            mobile: { topPct: 10.0, heightPct: 68.0 }
          }
        },
        {
          index: "04",
          nameZh: "暮紫多列页脚",
          nameEn: "Twilight Footer",
          layoutZh: "深色多列尾",
          layoutEn: "Dark Footer",
          noteZh: "稳定统一的深暮紫多列站点目录收尾。",
          noteEn: "Uniform twilight footer wrapping the entire capability matrix cleanly.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 78.0, heightPct: 22.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "zulip-sec-01",
      index: "01",
      nameZh: "晴蓝首屏与界面图",
      nameEn: "Cerulean Hero & UI",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/zulip/sections/01-footer.webp",
      noteZh: "通透钢蓝渐变承托醒目白字宣言与清爽桌面聊天窗口。",
      noteEn: "Calm cerulean gradient framing bold white copy and a crisp topic-threaded chat UI."
    },
    {
      id: "zulip-sec-02",
      index: "02",
      nameZh: "异步话题沟通演示",
      nameEn: "Async Conversations",
      selector: "<section>",
      bbox: "1440 × 840px (y: 840px)",
      img: "/catalog/zulip/sections/02-async.webp",
      noteZh: "生动展示跨时区团队如何有序跟进多条并行讨论。",
      noteEn: "Focused showcase illustrating calm asynchronous catch-up across parallel threads."
    },
    {
      id: "zulip-sec-03",
      index: "03",
      nameZh: "远程协作赋能模块",
      nameEn: "Remote Work Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1680px)",
      img: "/catalog/zulip/sections/03-empower.webp",
      noteZh: "暮紫半透明细线卡片呈现集成生态与灵活管理能力。",
      noteEn: "Translucent indigo cards outlining integrations, moderation, and keyboard speed."
    },
    {
      id: "zulip-sec-04",
      index: "04",
      nameZh: "数据主权与自托管",
      nameEn: "Data Ownership Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2520px)",
      img: "/catalog/zulip/sections/04-data.webp",
      noteZh: "突出开源透明与零锁定自由部署的核心价值。",
      noteEn: "Clear promise spotlighting full open-source transparency and self-hosting control."
    },
    {
      id: "zulip-sec-05",
      index: "05",
      nameZh: "暮紫多列导航页脚",
      nameEn: "Twilight Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 3741px)",
      img: "/catalog/zulip/sections/05-footer.webp",
      noteZh: "工整四列目录收束整个开源协作产品网站。",
      noteEn: "Structured twilight footer cleanly uniting docs, solutions, and community resources."
    }
  ],
  measuredColors: [
    {
      roleZh: "钢蓝主背景",
      roleEn: "Cerulean Backdrop",
      cssVar: "--bg-cerulean",
      hex: "#4D81B3",
      share: "79.0%"
    },
    {
      roleZh: "暮紫过渡底",
      roleEn: "Twilight Indigo",
      cssVar: "--bg-twilight",
      hex: "#323358",
      share: "19.4%"
    },
    {
      roleZh: "品牌亮蓝按钮",
      roleEn: "Primary Blue CTA",
      cssVar: "--accent-blue",
      hex: "#2467CC",
      share: "1.5%"
    },
    {
      roleZh: "浅紫高光点缀",
      roleEn: "Soft Periwinkle",
      cssVar: "--accent-lavender",
      hex: "#A3A5F8",
      share: "0.5%"
    },
    {
      roleZh: "纯白高对比字",
      roleEn: "Primary White Ink",
      cssVar: "--text-white",
      hex: "#FFFFFF",
      share: "text"
    },
    {
      roleZh: "半透明白边框",
      roleEn: "Glass Hairline",
      cssVar: "--border-glass",
      hex: "#7E9EC4",
      share: "border"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Source Sans 3 VF",
      freeAlternative: "Inter",
      size: "58px",
      weight: "500",
      lineHeight: "64px",
      tracking: "-0.01em",
      cssSnippet: "font: 500 58px/64px 'Inter', sans-serif; letter-spacing: -0.01em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Source Sans 3 VF",
      freeAlternative: "Inter",
      size: "50px",
      weight: "550",
      lineHeight: "58px",
      tracking: "-0.01em",
      cssSnippet: "font: 600 50px/58px 'Inter', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Open Sans Variable",
      freeAlternative: "Inter",
      size: "21px",
      weight: "400",
      lineHeight: "29.4px",
      tracking: "0em",
      cssSnippet: "font: 400 21px/1.4 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Source Sans 3 VF",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "600",
      lineHeight: "20px",
      tracking: "0.04em",
      cssSnippet: "font: 600 14px/20px 'JetBrains Mono', monospace; letter-spacing: 0.04em;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "亮白界面截图框",
      targetEn: "UI Screenshot Frame",
      radius: "12px",
      border: "1px solid rgba(255,255,255,0.26)",
      shadow: "0 16px 40px rgba(30, 34, 59, 0.25)",
      extra: "clean desktop preview",
      cssSnippet: "border-radius: 12px; border: 1px solid rgba(255,255,255,0.26);"
    },
    {
      targetZh: "透明渐变特性卡",
      targetEn: "Translucent Card",
      radius: "10px",
      border: "1px solid rgba(255,255,255,0.2)",
      shadow: "none",
      extra: "soft twilight fill",
      cssSnippet: "border-radius: 10px; border: 1px solid rgba(255,255,255,0.2); background: rgba(50,51,88,0.4);"
    },
    {
      targetZh: "亮蓝主行动按钮",
      targetEn: "Primary Action Button",
      radius: "6px",
      border: "0px none",
      shadow: "none",
      extra: "height: 44px; padding: 0 20px",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 6px; background: #2467CC;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主操作蓝按钮",
      targetEn: "Primary CTA Button",
      restBg: "#2467CC",
      restBorder: "0px none",
      restColor: "#FFFFFF",
      hoverBg: "#1D56B3",
      hoverBorder: "0px none",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.15s ease",
      cssSnippet: ".btn-cta:hover { background: #1D56B3; }"
    },
    {
      targetZh: "页脚分类链接",
      targetEn: "Footer Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#C5C8E6",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "color 0.15s ease",
      cssSnippet: "footer a:hover { color: #FFFFFF; text-decoration: underline; }"
    }
  ]
};
