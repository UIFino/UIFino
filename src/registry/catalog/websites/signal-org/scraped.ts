import type { CatalogScrapedData } from "@/core/design-md";

export const signalOrgScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://signal.org/",
      desktopImg: "/catalog/signal-org/pages/home-desktop.webp",
      mobileImg: "/catalog/signal-org/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白顶栏与公告条",
          nameEn: "White Nav & Notice Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "纯白固定顶栏配下方轻量非营利公益公告横条，左置 Signal 蓝色气泡标与字标，右列直达下载、文档与捐赠入口。",
          noteEn: "Crisp white top navigation bar paired with a lightweight nonprofit notice banner, featuring the cobalt Signal mark and direct utility links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3 },
            mobile: { topPct: 0, heightPct: 2.2 }
          }
        },
        {
          index: "02",
          nameZh: "天蓝首屏与双机展示",
          nameEn: "Sky-Blue Hero & Phones",
          layoutZh: "双栏接斜机",
          layoutEn: "Split + Phones",
          noteZh: "粉雾天蓝（#9DBBF8）大面积色块承托 60px 800 字重黑色主标与纯白按钮，右侧斜置两台高对比深浅双端手机界面。",
          noteEn: "Powder sky-blue (#9DBBF8) stage holding an 800-weight 60px headline and white button beside angled dual-device chat mockups.",
          bounds: {
            desktop: { topPct: 3, heightPct: 17.3 },
            mobile: { topPct: 2.2, heightPct: 13.88 }
          }
        },
        {
          index: "03",
          nameZh: "核心优势导语章",
          nameEn: "Why Signal Intro",
          layoutZh: "居中导语区",
          layoutEn: "Centered Heading",
          noteZh: "纯白过渡区居中排布 40px 重磅副标与精炼导语，承上启下引出端到端加密核心特性。",
          noteEn: "Centered 40px heavy heading and concise subtitle on white introducing Signal's core privacy guarantees.",
          bounds: {
            desktop: { topPct: 20.3, heightPct: 3.97 },
            mobile: { topPct: 16.08, heightPct: 2.41 }
          }
        },
        {
          index: "04",
          nameZh: "无虑分享双栏特性区",
          nameEn: "Encrypted Sharing Split",
          layoutZh: "左文右插图",
          layoutEn: "Text + Visual",
          noteZh: "左侧阐述端到端加密与零服务器留存机制，右侧以柔和青绿背景圆角卡呈现加密通讯示意图。",
          noteEn: "Left-aligned encryption copy paired with a rounded teal-tinted illustration card emphasizing private media sharing.",
          bounds: {
            desktop: { topPct: 24.27, heightPct: 16.48 },
            mobile: { topPct: 18.49, heightPct: 11.37 }
          }
        },
        {
          index: "05",
          nameZh: "四大通信能力卡片格",
          nameEn: "4-Card Feature Grid",
          layoutZh: "二乘二圆卡",
          layoutEn: "2x2 Feature Grid",
          noteZh: "浅灰画布（#F6F6F6）整齐排布自由沟通、高清通话、隐私贴纸与群组协作四张纯白圆角图文卡片。",
          noteEn: "Cool light-gray canvas (#F6F6F6) framing a balanced 2×2 grid of white rounded cards for messaging, calls, stickers, and groups.",
          bounds: {
            desktop: { topPct: 40.75, heightPct: 25.67 },
            mobile: { topPct: 29.86, heightPct: 35.16 }
          }
        },
        {
          index: "06",
          nameZh: "零广告零追踪宣言区",
          nameEn: "No Ads No Trackers",
          layoutZh: "左文右徽章",
          layoutEn: "Copy + Graphic",
          noteZh: "纯白底色强化非营利商业独立性，配直观几何禁标插图凸显零广告、零追踪器与开源透明承诺。",
          noteEn: "Clean white band spotlighting nonprofit independence, paired with a bold geometric no-tracking illustration.",
          bounds: {
            desktop: { topPct: 66.42, heightPct: 13.69 },
            mobile: { topPct: 65.02, heightPct: 9.42 }
          }
        },
        {
          index: "07",
          nameZh: "全民免费与捐赠号召",
          nameEn: "Free & Donate Band",
          layoutZh: "左图右文字",
          layoutEn: "Visual + Donate",
          noteZh: "左侧蓝调地球社区插图，右侧阐述 501(c)(3) 公益资助模式并放置描边蓝色 Donate 行动按钮。",
          noteEn: "Soft blue global illustration opposite copy explaining the 501(c)(3) donation model with a cobalt outline Donate button.",
          bounds: {
            desktop: { topPct: 80.11, heightPct: 13.68 },
            mobile: { topPct: 74.44, heightPct: 10.44 }
          }
        },
        {
          index: "08",
          nameZh: "深炭灰四列简洁页脚",
          nameEn: "Charcoal 4-Col Footer",
          layoutZh: "四列暗页脚",
          layoutEn: "4-Col Dark Foot",
          noteZh: "沉稳深炭灰紫（#3C3744）底板整齐收束版权声明、组织信息、下载渠道、社媒与帮助链接。",
          noteEn: "Muted charcoal-plum (#3C3744) footer neatly organizing nonprofit legal credits, downloads, social links, and support.",
          bounds: {
            desktop: { topPct: 93.79, heightPct: 6.21 },
            mobile: { topPct: 84.88, heightPct: 15.12 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://signal.org/docs/",
      desktopImg: "/catalog/signal-org/pages/docs-desktop.webp",
      mobileImg: "/catalog/signal-org/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "技术信息主视觉区",
          nameEn: "Docs Intro Band",
          layoutZh: "双栏图文列",
          layoutEn: "2-Col Intro",
          noteZh: "纯白页头左侧以 60px 重磅标题引出密码学协议总览，右侧搭配钴蓝火箭线条插画奠定科研严谨调性。",
          noteEn: "Clean white opening pairing a bold technical heading with a crisp blue line-art rocket illustration.",
          bounds: {
            desktop: { topPct: 0, heightPct: 30.51 },
            mobile: { topPct: 0, heightPct: 14.55 }
          }
        },
        {
          index: "02",
          nameZh: "密码学规范列表",
          nameEn: "Protocol Specifications",
          layoutZh: "单列规范流",
          layoutEn: "Spec Index",
          noteZh: "清晰细线分隔的规范索引逐条说明 XEdDSA、X3DH、PQXDH、Double Ratchet 与 Sesame 等核心安全协议。",
          noteEn: "Hairline-separated specification index detailing XEdDSA, X3DH, PQXDH, Double Ratchet, and Sesame cryptographic protocols.",
          bounds: {
            desktop: { topPct: 30.51, heightPct: 43.54 },
            mobile: { topPct: 14.55, heightPct: 53.77 }
          }
        },
        {
          index: "03",
          nameZh: "开源软件库索引",
          nameEn: "Software Libraries",
          layoutZh: "紧凑链接区",
          layoutEn: "Library Links",
          noteZh: "底部直链 GitHub 上的 libsignal 开源核心代码仓，保持克制的开发者文档风格。",
          noteEn: "Compact section pointing directly to the open-source libsignal repository on GitHub.",
          bounds: {
            desktop: { topPct: 74.05, heightPct: 10.51 },
            mobile: { topPct: 68.32, heightPct: 5.25 }
          }
        },
        {
          index: "04",
          nameZh: "深炭灰四列简洁页脚",
          nameEn: "Charcoal 4-Col Footer",
          layoutZh: "四列暗页脚",
          layoutEn: "4-Col Dark Foot",
          noteZh: "与首页完全统一的 #3C3744 深炭灰紫多列全局页脚。",
          noteEn: "Global #3C3744 charcoal-plum directory footer matching the homepage.",
          bounds: {
            desktop: { topPct: 84.56, heightPct: 15.44 },
            mobile: { topPct: 73.57, heightPct: 26.43 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "signal-org-sec-01",
      index: "01",
      selector: "<section>",
      bbox: "1440 × 197px (y: 0px)",
      img: "/catalog/signal-org/sections/01-section.webp",
      nameZh: "纯白顶栏与公益公告条",
      nameEn: "White Nav & Notice Strip",
      noteZh: "宽敞纯净白底顶栏配下方简洁蓝色公益提示横条，导航结构清晰无干扰。",
      noteEn: "Airy white navigation bar stacked above a clean nonprofit notice strip with zero clutter."
    },
    {
      id: "signal-org-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 744px (y: 197px)",
      img: "/catalog/signal-org/sections/02-section.webp",
      nameZh: "粉天蓝首屏与双端斜置手机",
      nameEn: "Sky-Blue Hero & Devices",
      noteZh: "标志性 #9DBBF8 天蓝背景衬托 60px 超粗黑字“Speak Freely”与双角度真实消息界面。",
      noteEn: "Signature #9DBBF8 sky-blue backdrop holding the 60px heavy “Speak Freely” title and angled dual phone mockups."
    },
    {
      id: "signal-org-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 184px (y: 941px)",
      img: "/catalog/signal-org/sections/03-section.webp",
      nameZh: "Why Signal 居中导语条",
      nameEn: "Why Signal Intro Strip",
      noteZh: "高留白纯白居中排布 40px 粗体标题与短句说明，清晰切换至核心能力章。",
      noteEn: "High-whitespace centered 40px bold heading introducing the core security benefits."
    },
    {
      id: "signal-org-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 764px (y: 1125px)",
      img: "/catalog/signal-org/sections/04-section.webp",
      nameZh: "端到端加密双栏图文卡",
      nameEn: "End-to-End Encryption Split",
      noteZh: "左列简短说明隐私加密原理，右列以柔和雾青色（#A5CAD5）圆角容器呈现示意图。",
      noteEn: "Concise encryption explainer paired with a soft mist-teal (#A5CAD5) rounded visual card."
    },
    {
      id: "signal-org-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1889px)",
      img: "/catalog/signal-org/sections/05-section.webp",
      nameZh: "浅灰底四格纯白功能卡",
      nameEn: "Light-Gray 4-Card Grid",
      noteZh: "在 #F6F6F6 浅灰背景上均匀陈列高圆角纯白卡片，插画色调明快克制且高度可读。",
      noteEn: "Clean rounded white feature cards laid across #F6F6F6 gray with friendly, balanced editorial illustrations."
    },
    {
      id: "signal-org-sec-06",
      index: "06",
      selector: "<section>",
      bbox: "1440 × 635px (y: 3079px)",
      img: "/catalog/signal-org/sections/06-section.webp",
      nameZh: "零广告零追踪宣言模块",
      nameEn: "No Ads No Trackers Band",
      noteZh: "白底强对比排布公益承诺文案与简洁蓝灰插图，清晰传递可信的开源立场。",
      noteEn: "High-contrast white editorial band uniting Signal's no-tracker pledge with a clean geometric graphic."
    }
  ],
  measuredColors: [
    { roleZh: "浅雾灰卡片底层", roleEn: "Light Mist Gray Surface", cssVar: "--brand-surface", hex: "#F6F6F6", share: "33.3%" },
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "27.7%" },
    { roleZh: "粉天蓝首屏色块", roleEn: "Powder Sky Blue Hero", cssVar: "--brand-sky", hex: "#9DBBF8", share: "19.0%" },
    { roleZh: "雾青色插图底板", roleEn: "Soft Mist Teal", cssVar: "--brand-teal", hex: "#A5CAD5", share: "8.8%" },
    { roleZh: "深炭灰紫页脚底", roleEn: "Charcoal Plum Footer", cssVar: "--brand-footer", hex: "#3C3744", share: "8.1%" },
    { roleZh: "钴蓝品牌强调色", roleEn: "Signal Cobalt Blue", cssVar: "--brand-accent", hex: "#2C6BED", share: "3.1%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "InterVariable",
      freeAlternative: "Inter",
      size: "60px",
      weight: "800",
      lineHeight: "64px (1.07)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 60px; font-weight: 800; line-height: 1.07; color: #1B1B1B;'
    },
    {
      level: "H2 Section",
      detectedFamily: "InterVariable",
      freeAlternative: "Inter",
      size: "40px",
      weight: "800",
      lineHeight: "44px (1.10)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 40px; font-weight: 800; line-height: 1.1; color: #1B1B1B;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "InterVariable",
      freeAlternative: "Inter",
      size: "28px",
      weight: "800",
      lineHeight: "32px (1.14)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 28px; font-weight: 800; line-height: 1.14; color: #1B1B1B;'
    },
    {
      level: "Body Copy",
      detectedFamily: "InterVariable",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.56; color: #2E333D;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "粉天蓝首屏白底圆角按钮",
      targetEn: "White Rounded Hero CTA",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
      extra: "bg: #FFFFFF · fg: #2C6BED · fw: 600",
      cssSnippet: "padding: 12px 24px; border-radius: 8px; background: #FFFFFF; color: #2C6BED; font-weight: 600;"
    },
    {
      targetZh: "钴蓝描边捐赠次按钮",
      targetEn: "Cobalt Outline Donate CTA",
      radius: "8px",
      border: "2px solid #2C6BED",
      shadow: "none",
      extra: "bg: transparent · fg: #2C6BED",
      cssSnippet: "padding: 10px 22px; border-radius: 8px; border: 2px solid #2C6BED; background: transparent; color: #2C6BED; font-weight: 600;"
    },
    {
      targetZh: "浅灰画布纯白特性圆角卡",
      targetEn: "Rounded White Feature Card",
      radius: "16px",
      border: "none",
      shadow: "0 8px 24px rgba(0, 0, 0, 0.06)",
      extra: "bg: #FFFFFF on #F6F6F6 canvas",
      cssSnippet: "padding: 32px; border-radius: 16px; background: #FFFFFF; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝主操作按钮",
      targetEn: "Signal Cobalt Primary CTA",
      restBg: "#2C6BED",
      restBorder: "#2C6BED",
      restColor: "#FFFFFF",
      hoverBg: "#1F56C7",
      hoverBorder: "#1F56C7",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".signal-btn { background: #2C6BED; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.signal-btn:hover { background: #1F56C7; }"
    },
    {
      targetZh: "钴蓝描边捐赠按钮",
      targetEn: "Cobalt Outline Donate Button",
      restBg: "transparent",
      restBorder: "#2C6BED",
      restColor: "#2C6BED",
      hoverBg: "#2C6BED",
      hoverBorder: "#2C6BED",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".signal-outline { background: transparent; border: 2px solid #2C6BED; color: #2C6BED; border-radius: 8px; transition: all 150ms ease; }\n.signal-outline:hover { background: #2C6BED; color: #FFFFFF; }"
    }
  ]
};
