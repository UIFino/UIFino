import type { CatalogScrapedData } from "@/core/design-md";

export const onePasswordScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://1password.com/",
      desktopImg: "/catalog/1password/pages/home-desktop.webp",
      mobileImg: "/catalog/1password/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "香槟金公告条与深炭顶栏",
          nameEn: "Gold Banner & Dark Nav",
          layoutZh: "双层公告栏",
          layoutEn: "Banner + Dark Nav",
          noteZh: "实测总高 120px，顶部暖香槟金（#CBB88E）AI 代理公告横条下接深炭黑导航条与皇家蓝全圆胶囊主钮。",
          noteEn: "Measured 120px header pairing a warm gold (#CBB88E) AI Agents announcement strip above a dark charcoal bar and royal-blue pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.67 },
            mobile: { topPct: 0, heightPct: 1.25 }
          }
        },
        {
          index: "02",
          nameZh: "暗炭电光蓝首屏与管理台",
          nameEn: "Charcoal Hero & Console",
          layoutZh: "居中接蓝光",
          layoutEn: "Hero + Blue Glow",
          noteZh: "64px 纤细白字主标配黑白双全圆按钮，下方皇家蓝底光托起明亮纯白 1Password Admin Console 实景界面。",
          noteEn: "64px ultra-light white heading and dual pill CTAs above a luminous royal-blue radial glow framing the crisp white Admin Console.",
          bounds: {
            desktop: { topPct: 1.67, heightPct: 14.53 },
            mobile: { topPct: 1.25, heightPct: 9.25 }
          }
        },
        {
          index: "03",
          nameZh: "客户徽标阵与统一访问四卡",
          nameEn: "Client Grid & Unified Access",
          layoutZh: "徽标接四卡",
          layoutEn: "Logos + 4 Cards",
          noteZh: "暗底四行客户徽标中央嵌入标杆客户量化引述，下接四张纯白圆角微缩界面卡拆解密码、代理、特权与 SaaS 管控。",
          noteEn: "Dark logo matrix with centered customer metric quote descending into 4 crisp white product UI cards for Unified Access.",
          bounds: {
            desktop: { topPct: 16.2, heightPct: 26.8 },
            mobile: { topPct: 10.5, heightPct: 42 }
          }
        },
        {
          index: "04",
          nameZh: "皇家蓝权威报告与红牛 F1 案例",
          nameEn: "Gartner Banner & F1 Story",
          layoutZh: "蓝幅接实拍",
          layoutEn: "Blue Card + F1",
          noteZh: "饱和皇家蓝（#145FE4）圆角大卡宣告 Gartner 领导者地位，衔接白底红牛 F1 赛车特写摄影与高管证言。",
          noteEn: "Full-bleed royal-blue (#145FE4) Gartner Leader showcase transitioning to a white-canvas Oracle Red Bull Racing case study.",
          bounds: {
            desktop: { topPct: 43, heightPct: 20.5 },
            mobile: { topPct: 52.5, heightPct: 22 }
          }
        },
        {
          index: "05",
          nameZh: "暗黑掌控收口与五列全站页脚",
          nameEn: "Dark Closer & 5-Col Footer",
          layoutZh: "暗收五列脚",
          layoutEn: "Dark Closer + Foot",
          noteZh: "重返深炭黑收口区呈现双胶囊行动钮，底端五列细粒度安全目录配语言切换与锁孔字标收尾。",
          noteEn: "Closing charcoal conversion block leading into a 5-column security directory footer with language selector and keyhole wordmark.",
          bounds: {
            desktop: { topPct: 63.5, heightPct: 36.5 },
            mobile: { topPct: 74.5, heightPct: 25.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://1password.com/pricing",
      desktopImg: "/catalog/1password/pages/pricing-desktop.webp",
      mobileImg: "/catalog/1password/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "香槟金公告条与深炭顶栏",
          nameEn: "Gold Banner & Dark Nav",
          layoutZh: "双层公告栏",
          layoutEn: "Banner + Dark Nav",
          noteZh: "实测高度 120px，定价页保持全站统一的双层公告条与深炭黑顶栏。",
          noteEn: "Measured 120px consistent gold announcement strip and dark navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.8 },
            mobile: { topPct: 0, heightPct: 1.47 }
          }
        },
        {
          index: "02",
          nameZh: "企业方案切换与四列套餐卡",
          nameEn: "Enterprise Plan Tier Cards",
          layoutZh: "四列浅蓝卡",
          layoutEn: "4-Col Tier Grid",
          noteZh: "纯白底板上以大号蓝色下拉切换企业/个人方案，横向排布四张冰蓝顶带卡片与 AWS 采购附加卡。",
          noteEn: "Light-canvas dropdown switcher heading 4 ice-blue-trimmed enterprise plan cards and an AWS procurement callout.",
          bounds: {
            desktop: { topPct: 2.8, heightPct: 31.7 },
            mobile: { topPct: 1.47, heightPct: 45.03 }
          }
        },
        {
          index: "03",
          nameZh: "六项安全生产力价值网格",
          nameEn: "6-Pillar Productivity Grid",
          layoutZh: "三列价值格",
          layoutEn: "3x2 Feature Grid",
          noteZh: "以极简三列两行无框排版阐述无密码、设备信任、凭证风险、影子 IT 与合规治理六大支柱。",
          noteEn: "Borderless 3×2 typographic grid covering passwordless auth, device trust, shadow IT, and compliance.",
          bounds: {
            desktop: { topPct: 34.5, heightPct: 17.5 },
            mobile: { topPct: 46.5, heightPct: 17.5 }
          }
        },
        {
          index: "04",
          nameZh: "深炭黑双栏常见问答",
          nameEn: "Dark Charcoal FAQ Accordion",
          layoutZh: "深底折叠表",
          layoutEn: "Dark FAQ Grid",
          noteZh: "切回深炭黑背景，左置大标右置细白线展开式企业授权与统一访问计费问答。",
          noteEn: "Return to dark charcoal with a split heading and crisp hairline accordion for licensing FAQs.",
          bounds: {
            desktop: { topPct: 52, heightPct: 20.5 },
            mobile: { topPct: 64, heightPct: 18 }
          }
        },
        {
          index: "05",
          nameZh: "五列全站目录页脚",
          nameEn: "5-Col Global Footer",
          layoutZh: "五列暗页脚",
          layoutEn: "5-Col Dark Foot",
          noteZh: "深炭黑全站目录、蓝框下载区与版权合规声明。",
          noteEn: "Charcoal global sitemap with blue-outlined download grid and legal footer.",
          bounds: {
            desktop: { topPct: 72.5, heightPct: 27.5 },
            mobile: { topPct: 82, heightPct: 18 }
          }
        }
      ]
    },
    {
      id: "security",
      titleZh: "安全架构",
      titleEn: "Security",
      path: "/security",
      url: "https://1password.com/security",
      desktopImg: "/catalog/1password/pages/security-desktop.jpg",
      mobileImg: "/catalog/1password/pages/security-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "香槟金公告条与深炭顶栏",
          nameEn: "Gold Banner & Dark Nav",
          layoutZh: "双层公告栏",
          layoutEn: "Banner + Dark Nav",
          noteZh: "实测高度 120px，深炭黑顶栏衔接安全白皮书浅色内容主舞台。",
          noteEn: "Measured 120px gold banner and dark navigation header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.19 },
            mobile: { topPct: 0, heightPct: 0.82 }
          }
        },
        {
          index: "02",
          nameZh: "安全宣言与四段交替图解",
          nameEn: "Security Hero & 4 Pillars",
          layoutZh: "居中接交替",
          layoutEn: "Hero + Zigzag",
          noteZh: "居中核心承诺与人像摄影下方以冰蓝浅底（#EBF3FD）承托隐私设计、双钥加密与开放架构四段左右图解。",
          noteEn: "Centered pledge and lifestyle photography over an ice-blue (#EBF3FD) four-step zigzag architecture narrative.",
          bounds: {
            desktop: { topPct: 1.19, heightPct: 34.81 },
            mobile: { topPct: 0.82, heightPct: 30.68 }
          }
        },
        {
          index: "03",
          nameZh: "六大零知识防线与 SOC 认证",
          nameEn: "Zero-Knowledge & SOC Proof",
          layoutZh: "三列接认证",
          layoutEn: "6-Grid + Audits",
          noteZh: "白底三列蓝标罗列 Secret Key、端到端加密与剪贴板清除，下接 AICPA SOC 蓝章与独立安全审计证明。",
          noteEn: "Six zero-knowledge security pillars followed by AICPA SOC certification badges and third-party audit proof.",
          bounds: {
            desktop: { topPct: 36, heightPct: 30 },
            mobile: { topPct: 31.5, heightPct: 31 }
          }
        },
        {
          index: "04",
          nameZh: "安全白皮书、分众方案与订阅",
          nameEn: "Whitepapers & Audiences",
          layoutZh: "文档接分众",
          layoutEn: "Docs + Segments",
          noteZh: "四项深度白皮书链接衔接企业/家庭/开发者三列方案卡及冰蓝企业安全周报订阅横幅。",
          noteEn: "Whitepaper resource list leading into Business/Family/Developer cards and a light-blue newsletter bar.",
          bounds: {
            desktop: { topPct: 66, heightPct: 21.5 },
            mobile: { topPct: 62.5, heightPct: 25.5 }
          }
        },
        {
          index: "05",
          nameZh: "五列全站目录页脚",
          nameEn: "5-Col Global Footer",
          layoutZh: "五列暗页脚",
          layoutEn: "5-Col Dark Foot",
          noteZh: "全站统一的深炭黑五列安全导航页脚。",
          noteEn: "Consistent charcoal 5-column sitemap and legal footer.",
          bounds: {
            desktop: { topPct: 87.5, heightPct: 12.5 },
            mobile: { topPct: 88, heightPct: 12 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "1password-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 120px (y: 0px)",
      img: "/catalog/1password/sections/01-header.webp",
      nameZh: "香槟金公告条与深炭顶栏",
      nameEn: "Gold Strip & Dark Header",
      noteZh: "实测高度 120px，顶层 #CBB88E 暖金公告条配下层深炭黑导航与皇家蓝（#145FE4）胶囊按钮。",
      noteEn: "Measured 120px stacked header uniting a #CBB88E announcement strip with charcoal nav and royal-blue pill CTA."
    },
    {
      id: "1password-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 1040px (y: 120px)",
      img: "/catalog/1password/sections/02-hero.webp",
      nameZh: "暗炭首屏与电光蓝光晕控制台",
      nameEn: "Dark Hero & Luminous Console",
      noteZh: "64px 300 字重纤细白字标题配实心白/描边双胶囊，下方蓝光容器托出洁白 1Password Admin Console。",
      noteEn: "64px 300-weight white headline and dual pills crowning a blue-lit frame containing the bright Admin Console."
    },
    {
      id: "1password-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 1230px (y: 1810px)",
      img: "/catalog/1password/sections/03-unified-access.webp",
      nameZh: "统一访问四格白底产品卡",
      nameEn: "Unified Access 4-Card Row",
      noteZh: "深炭底板上以四张圆角纯白微缩 UI 卡片并列展示风险评分、AI 凭证代理、零常驻特权与 SaaS 支出管控。",
      noteEn: "Four crisp white rounded UI preview cards on dark charcoal spanning password, agent, privileged, and SaaS security."
    },
    {
      id: "1password-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 740px (y: 3770px)",
      img: "/catalog/1password/sections/04-redbull-story.webp",
      nameZh: "红牛 F1 车队高信任案例章",
      nameEn: "Red Bull Racing Case Study",
      noteZh: "全幅切换洁净白底，左置高张力 F1 赛车摄影，右置 Oracle Red Bull Racing 标志、大字引述与圆角描边链。",
      noteEn: "Crisp white editorial band pairing high-impact F1 photography with the Red Bull Racing mark and executive quote."
    },
    {
      id: "1password-sec-05",
      index: "05",
      selector: "<footer>",
      bbox: "1440 × 1298px (y: 5880px)",
      img: "/catalog/1password/sections/05-footer.webp",
      nameZh: "五列安全目录与锁孔字标页脚",
      nameEn: "5-Col Security Sitemap Footer",
      noteZh: "深炭黑五列目录清晰组织 AI 安全、行业与开发入口，左下大号锁孔字标配全套合规与社媒图标。",
      noteEn: "Charcoal 5-column security directory anchored by the white keyhole wordmark, compliance links, and social row."
    }
  ],
  measuredColors: [
    { roleZh: "深炭黑主画布", roleEn: "Deep Charcoal Canvas", cssVar: "--brand-canvas", hex: "#1D1D21", share: "64.7%" },
    { roleZh: "纯净白对比层", roleEn: "Crisp White Stage", cssVar: "--brand-white", hex: "#FFFFFF", share: "27.8%" },
    { roleZh: "皇家蓝焦点色", roleEn: "Royal Blue Accent", cssVar: "--brand-accent", hex: "#145FE4", share: "5.6%" },
    { roleZh: "暖香槟金公告", roleEn: "Champagne Gold Strip", cssVar: "--brand-gold", hex: "#CBB88E", share: "0.9%" },
    { roleZh: "冰雾蓝浅底层", roleEn: "Ice Blue Surface", cssVar: "--brand-ice", hex: "#EBF3FD", share: "0.6%" },
    { roleZh: "极简灰白次字", roleEn: "Soft Silver Muted", cssVar: "--brand-muted", hex: "#A8AAB4", share: "0.4%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "agileSans",
      freeAlternative: "Inter",
      size: "64px",
      weight: "300",
      lineHeight: "70px (1.09)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 64px; font-weight: 300; line-height: 1.09; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "agileSans",
      freeAlternative: "Inter",
      size: "52px",
      weight: "300",
      lineHeight: "58px (1.12)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 52px; font-weight: 300; line-height: 1.12; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "agileSans",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "30px (1.25)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 24px; font-weight: 400; line-height: 1.25; letter-spacing: -0.01em; color: #FFFFFF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "agileSans",
      freeAlternative: "Inter",
      size: "18px",
      weight: "300",
      lineHeight: "28px (1.56)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 18px; font-weight: 300; line-height: 1.56; letter-spacing: -0.01em; color: #D4D6DE;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.08em",
      cssSnippet: 'font-family: "JetBrains Mono", monospace; font-size: 12px; font-weight: 500; line-height: 1.33; letter-spacing: 0.08em; color: #A8AAB4;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "双层金条与深炭顶栏（120px）",
      targetEn: "Stacked Gold Strip & Dark Header",
      radius: "0px",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      shadow: "none",
      extra: "height: 120px · strip: #CBB88E · nav: #1D1D21",
      cssSnippet: "height: 120px; background: #1D1D21; border-bottom: 1px solid rgba(255, 255, 255, 0.08);"
    },
    {
      targetZh: "皇家蓝胶囊主按钮（Get started free）",
      targetEn: "Royal Blue Pill Primary CTA",
      radius: "9999px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 44px · padding: 0 22px · bg: #145FE4",
      cssSnippet: "height: 44px; padding: 0 22px; border-radius: 9999px; background: #145FE4; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "暗炭舞台白底微缩产品卡",
      targetEn: "White Console Preview Card",
      radius: "20px",
      border: "1px solid rgba(255, 255, 255, 0.12)",
      shadow: "0 18px 40px rgba(0, 0, 0, 0.28)",
      extra: "padding: 28px · bg: #FFFFFF on #1D1D21",
      cssSnippet: "padding: 28px; border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.12); background: #FFFFFF; box-shadow: 0 18px 40px rgba(0, 0, 0, 0.28);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇家蓝胶囊主行动按钮",
      targetEn: "Royal Blue Pill CTA",
      restBg: "#145FE4",
      restBorder: "#145FE4",
      restColor: "#FFFFFF",
      hoverBg: "#0F4EC2",
      hoverBorder: "#0F4EC2",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".op-blue-pill { background: #145FE4; color: #FFFFFF; border-radius: 9999px; transition: background-color 180ms ease; }\n.op-blue-pill:hover { background: #0F4EC2; }"
    },
    {
      targetZh: "暗炭描边透明胶囊按钮",
      targetEn: "Dark Outlined Pill Button",
      restBg: "transparent",
      restBorder: "rgba(255, 255, 255, 0.36)",
      restColor: "#FFFFFF",
      hoverBg: "rgba(255, 255, 255, 0.10)",
      hoverBorder: "#FFFFFF",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".op-outline-pill { background: transparent; color: #FFFFFF; border: 1px solid rgba(255, 255, 255, 0.36); border-radius: 9999px; transition: background-color 180ms ease, border-color 180ms ease; }\n.op-outline-pill:hover { background: rgba(255, 255, 255, 0.10); border-color: #FFFFFF; }"
    }
  ]
};
