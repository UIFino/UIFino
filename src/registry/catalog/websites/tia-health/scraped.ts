import type { CatalogScrapedData } from "@/core/design-md";

export const tiaHealthScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1340px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://asktia.com/",
      desktopImg: "/catalog/tia-health/pages/home-desktop.jpg",
      mobileImg: "/catalog/tia-health/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖杏底品牌导航栏",
          nameEn: "Warm Cream Brand Navbar",
          layoutZh: "单行暖顶栏",
          layoutEn: "Simple Bar",
          noteZh: "高度 90px（移动 64px），#FCF4E9 暖杏白底板左侧呈现 Tia 字标，右侧排列导航与珊瑚红（#F95647）全圆角 Join Tia 胶囊主钮。",
          noteEn: "90px desktop (64px mobile) warm #FCF4E9 header with the Tia mark left and coral-red #F95647 Join Tia pill right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.06 },
            mobile: { topPct: 0, heightPct: 0.49 }
          }
        },
        {
          index: "02",
          nameZh: "暖调杂志诊所首屏",
          nameEn: "Warm Editorial Clinic Hero",
          layoutZh: "左文右实拍",
          layoutEn: "2-Col Hero",
          noteZh: "左列 60px Inferi 人文衬线大标题与珊瑚红胶囊主钮，右列满幅呈现暖光诊室空间实景摄影，打破传统白墙医院冰冷感。",
          noteEn: "Left 60px Inferi editorial serif title and coral pill button beside sunlit boutique clinic interior photography.",
          bounds: {
            desktop: { topPct: 1.06, heightPct: 9.59 },
            mobile: { topPct: 0.49, heightPct: 5.76 }
          }
        },
        {
          index: "03",
          nameZh: "医保合作品牌单色横条",
          nameEn: "PPO Insurance Logos Strip",
          layoutZh: "单行徽标条",
          layoutEn: "Logo Strip",
          noteZh: "在 #ECDCCD 柔和暖沙底上横向排列 Aetna、Cigna 等主流保险单色标识。",
          noteEn: "Muted monochrome PPO insurer badges centered across a gentle #ECDCCD sand transition strip.",
          bounds: {
            desktop: { topPct: 10.65, heightPct: 4.23 },
            mobile: { topPct: 6.25, heightPct: 3.42 }
          }
        },
        {
          index: "04",
          nameZh: "全周期女性诊疗服务网格",
          nameEn: "Services We Offer Photo Grid",
          layoutZh: "四列图卡墙",
          layoutEn: "4-Col Cards",
          noteZh: "以温厚自然光摄影卡片矩阵展示基础医疗、妇科、代谢与心理健康等核心专科服务。",
          noteEn: "Warm portrait photography grid detailing primary care, gynecology, wellness, and mental health services.",
          bounds: {
            desktop: { topPct: 14.88, heightPct: 13.52 },
            mobile: { topPct: 9.67, heightPct: 16.63 }
          }
        },
        {
          index: "05",
          nameZh: "梅子紫核心临床成效数据带",
          nameEn: "Plum Clinical Proof Band",
          layoutZh: "紫底四指标",
          layoutEn: "4-Col Metrics",
          noteZh: "全幅 #831A4A 深梅子紫通栏高反差陈列 90%、2.8x、6/1、+0.8 四组医疗成效数据，视觉节奏极具记忆点。",
          noteEn: "Bold full-bleed #831A4A plum band highlighting four key clinical outcome metrics in crisp white serif numerals.",
          bounds: {
            desktop: { topPct: 28.4, heightPct: 5.57 },
            mobile: { topPct: 26.3, heightPct: 7.21 }
          }
        },
        {
          index: "06",
          nameZh: "症状索引与照护流程环形图",
          nameEn: "Symptoms List & Care Cycle",
          layoutZh: "图文交替阵",
          layoutEn: "Split + Diagram",
          noteZh: "先以左右分栏交互清单拆解常见诊疗症状，再以插画环形图分步阐述从确认保险到定制方案的四步流程。",
          noteEn: "Interactive symptom directory followed by an illustrated 4-step care cycle diagram on warm parchment.",
          bounds: {
            desktop: { topPct: 33.97, heightPct: 22.03 },
            mobile: { topPct: 33.51, heightPct: 22.92 }
          }
        },
        {
          index: "07",
          nameZh: "方案卡片、医疗团队与地图",
          nameEn: "Plans, Care Team & Clinics",
          layoutZh: "多卡加地图",
          layoutEn: "Cards + Map",
          noteZh: "展示梅子紫会员方案对比卡、三甲医院合作标识、真人医护团队肖像及粉红描边全美诊所分布地图。",
          noteEn: "Plum membership option cards, health-system partner marks, clinician portraits, and a soft illustrated clinic map.",
          bounds: {
            desktop: { topPct: 56, heightPct: 34.5 },
            mobile: { topPct: 56.43, heightPct: 34.07 }
          }
        },
        {
          index: "08",
          nameZh: "深梅子紫多栏品牌页脚",
          nameEn: "Deep Plum Sitemap Footer",
          layoutZh: "紫底多列脚",
          layoutEn: "Plum Footer",
          noteZh: "全幅 #831A4A 梅子紫底板完整收束 Tia 字标、多栏站点链接、订阅入口及合规声明。",
          noteEn: "Full-bleed #831A4A closing footer unifying the Tia mark, clean sitemap columns, and clinical notices.",
          bounds: {
            desktop: { topPct: 90.5, heightPct: 9.5 },
            mobile: { topPct: 90.5, heightPct: 9.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "tia-health-sec-01",
      index: "01",
      nameZh: "暖杏底导航栏与珊瑚红主钮",
      nameEn: "Warm Cream Header & Coral Pill",
      selector: "<header>",
      bbox: "1440 × 90px (y: 0px)",
      img: "/catalog/tia-health/sections/01-header.webp",
      noteZh: "90px 柔和 #FCF4E9 顶栏搭配 #F95647 全圆角注册胶囊，清爽温润。",
      noteEn: "90px soft #FCF4E9 top bar anchored by the bold #F95647 Join Tia pill."
    },
    {
      id: "tia-health-sec-02",
      index: "02",
      nameZh: "暖调杂志感诊所双栏首屏",
      nameEn: "Boutique Clinic Split Hero",
      selector: "<section>",
      bbox: "1440 × 818px (y: 90px)",
      img: "/catalog/tia-health/sections/02-section.webp",
      noteZh: "60px 衬线主标题配温暖居家风诊室空间实景，营造亲切高端就医体验。",
      noteEn: "60px editorial serif headline beside warm sunlit clinic interior photography."
    },
    {
      id: "tia-health-sec-03",
      index: "03",
      nameZh: "PPO 保险机构单色背书条",
      nameEn: "PPO Insurance Partner Strip",
      selector: "<section>",
      bbox: "1440 × 360px (y: 908px)",
      img: "/catalog/tia-health/sections/03-section.webp",
      noteZh: "柔和 #ECDCCD 沙米底上整齐排列主流医保机构徽标。",
      noteEn: "Clean monochrome insurer marks centered across a gentle #ECDCCD sand strip."
    },
    {
      id: "tia-health-sec-04",
      index: "04",
      nameZh: "四列女性医疗专科实景卡",
      nameEn: "Women's Care Services Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1268px)",
      img: "/catalog/tia-health/sections/04-section.webp",
      noteZh: "暖调自然光人像摄影呈现全周期专科医疗，底部叠放清晰衬线白字。",
      noteEn: "Warm portrait photography organizing comprehensive care services with legible serif overlays."
    },
    {
      id: "tia-health-sec-05",
      index: "05",
      nameZh: "深梅子紫四栏成效数据带",
      nameEn: "Deep Plum Outcomes Strip",
      selector: "<section>",
      bbox: "1440 × 475px (y: 2421px)",
      img: "/catalog/tia-health/sections/05-section.webp",
      noteZh: "高反差 #831A4A 梅子紫底板衬托四项核心临床百分比与对比指标。",
      noteEn: "Full-bleed #831A4A plum band displaying 4 clinical outcome stats in crisp white."
    },
    {
      id: "tia-health-sec-06",
      index: "06",
      nameZh: "常见症状目录与图文分栏",
      nameEn: "Symptoms Directory Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2896px)",
      img: "/catalog/tia-health/sections/06-section.webp",
      noteZh: "暖杏底列表项与柔和人像并列，将复杂医疗词汇化繁为简。",
      noteEn: "Airy symptom checklist paired with calm clinical imagery to simplify patient discovery."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖杏白全局主画布",
      roleEn: "Warm Cream Canvas",
      cssVar: "--brand-canvas",
      hex: "#FCF4E9",
      share: "51.0%"
    },
    {
      roleZh: "柔沙米辅助区块底",
      roleEn: "Warm Sand Surface",
      cssVar: "--brand-surface",
      hex: "#ECDCCD",
      share: "40.5%"
    },
    {
      roleZh: "深梅子紫核心强调底",
      roleEn: "Deep Plum Brand Band",
      cssVar: "--brand-accent",
      hex: "#831A4A",
      share: "6.2%"
    },
    {
      roleZh: "纯净白表单与卡片面",
      roleEn: "Crisp White Surface",
      cssVar: "--brand-elevated",
      hex: "#FFFFFF",
      share: "1.3%"
    },
    {
      roleZh: "珊瑚红注册主按钮色",
      roleEn: "Coral Action Pill",
      cssVar: "--brand-coral",
      hex: "#F95647",
      share: "0.5%"
    },
    {
      roleZh: "深暖炭主阅读墨色",
      roleEn: "Warm Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#282725",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "inferi-normal",
      freeAlternative: "Newsreader",
      size: "60px",
      weight: "400",
      lineHeight: "66px (1.10)",
      tracking: "-0.015em",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 60px; font-weight: 400; line-height: 1.1; color: #282725;"
    },
    {
      level: "H2 Section",
      detectedFamily: "basis-grotesque-regular",
      freeAlternative: "DM Sans",
      size: "44px",
      weight: "400",
      lineHeight: "52.8px (1.20)",
      tracking: "-0.01em",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 44px; font-weight: 400; line-height: 1.2; color: #282725;"
    },
    {
      level: "H3 Service Title",
      detectedFamily: "inferi-normal",
      freeAlternative: "Newsreader",
      size: "30px",
      weight: "400",
      lineHeight: "39px (1.30)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 30px; font-weight: 400; line-height: 1.3; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "basis-grotesque-regular",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "400",
      lineHeight: "30.6px (1.70)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.7; color: #282725;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "珊瑚红全圆角主钮（Join Tia）",
      targetEn: "Coral Full-Pill CTA",
      radius: "32px",
      border: "none",
      shadow: "none",
      extra: "height: 50px · padding: 0 35px · bg #F95647",
      cssSnippet:
        "height: 50px; padding: 0 35px; border-radius: 32px; background: #F95647; color: #282725; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "深梅子紫会员方案卡片",
      targetEn: "Deep Plum Plan Card",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "background: #831A4A · ink #FCF4E9",
      cssSnippet:
        "background: #831A4A; color: #FCF4E9; border-radius: 12px; padding: 32px; box-shadow: none;"
    },
    {
      targetZh: "暖杏底无缝顶栏",
      targetEn: "Warm Cream Seamless Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 90px · bg #FCF4E9",
      cssSnippet:
        "height: 90px; background: #FCF4E9; border-bottom: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "珊瑚红主胶囊钮（Join Tia）",
      targetEn: "Coral Primary Pill",
      restBg: "#F95647",
      restBorder: "#F95647",
      restColor: "#282725",
      hoverBg: "#831A4A",
      hoverBorder: "#831A4A",
      hoverColor: "#FCF4E9",
      transition: "250ms ease-in-out",
      cssSnippet:
        ".tia-cta { background: #F95647; color: #282725; border-radius: 32px; transition: all 250ms ease-in-out; }\n.tia-cta:hover { background: #831A4A; color: #FCF4E9; }"
    },
    {
      targetZh: "深梅子紫次级操作按钮",
      targetEn: "Deep Plum Action Button",
      restBg: "#831A4A",
      restBorder: "#831A4A",
      restColor: "#FCF4E9",
      hoverBg: "#651238",
      hoverBorder: "#651238",
      hoverColor: "#FCF4E9",
      transition: "200ms ease",
      cssSnippet:
        ".tia-plum-btn { background: #831A4A; color: #FCF4E9; border-radius: 32px; transition: background-color 200ms ease; }\n.tia-plum-btn:hover { background: #651238; }"
    }
  ]
};
