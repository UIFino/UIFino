import type { CatalogScrapedData } from "@/core/design-md";

export const mavenCourseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1278px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://maven.com/",
      desktopImg: "/catalog/maven-course/pages/home-desktop.webp",
      mobileImg: "/catalog/maven-course/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深蓝双行导航与搜索栏",
          nameEn: "Navy 2-Row Nav & Topic Bar",
          layoutZh: "双行刊头",
          layoutEn: "2-Row Masthead",
          noteZh: "高度 68px 顶部主导航栏（移动 64px），深海蓝（#080C28）底集成古典柱式 maven 标志、搜索输入框与登录入口；下方 58px 学科分类栏归入首屏带。",
          noteEn: "68px desktop (64px mobile) deep-navy (#080C28) primary navbar with column wordmark, search box, and login above the topic rail.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.66 },
            mobile: { topPct: 0, heightPct: 0.73 }
          }
        },
        {
          index: "02",
          nameZh: "巨字衬线口号动态横幅",
          nameEn: "Oversized Serif Hero Banner",
          layoutZh: "深蓝文字带",
          layoutEn: "Dark Serif Strip",
          noteZh: "含学科分类次栏与 72px 极轻字重（200 weight）人文衬线动态口号（Learn Claude Code / AI Evals），凸显学院编辑品位。",
          noteEn: "Topic rail plus airy 200-weight 72px serif marquee cycling live cohort topics (Learn Claude Code, AI Evals) over deep navy.",
          bounds: {
            desktop: { topPct: 1.66, heightPct: 7.17 },
            mobile: { topPct: 0.73, heightPct: 2.78 }
          }
        },
        {
          index: "03",
          nameZh: "本周热门实战课程卡片墙",
          nameEn: "Trending Cohort Courses Grid",
          layoutZh: "四列白卡墙",
          layoutEn: "4-Col Course Grid",
          noteZh: "纯白与浅雾灰（#ECEFF5）干净网格整齐排列讲师真人头像封面、20px 衬线课名与开课时间标签。",
          noteEn: "Crisp white and #ECEFF5 catalog grid presenting instructor portraits, 20px serif course titles, and cohort start badges.",
          bounds: {
            desktop: { topPct: 8.83, heightPct: 18.43 },
            mobile: { topPct: 3.51, heightPct: 20.71 }
          }
        },
        {
          index: "04",
          nameZh: "免费系列专题与即将开班",
          nameEn: "Free Series & Upcoming Grid",
          layoutZh: "横幅加四列",
          layoutEn: "Banner + 4-Col",
          noteZh: "深蓝海报横带承接免费公开课系列，下方白底整齐排开 Courses starting soon 真人导师名片卡。",
          noteEn: "Featured navy showcase banner for free Maven series leading into an instructor-forward Courses starting soon grid.",
          bounds: {
            desktop: { topPct: 27.26, heightPct: 21.95 },
            mobile: { topPct: 24.22, heightPct: 17.84 }
          }
        },
        {
          index: "05",
          nameZh: "免费精讲视频与新课上新",
          nameEn: "Free Lessons & New Cohorts",
          layoutZh: "暗带加白格",
          layoutEn: "Navy + White Grid",
          noteZh: "以深海蓝（#080C28）视频卡横排突出免费试听课，再切回浅白底展示 New on Maven 最新专家队列。",
          noteEn: "Inverted navy video card shelf for free preview lessons returning to a bright white catalog row for New on Maven.",
          bounds: {
            desktop: { topPct: 49.21, heightPct: 39.13 },
            mobile: { topPct: 42.06, heightPct: 46.25 }
          }
        },
        {
          index: "06",
          nameZh: "全学科目录与深蓝页脚",
          nameEn: "Category Index & Navy Footer",
          layoutZh: "分类加底脚",
          layoutEn: "Index + Footer",
          noteZh: "先以细框矩形网格提供 AI / Product / Engineering 等领域跳转，收束于深海蓝学院风多栏页脚。",
          noteEn: "Minimal outlined category selector (AI, Product, Engineering, Design) anchored by a deep-navy multi-column footer.",
          bounds: {
            desktop: { topPct: 88.34, heightPct: 11.66 },
            mobile: { topPct: 88.31, heightPct: 11.69 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "maven-sec-01",
      index: "01",
      nameZh: "深海蓝双行刊头导航栏",
      nameEn: "Deep-Navy 2-Row Masthead",
      selector: "<section>",
      bbox: "1440 × 126px (y: 0px)",
      img: "/catalog/maven-course/sections/01-header.webp",
      noteZh: "顶行承接古典柱式品牌标与搜索栏，次行排开精简学科分类条，营造常春藤公开课质感。",
      noteEn: "Dual-tier academic header uniting the classical column wordmark, inline search, and compact discipline rail."
    },
    {
      id: "maven-sec-02",
      index: "02",
      nameZh: "极轻衬线热门主题横幅",
      nameEn: "Ultra-Light Serif Hero Strip",
      selector: "<div>",
      bbox: "1440 × 236px (y: 126px)",
      img: "/catalog/maven-course/sections/02-div.webp",
      noteZh: "72px 极细 200 字重衬线标题在 #080C28 暗底上舒展呼吸，兼顾优雅出版气质与搜索直达效率。",
      noteEn: "72px 200-weight editorial serif headline cycling trending cohorts against deep navy canvas."
    },
    {
      id: "maven-sec-03",
      index: "03",
      nameZh: "本周热门课程四列网格",
      nameEn: "Trending This Week Grid",
      selector: "<div>",
      bbox: "1440 × 756px (y: 362px)",
      img: "/catalog/maven-course/sections/03-div.webp",
      noteZh: "纯白底板上 1px 细灰框包裹讲师真人摄影封面与 20px 衬线课名，信息克制清晰易扫描。",
      noteEn: "Clean hairline-bordered cohort cards pairing real expert headshots with 20px serif course titles."
    },
    {
      id: "maven-sec-04",
      index: "04",
      nameZh: "免费系列专题横幅展区",
      nameEn: "Free Series Feature Strip",
      selector: "<div>",
      bbox: "1440 × 341px (y: 1118px)",
      img: "/catalog/maven-course/sections/04-div.webp",
      noteZh: "深蓝横幅突出 Maven 年度免费专题直播，左右留白利落零冗余装饰。",
      noteEn: "Deep-navy editorial strip spotlighting curated free live series with calm horizontal framing."
    },
    {
      id: "maven-sec-05",
      index: "05",
      nameZh: "即将开班讲师卡片排",
      nameEn: "Upcoming Expert Cohorts",
      selector: "<div>",
      bbox: "1440 × 559px (y: 1459px)",
      img: "/catalog/maven-course/sections/05-div.webp",
      noteZh: "以统一构图的人物头像强化行业大牛亲自授课的稀缺信任感。",
      noteEn: "Instructor-forward portrait thumbnails reinforcing live practitioner mentorship and cohort credibility."
    },
    {
      id: "maven-sec-06",
      index: "06",
      nameZh: "深海蓝免费试听视频架",
      nameEn: "Inverted Free Lessons Shelf",
      selector: "<div>",
      bbox: "1440 × 533px (y: 2018px)",
      img: "/catalog/maven-course/sections/06-div.webp",
      noteZh: "整块切回 #080C28 暗底托起视频缩略图卡，制造清晰的上下页面韵律分割。",
      noteEn: "Dark-mode band separating free preview video lessons from the surrounding white course directory."
    }
  ],
  measuredColors: [
    {
      roleZh: "学院深海蓝横幅",
      roleEn: "Academic Deep Navy",
      cssVar: "--maven-navy",
      hex: "#080C28",
      share: "57.2%"
    },
    {
      roleZh: "雾灰冷调表面底",
      roleEn: "Cool Slate Surface",
      cssVar: "--maven-surface",
      hex: "#ECEFF5",
      share: "21.0%"
    },
    {
      roleZh: "课程目录纯白底",
      roleEn: "Catalog Paper White",
      cssVar: "--maven-canvas",
      hex: "#FFFFFF",
      share: "16.5%"
    },
    {
      roleZh: "暗卡次深海蓝",
      roleEn: "Dark Card Midnight",
      cssVar: "--maven-midnight",
      hex: "#101531",
      share: "4.1%"
    },
    {
      roleZh: "正文石墨黑墨",
      roleEn: "Graphite Body Ink",
      cssVar: "--maven-ink",
      hex: "#171717",
      share: "1.2%"
    },
    {
      roleZh: "辅助元信息中灰",
      roleEn: "Meta Secondary Gray",
      cssVar: "--maven-muted",
      hex: "#525252",
      share: "0.8%"
    },
    {
      roleZh: "细腻卡片描边灰",
      roleEn: "Hairline Card Border",
      cssVar: "--maven-border",
      hex: "#E5E5E5",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Serif Marquee",
      detectedFamily: "fontBureauSerif",
      freeAlternative: "Newsreader",
      size: "72px",
      weight: "200",
      lineHeight: "80px (1.11)",
      tracking: "-2.88px (-0.04em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 72px; font-weight: 300; line-height: 1.11; letter-spacing: -0.04em; color: #F7FBFF;"
    },
    {
      level: "H2 Section Serif",
      detectedFamily: "fontBureauSerif",
      freeAlternative: "Newsreader",
      size: "32px",
      weight: "300",
      lineHeight: "36px (1.13)",
      tracking: "-0.96px (-0.03em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 32px; font-weight: 400; line-height: 1.13; letter-spacing: -0.03em; color: #080C28;"
    },
    {
      level: "H3 Course Card",
      detectedFamily: "fontBureauSerif",
      freeAlternative: "Newsreader",
      size: "20px",
      weight: "300",
      lineHeight: "24px (1.20)",
      tracking: "-0.6px (-0.03em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 20px; font-weight: 400; line-height: 1.2; letter-spacing: -0.03em; color: #171717;"
    },
    {
      level: "UI Sans & Nav",
      detectedFamily: "fontBureauSans",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 500; color: #525252;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "细框专家队列课程卡",
      targetEn: "Hairline Cohort Card",
      radius: "8px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "1278px catalog grid · crisp flat layout",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 8px; max-width: 1278px;"
    },
    {
      targetZh: "暗底深蓝视频试听卡",
      targetEn: "Dark Lesson Preview Card",
      radius: "8px",
      border: "1px solid #1E2542",
      shadow: "none",
      extra: "bg: #101531 · subtle white border",
      cssSnippet: "background: #101531; border: 1px solid #1E2542; border-radius: 8px; color: #F7FBFF;"
    },
    {
      targetZh: "顶栏内嵌检索输入框",
      targetEn: "Navbar Search Field",
      radius: "6px",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      shadow: "none",
      extra: "compact academic toolbar",
      cssSnippet: "background: #101531; border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 6px; color: #F7FBFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白课程卡片悬停态",
      targetEn: "Catalog Course Card",
      restBg: "#FFFFFF",
      restBorder: "#E5E5E5",
      restColor: "#171717",
      hoverBg: "#ECEFF5",
      hoverBorder: "#080C28",
      hoverColor: "#080C28",
      transition: "180ms ease",
      cssSnippet: ".maven-card { background: #FFFFFF; border: 1px solid #E5E5E5; transition: all 180ms ease; }\n.maven-card:hover { background: #ECEFF5; border-color: #080C28; }"
    },
    {
      targetZh: "深海蓝学科分类按钮",
      targetEn: "Category Filter Tile",
      restBg: "#080C28",
      restBorder: "#1E2542",
      restColor: "#F7FBFF",
      hoverBg: "#171E47",
      hoverBorder: "#F7FBFF",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".maven-cat { background: #080C28; color: #F7FBFF; border: 1px solid #1E2542; transition: all 180ms ease; }\n.maven-cat:hover { background: #171E47; border-color: #F7FBFF; }"
    }
  ]
};
