import type { CatalogScrapedData } from "@/core/design-md";

export const almaTherapyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://helloalma.com/",
      desktopImg: "/catalog/alma-therapy/pages/home-desktop.webp",
      mobileImg: "/catalog/alma-therapy/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白心理健康顶栏",
          nameEn: "Clean White Brand Header",
          layoutZh: "单行白顶栏",
          layoutEn: "Simple Bar",
          noteZh: "高度 80px，白底左侧展示 Alma 墨绿标识，右侧收敛登录与 4px 圆角墨绿主钮（Join Alma）。",
          noteEn: "80px crisp white navbar featuring the forest-green Alma mark left and compact links + #2F5B3D button right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.07 },
            mobile: { topPct: 0, heightPct: 0.71 }
          }
        },
        {
          index: "02",
          nameZh: "暖光人像首屏与匹配入口",
          nameEn: "Warm Hero & Match CTA",
          layoutZh: "满幅压字屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "柔和暗调人像背景承载 60px Tiempos 细衬线标语（Find the right therapist）与简洁白底预约胶囊按钮。",
          noteEn: "Warm intimate portrait framing a 60px light Tiempos serif headline and clean white matching pill button.",
          bounds: {
            desktop: { topPct: 1.07, heightPct: 11.43 },
            mobile: { topPct: 0.71, heightPct: 8.29 }
          }
        },
        {
          index: "03",
          nameZh: "当周可约咨询师头像行",
          nameEn: "Available Therapists Row",
          layoutZh: "单行头像卡",
          layoutEn: "Avatar Strip",
          noteZh: "回归 #F7F6F1 暖羊皮纸底，居中展示本周可预约的多元心理咨询师圆头像与专科标签。",
          noteEn: "Warm #F7F6F1 ivory section displaying rounded portraits of therapists available this week with specialties.",
          bounds: {
            desktop: { topPct: 12.5, heightPct: 6 },
            mobile: { topPct: 9, heightPct: 6 }
          }
        },
        {
          index: "04",
          nameZh: "深青绿医保费用试算区",
          nameEn: "Deep Teal Insurance Estimate",
          layoutZh: "左表右人像",
          layoutEn: "2-Col Teal",
          noteZh: "全幅 #0C474A 青绿底板左侧排列保险机构快速筛选选项，右侧衔接平静自然光心理咨询场景。",
          noteEn: "Full-bleed #0C474A teal surface pairing quick insurance plan selectors with calm portrait photography.",
          bounds: {
            desktop: { topPct: 18.5, heightPct: 10 },
            mobile: { topPct: 15, heightPct: 10 }
          }
        },
        {
          index: "05",
          nameZh: "四列心理关怀专题与故事",
          nameEn: "Care Specialties & Member Proof",
          layoutZh: "四列图卡组",
          layoutEn: "4-Col Cards",
          noteZh: "以暖白底展示焦虑抑郁、伴侣关系等四张实景卡片，下方衔接百万人信任数据与执业医师入驻卡片。",
          noteEn: "Four editorial care specialty cards transitioning into member trust proofs and an Alma for Providers teal block.",
          bounds: {
            desktop: { topPct: 28.5, heightPct: 28 },
            mobile: { topPct: 25, heightPct: 18 }
          }
        },
        {
          index: "06",
          nameZh: "极简细线常见问题折叠",
          nameEn: "FAQ Accordion Band",
          layoutZh: "居中问答表",
          layoutEn: "FAQ List",
          noteZh: "纯白宽幅留白中以 1px #E6E4DE 细线排布费用、隐私与预约改期等常见问题。",
          noteEn: "Airy white band presenting crisp 1px #E6E4DE hairline accordion rows covering insurance and booking.",
          bounds: {
            desktop: { topPct: 56.5, heightPct: 16.5 },
            mobile: { topPct: 43, heightPct: 7 }
          }
        },
        {
          index: "07",
          nameZh: "深墨绿地区索引与页脚",
          nameEn: "Deep Pine Directory Footer",
          layoutZh: "暗绿多列脚",
          layoutEn: "Pine Footer",
          noteZh: "全幅 #02291C 深墨绿页脚完整收束品牌标识、社媒图标及全美分州心理咨询师检索目录。",
          noteEn: "Full-bleed #02291C forest footer organizing social icons, company links, and nationwide therapist directories.",
          bounds: {
            desktop: { topPct: 73, heightPct: 27 },
            mobile: { topPct: 50, heightPct: 50 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login/",
      url: "https://helloalma.com/login/",
      desktopImg: "/catalog/alma-therapy/pages/login-desktop.webp",
      mobileImg: "/catalog/alma-therapy/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "墨绿极简认证顶栏",
          nameEn: "Minimal Forest Auth Bar",
          layoutZh: "单行白顶栏",
          layoutEn: "Simple Bar",
          noteZh: "高度 80px，居中或左对齐展示 Alma 品牌标识。",
          noteEn: "80px clean header guiding providers into the login form.",
          bounds: {
            desktop: { topPct: 0, heightPct: 6.67 },
            mobile: { topPct: 0, heightPct: 6.67 }
          }
        },
        {
          index: "02",
          nameZh: "暖米底医师居中登录表单",
          nameEn: "Provider Login Form Card",
          layoutZh: "居中单卡",
          layoutEn: "Centered Form",
          noteZh: "暖羊皮纸 #F7F6F1 底板上居中呈现衬线标题、用户名密码框与 #0C4A34 墨绿实底登录按钮。",
          noteEn: "Warm #F7F6F1 ground centering a Tiempos heading, credential inputs, and #0C4A34 forest submit button.",
          bounds: {
            desktop: { topPct: 6.67, heightPct: 93.33 },
            mobile: { topPct: 6.67, heightPct: 93.33 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "alma-therapy-sec-01",
      index: "01",
      nameZh: "纯白品牌顶栏",
      nameEn: "Crisp White Brand Header",
      selector: "<header>",
      bbox: "1440 × 80px (y: 0px)",
      img: "/catalog/alma-therapy/sections/01-header.webp",
      noteZh: "80px 白底顶栏，墨绿主钮克制利落，零花哨渐变。",
      noteEn: "80px white header anchored by the forest-green Alma mark and flat #2F5B3D pill CTA."
    },
    {
      id: "alma-therapy-sec-02",
      index: "02",
      nameZh: "暖光人像首屏与白钮匹配",
      nameEn: "Warm Portrait Hero Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 80px)",
      img: "/catalog/alma-therapy/sections/02-hero.webp",
      noteZh: "60px 细字重 Tiempos 衬线标语居中压印于柔和暗调人像之上，配合纯净白预约入口。",
      noteEn: "60px light Tiempos display serif centered over warm intimate photography with a crisp white CTA."
    },
    {
      id: "alma-therapy-sec-03",
      index: "03",
      nameZh: "深青绿医保费用预估区",
      nameEn: "Deep Teal Cost Estimate Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1420px)",
      img: "/catalog/alma-therapy/sections/03-care.webp",
      noteZh: "全幅 #0C474A 深青绿营造安心私密氛围，左右分栏直观对比医保报销预估。",
      noteEn: "Full-bleed #0C474A teal panel creating a grounded, confidential space for insurance coverage estimates."
    },
    {
      id: "alma-therapy-sec-04",
      index: "04",
      nameZh: "深墨绿多栏页脚与索引",
      nameEn: "Deep Pine Directory Footer",
      selector: "<footer>",
      bbox: "1440 × 900px (y: 5500px)",
      img: "/catalog/alma-therapy/sections/04-footer.webp",
      noteZh: "深沉 #02291C 墨绿底板有序收束全国分州与专科治疗师链接索引。",
      noteEn: "Deep #02291C forest footer organizing nationwide care directories with quiet #769188 muted links."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖羊皮纸内容画布",
      roleEn: "Warm Parchment Canvas",
      cssVar: "--brand-surface",
      hex: "#F7F6F1",
      share: "28.2%"
    },
    {
      roleZh: "纯净白表单与卡片底",
      roleEn: "Pure White Surface",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "24.5%"
    },
    {
      roleZh: "深墨绿核心品牌底色",
      roleEn: "Deep Pine Brand Surface",
      cssVar: "--brand-ink",
      hex: "#02291C",
      share: "19.7%"
    },
    {
      roleZh: "深青绿医保区块底色",
      roleEn: "Deep Teal Estimate Band",
      cssVar: "--brand-teal",
      hex: "#0C474A",
      share: "8.6%"
    },
    {
      roleZh: "苔藓墨绿主按钮色",
      roleEn: "Forest Green Action",
      cssVar: "--brand-accent",
      hex: "#2F5B3D",
      share: "2.4%"
    },
    {
      roleZh: "浅灰雾次级说明墨色",
      roleEn: "Muted Sage Copy",
      cssVar: "--brand-muted",
      hex: "#497557",
      share: "1.6%"
    },
    {
      roleZh: "暖石细边框分割线",
      roleEn: "Warm Stone Border",
      cssVar: "--brand-border",
      hex: "#E6E4DE",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Tiempos",
      freeAlternative: "Newsreader",
      size: "60px",
      weight: "300",
      lineHeight: "60px (1.00)",
      tracking: "-1.2px (-0.02em)",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 60px; font-weight: 300; line-height: 1.0; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Tiempos Headline",
      freeAlternative: "Newsreader",
      size: "44px",
      weight: "300",
      lineHeight: "52.8px (1.20)",
      tracking: "-0.88px (-0.02em)",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 44px; font-weight: 300; line-height: 1.2; letter-spacing: -0.02em; color: #02291C;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Basier Circle",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #332F2E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "墨绿微圆角主按钮（Join Alma）",
      targetEn: "Forest Green Primary CTA",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · padding: 0 14px · bg #2F5B3D",
      cssSnippet:
        "height: 36px; padding: 0 14px; border-radius: 4px; background: #2F5B3D; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "暖石细框 FAQ 折叠条",
      targetEn: "Hairline FAQ Row",
      radius: "0px",
      border: "1px solid #E6E4DE",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet:
        "border-bottom: 1px solid #E6E4DE; padding: 20px 0; background: transparent;"
    },
    {
      targetZh: "护理专题圆角实景卡",
      targetEn: "Care Specialty Photo Card",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "clean dark bottom scrim over photography",
      cssSnippet:
        "border-radius: 8px; overflow: hidden; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "墨绿核心主按钮（Join Alma）",
      targetEn: "Forest Green Button",
      restBg: "#2F5B3D",
      restBorder: "#2F5B3D",
      restColor: "#FFFFFF",
      hoverBg: "#0C4A34",
      hoverBorder: "#0C4A34",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".alma-btn { background: #2F5B3D; color: #FFFFFF; border-radius: 4px; transition: background-color 180ms ease; }\n.alma-btn:hover { background: #0C4A34; }"
    },
    {
      targetZh: "深底纯白匹配按钮（Get started）",
      targetEn: "Inverse White Hero CTA",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#02291C",
      hoverBg: "#F7F6F1",
      hoverBorder: "#F7F6F1",
      hoverColor: "#02291C",
      transition: "180ms ease",
      cssSnippet:
        ".alma-hero-cta { background: #FFFFFF; color: #02291C; border-radius: 4px; transition: background-color 180ms ease; }\n.alma-hero-cta:hover { background: #F7F6F1; }"
    }
  ]
};
