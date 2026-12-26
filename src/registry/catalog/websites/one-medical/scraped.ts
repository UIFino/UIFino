import type { CatalogScrapedData } from "@/core/design-md";

export const oneMedicalScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.onemedical.com/",
      desktopImg: "/catalog/one-medical/pages/home-desktop.webp",
      mobileImg: "/catalog/one-medical/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖杏公告条与临床顶栏",
          nameEn: "Enrollment Strip & Top Header",
          layoutZh: "公告加三段",
          layoutEn: "Banner + Nav Bar",
          noteZh: "总高度 113px，顶置 #FFEDCE 暖杏医保季通告条，下接纯白导航栏、amazon one medical 标识与深松绿 Sign up 胶囊。",
          noteEn: "113px height pairing a warm #FFEDCE Medicare announcement strip above a white global navbar with deep pine Sign up pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.67 },
            mobile: { topPct: 0, heightPct: 1.35 }
          }
        },
        {
          index: "02",
          nameZh: "亚麻暖灰双栏人文首屏",
          nameEn: "Warm Linen Split Hero",
          layoutZh: "左文右人像",
          layoutEn: "2-Col Split Hero",
          noteZh: "浅亚麻 #F5F3EF 底板左侧排布 72px 亮钴蓝 GT Super Display 衬线主标与 #005450 深绿预约按钮，右侧满出血展示诊室自然光人像。",
          noteEn: "Warm #F5F3EF stone split hero pairing a 72px cobalt #0578FF GT Super Display serif H1 and #005450 CTA with sunlit patient photography.",
          bounds: {
            desktop: { topPct: 1.67, heightPct: 8.33 },
            mobile: { topPct: 1.35, heightPct: 12.45 }
          }
        },
        {
          index: "03",
          nameZh: "三列医疗服务编辑风卡片",
          nameEn: "3-Column Care Highlight Cards",
          layoutZh: "三列图文卡",
          layoutEn: "3-Col Care Cards",
          noteZh: "纯白底板上三列等宽排布心理健康、年度体检与亚马逊药房实拍卡片，配微型大写眉标与 #068466 翠绿箭头链接。",
          noteEn: "Three equal photo cards for Mental Health, Annual Wellness, and Amazon Pharmacy with uppercase eyebrows and #068466 arrow links.",
          bounds: {
            desktop: { topPct: 10, heightPct: 9.2 },
            mobile: { topPct: 13.8, heightPct: 11.4 }
          }
        },
        {
          index: "04",
          nameZh: "轮播症状大标与六格诊所优势",
          nameEn: "Rotating Care Title & 6-Icon Grid",
          layoutZh: "巨标加六格",
          layoutEn: "Serif + 3x2 Grid",
          noteZh: "88px 深松绿衬线大标轮播可诊症状，下方衔接 3×2 手绘线稿图标矩阵阐述当日预约、长时问诊与院内化验体验。",
          noteEn: "88px #004D49 rotating symptom headline above a 3x2 custom hand-drawn icon grid detailing same-day visits and on-site labs.",
          bounds: {
            desktop: { topPct: 19.2, heightPct: 20.3 },
            mobile: { topPct: 25.2, heightPct: 29.3 }
          }
        },
        {
          index: "05",
          nameZh: "移动诊疗应用功能双栏展示",
          nameEn: "One Medical App Split Showcase",
          layoutZh: "左清单右机型",
          layoutEn: "2-Col App Split",
          noteZh: "左侧两列图标清单详解 24/7 视频问诊与处方续开，右侧配高清晰度深绿主题手机端界面实景。",
          noteEn: "Six clinical app capabilities (24/7 Video Chat, Rx renewals) arranged beside a crisp mobile UI mockup in signature forest green.",
          bounds: {
            desktop: { topPct: 39.5, heightPct: 13.7 },
            mobile: { topPct: 54.5, heightPct: 11.3 }
          }
        },
        {
          index: "06",
          nameZh: "深松绿 99 美元年费会员带",
          nameEn: "$99/Year Deep Emerald Band",
          layoutZh: "深绿居中带",
          layoutEn: "Dark Green Band",
          noteZh: "全幅切入 #005450 深松绿画布，白字精炼列明 $99/year 会员权益并配暖蜜琥珀 #FFC776 胶囊 Join now 按钮。",
          noteEn: "Full-bleed #005450 botanical emerald membership band listing $99/year virtual-care perks with a warm #FFC776 honey amber pill CTA.",
          bounds: {
            desktop: { topPct: 53.2, heightPct: 9.4 },
            mobile: { topPct: 65.8, heightPct: 8.4 }
          }
        },
        {
          index: "07",
          nameZh: "医患故事视频与万家企业背书",
          nameEn: "Story Video & Employer Logos",
          layoutZh: "视频加徽标",
          layoutEn: "Video + Logo Bar",
          noteZh: "白底居中大尺寸诊室实拍视频播放器，下方展示 11,600+ 合作企业声明与单色客户品牌墙。",
          noteEn: "Centered clinical walkthrough video player followed by the 11,600+ employer benefit headline and monochrome brand marks.",
          bounds: {
            desktop: { topPct: 62.6, heightPct: 20.9 },
            mobile: { topPct: 74.2, heightPct: 10.8 }
          }
        },
        {
          index: "08",
          nameZh: "深绿收尾预约转化横幅",
          nameEn: "Closing Patient CTA Banner",
          layoutZh: "深绿转化带",
          layoutEn: "Centered CTA Band",
          noteZh: "重返 #005450 深松绿全幅底色，居中呈现 Become a One Medical patient 大标与暖蜜琥珀 #FFC776 预约按钮。",
          noteEn: "Full-bleed #005450 closing conversion banner pairing a centered serif invitation with a high-contrast #FFC776 amber pill.",
          bounds: {
            desktop: { topPct: 83.5, heightPct: 8.24 },
            mobile: { topPct: 85, heightPct: 3.34 }
          }
        },
        {
          index: "09",
          nameZh: "五点十字深绿紧凑页脚",
          nameEn: "Deep Emerald Clinical Footer",
          layoutZh: "单横列页脚",
          layoutEn: "Emerald Footer",
          noteZh: "高度 559px，深绿底板左上角点缀五圆点医疗十字标，搭配地区选择器、精简两行链接与合规法律声明。",
          noteEn: "559px height dark emerald footer marked by the 5-dot clinical cross icon, location switcher, compact link rows, and HIPAA disclosures.",
          bounds: {
            desktop: { topPct: 91.74, heightPct: 8.26 },
            mobile: { topPct: 88.34, heightPct: 11.66 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "one-medical-sec-01",
      index: "01",
      nameZh: "暖杏公告、顶栏与人文双栏首屏",
      nameEn: "Banner, Header & Split Hero",
      selector: "<article>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/one-medical/sections/01-article.webp",
      noteZh: "#FFEDCE 医保公告条衔接纯白顶栏与 #F5F3EF 浅亚麻双栏首屏，72px 钴蓝 GT Super Display 衬线标题与深松绿预约胶囊形成鲜明记忆点。",
      noteEn: "Combines the #FFEDCE enrollment bar, clean white nav, and #F5F3EF split hero featuring a 72px cobalt serif headline and #005450 CTA."
    },
    {
      id: "one-medical-sec-02",
      index: "02",
      nameZh: "深松绿五点十字合规页脚",
      nameEn: "Deep Emerald Clinical Footer",
      selector: "<footer>",
      bbox: "1440 × 559px (y: 6210px)",
      img: "/catalog/one-medical/sections/02-footer.webp",
      noteZh: "#005450 深松绿全幅底板配亮绿五圆点十字标、精简横向导航、社交图标及分级医疗隐私法务条款。",
      noteEn: "Full-bleed #005450 footer anchored by the 5-dot medical cross mark, location picker, inline links, and tiered privacy disclosures."
    }
  ],
  measuredColors: [
    {
      roleZh: "品牌深松绿主底色",
      roleEn: "Signature Botanical Emerald",
      cssVar: "--brand-accent",
      hex: "#005450",
      share: "58.0%"
    },
    {
      roleZh: "温润亚麻石材首屏底",
      roleEn: "Warm Linen Stone Surface",
      cssVar: "--brand-surface",
      hex: "#F5F3EF",
      share: "16.9%"
    },
    {
      roleZh: "淡薄荷诊所高亮底",
      roleEn: "Pale Clinic Mint Tint",
      cssVar: "--brand-elevated",
      hex: "#EEF6F4",
      share: "15.8%"
    },
    {
      roleZh: "柔和中性灰容器底",
      roleEn: "Soft Neutral Surface",
      cssVar: "--brand-neutral",
      hex: "#F4F4F4",
      share: "5.1%"
    },
    {
      roleZh: "暖杏色顶部通告条",
      roleEn: "Apricot Announcement Strip",
      cssVar: "--brand-banner",
      hex: "#FFEDCE",
      share: "1.9%"
    },
    {
      roleZh: "翠绿链接与箭头强调",
      roleEn: "Clinical Emerald Link",
      cssVar: "--brand-link",
      hex: "#068466",
      share: "1.8%"
    },
    {
      roleZh: "深松绿主墨色文字",
      roleEn: "Deep Pine Primary Ink",
      cssVar: "--brand-ink",
      hex: "#004D49",
      share: "1.4%"
    },
    {
      roleZh: "暖蜜琥珀暗场主按钮",
      roleEn: "Warm Honey Dark-Band CTA",
      cssVar: "--brand-amber",
      hex: "#FFC776",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero Display",
      detectedFamily: "GT Super Display",
      freeAlternative: "Fraunces",
      size: "72px",
      weight: "500",
      lineHeight: "72px (1.00)",
      tracking: "-0.015em",
      cssSnippet:
        "font-family: \"Fraunces\", Georgia, serif; font-size: 72px; font-weight: 500; line-height: 1; letter-spacing: -0.015em; color: #0578FF;"
    },
    {
      level: "H2 Rotating Statement",
      detectedFamily: "GT Super Display",
      freeAlternative: "Fraunces",
      size: "88px",
      weight: "600",
      lineHeight: "94px (1.07)",
      tracking: "-0.015em",
      cssSnippet:
        "font-family: \"Fraunces\", Georgia, serif; font-size: 88px; font-weight: 600; line-height: 1.07; color: #004D49;"
    },
    {
      level: "H3 Editorial Card",
      detectedFamily: "GT Super Display",
      freeAlternative: "Fraunces",
      size: "32px",
      weight: "500",
      lineHeight: "40px (1.25)",
      tracking: "0px",
      cssSnippet:
        "font-family: \"Fraunces\", Georgia, serif; font-size: 32px; font-weight: 500; line-height: 1.25; color: #004D49;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Ginto",
      freeAlternative: "Plus Jakarta Sans",
      size: "18px",
      weight: "400",
      lineHeight: "31.5px (1.75)",
      tracking: "0px",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.75; color: #004D49;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深松绿 / 暖琥珀胶囊预约按钮",
      targetEn: "Clinical Pill Appointment CTA",
      radius: "9999px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 44px · padding: 0 24px",
      cssSnippet:
        "height: 44px; padding: 0 24px; border-radius: 9999px; background: #005450; color: #FFFFFF; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "三列浅亚麻服务特色卡片",
      targetEn: "Editorial Care Highlight Card",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "surface: #F5F3EF · clean top photo",
      cssSnippet:
        "background: #F5F3EF; border-radius: 4px; overflow: hidden; padding-bottom: 24px;"
    },
    {
      targetZh: "暖杏医保通告与白底导航组合",
      targetEn: "Enrollment Strip & White Navbar",
      radius: "0px",
      border: "1px solid #D7E2DF",
      shadow: "none",
      extra: "total height: 113px · banner #FFEDCE",
      cssSnippet:
        "background: #FFFFFF; border-bottom: 1px solid #D7E2DF; min-height: 72px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深松绿主预约胶囊按钮（Book an appointment）",
      targetEn: "Deep Emerald Primary CTA",
      restBg: "#005450",
      restBorder: "#005450",
      restColor: "#FFFFFF",
      hoverBg: "#068466",
      hoverBorder: "#068466",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".om-cta-pine { background: #005450; color: #FFFFFF; border-radius: 9999px; transition: background-color 180ms ease; }\n.om-cta-pine:hover { background: #068466; }"
    },
    {
      targetZh: "暗绿章节暖蜜琥珀按钮（Join now）",
      targetEn: "Warm Honey Dark-Band CTA",
      restBg: "#FFC776",
      restBorder: "#FFC776",
      restColor: "#004D49",
      hoverBg: "#FFDA9E",
      hoverBorder: "#FFDA9E",
      hoverColor: "#004D49",
      transition: "180ms ease",
      cssSnippet:
        ".om-cta-honey { background: #FFC776; color: #004D49; border-radius: 9999px; transition: background-color 180ms ease; }\n.om-cta-honey:hover { background: #FFDA9E; }"
    },
    {
      targetZh: "翠绿带箭头文字链接（Learn more）",
      targetEn: "Emerald Arrow Inline Link",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#068466",
      hoverBg: "#EEF6F4",
      hoverBorder: "#EEF6F4",
      hoverColor: "#004D49",
      transition: "160ms ease",
      cssSnippet:
        ".om-link-arrow { color: #068466; transition: color 160ms ease; }\n.om-link-arrow:hover { color: #004D49; }"
    }
  ]
};
