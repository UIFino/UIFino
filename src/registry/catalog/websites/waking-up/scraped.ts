import type { CatalogScrapedData } from "@/core/design-md";

export const wakingUpScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1314px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.wakingup.com/",
      desktopImg: "/catalog/waking-up/pages/home-desktop.jpg",
      mobileImg: "/catalog/waking-up/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "晴空品牌通告顶栏",
          nameEn: "Sky-Blue Top Brand Strip",
          layoutZh: "晴空通告栏",
          layoutEn: "Sky-Blue Nav Strip",
          noteZh: "实测高度 138px，晴空透明通告条左置全大写 WAKING UP 字标，右排 About/Support、登录与纯白蓝字会员主按钮。",
          noteEn: "Measured 138px sky-blue top brand strip pairing the WAKING UP wordmark with support links and a white member CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.25 },
            mobile: { topPct: 0, heightPct: 0.91 }
          }
        },
        {
          index: "02",
          nameZh: "晴空云海与手机冥想首屏",
          nameEn: "Cloudscape Hero & App Mockup",
          layoutZh: "云海双栏屏",
          layoutEn: "Cloud Split Hero",
          noteZh: "顶部悬浮半透明细白框胶囊栏，下接 68px 粗体白标、十万五星/Wirecutter 徽章与深色课程真机预览。",
          noteEn: "Translucent bordered pill bar above a 68px cloudscape headline, 100k+ review laurels, and floating dark app preview.",
          bounds: {
            desktop: { topPct: 1.25, heightPct: 7.08 },
            mobile: { topPct: 0.91, heightPct: 9.09 }
          }
        },
        {
          index: "03",
          nameZh: "核心理念与精选音频画廊",
          nameEn: "Difference & Audio Galleries",
          layoutZh: "艺作音频墙",
          layoutEn: "Artwork Card Wall",
          noteZh: "浅灰白底（#F4F4F4）分三段切换 Practice/Theory/Life，以四列与三列原创插画方卡呈现课程、睡眠冥想与对谈。",
          noteEn: "Off-white (#F4F4F4) editorial bands with segmented tabs showcasing 4-col and 3-col illustrated audio series cards.",
          bounds: {
            desktop: { topPct: 8.33, heightPct: 14.9 },
            mobile: { topPct: 10, heightPct: 10.64 }
          }
        },
        {
          index: "04",
          nameZh: "钢蓝主题与传统流派折叠章",
          nameEn: "Slate Topics & Traditions",
          layoutZh: "钢蓝双折叠",
          layoutEn: "Slate Accordions",
          noteZh: "全幅切换至沉静钢蓝（#4E7D9E）与深海青（#1E5066），左右交替排布叠层艺作卡片与细线手风琴主题索引。",
          noteEn: "Full-bleed slate-blue and deep-teal chapters alternating layered artworks with hairline topic and tradition accordions.",
          bounds: {
            desktop: { topPct: 23.23, heightPct: 21.07 },
            mobile: { topPct: 20.64, heightPct: 20.56 }
          }
        },
        {
          index: "05",
          nameZh: "百位导师名录与用户引述",
          nameEn: "100+ Teachers & Quotes",
          layoutZh: "导师接蓝引",
          layoutEn: "Teachers + Quote",
          noteZh: "素描风格肖像卡片介绍资深冥想导师与哲学家，下方衔接柔和天空蓝全宽用户评价轮播带。",
          noteEn: "Illustrated portraits introducing 100+ teachers followed by a sky-blue full-width listener testimonial band.",
          bounds: {
            desktop: { topPct: 44.3, heightPct: 16.2 },
            mobile: { topPct: 41.2, heightPct: 16.8 }
          }
        },
        {
          index: "06",
          nameZh: "三机练习方式、社区与问答",
          nameEn: "Practice Modes, Community & FAQ",
          layoutZh: "三机加问答",
          layoutEn: "Phones + FAQ",
          noteZh: "三台深色真机展示每日冥想路径，下接云朵剪影社区横幅与双栏常见订阅问答手风琴。",
          noteEn: "Three-phone practice showcase descending into a cloud-collage community banner and two-column FAQ accordion.",
          bounds: {
            desktop: { topPct: 60.5, heightPct: 29.5 },
            mobile: { topPct: 58, heightPct: 29 }
          }
        },
        {
          index: "07",
          nameZh: "深海夜蓝收口与品牌页脚",
          nameEn: "Midnight CTA & Dark Footer",
          layoutZh: "夜蓝收口脚",
          layoutEn: "Midnight Footer",
          noteZh: "深邃夜蓝（#0E1529）收口大区配亮蓝会员按钮与右侧手机预览，底端承接精炼链接与双端商店徽章。",
          noteEn: "Deep midnight-navy (#0E1529) conversion stage and footer uniting cobalt CTA, app preview, and store badges.",
          bounds: {
            desktop: { topPct: 90, heightPct: 10 },
            mobile: { topPct: 87, heightPct: 13 }
          }
        }
      ]
    },
    {
      id: "about",
      titleZh: "关于我们",
      titleEn: "About",
      path: "/about",
      url: "https://www.wakingup.com/about",
      desktopImg: "/catalog/waking-up/pages/about-desktop.webp",
      mobileImg: "/catalog/waking-up/pages/about-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "双层浅底通告导航栏",
          nameEn: "Two-Tier Light Nav Bar",
          layoutZh: "双层通告栏",
          layoutEn: "2-Tier Light Nav",
          noteZh: "实测高度约 138px，关于页切为素雅浅底黑字双层导航条与深蓝会员主钮。",
          noteEn: "Measured ~138px light-background two-tier navigation strip with cobalt member CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.34 },
            mobile: { topPct: 0, heightPct: 1.32 }
          }
        },
        {
          index: "02",
          nameZh: "品牌使命与创始人介绍",
          nameEn: "Mission & Sam Harris Bio",
          layoutZh: "居中接深蓝",
          layoutEn: "Mission + Navy Bio",
          noteZh: "居中大字宣言与斜角手机排版自然衔接深海蓝全幅 Sam Harris 黑白肖像与创立背景叙事。",
          noteEn: "Centered editorial mission and angled phone visual leading into a full-bleed navy Sam Harris biography band.",
          bounds: {
            desktop: { topPct: 2.34, heightPct: 35.31 },
            mobile: { topPct: 1.32, heightPct: 29.31 }
          }
        },
        {
          index: "03",
          nameZh: "四项价值观、实践与公益承诺",
          nameEn: "Values, Practice & Charity",
          layoutZh: "四列接三卡",
          layoutEn: "4 Values + 3 Cards",
          noteZh: "四列极简价值观文字与三张艺作插画卡（艺术家/奖学金/导师）下接 10% 利润捐赠公益横幅。",
          noteEn: "Four editorial value columns and 3 illustrated cards (Artists, Scholarships, Teachers) above a 10% charitable pledge band.",
          bounds: {
            desktop: { topPct: 37.65, heightPct: 44.35 },
            mobile: { topPct: 30.63, heightPct: 49.37 }
          }
        },
        {
          index: "04",
          nameZh: "深海夜蓝收口与品牌页脚",
          nameEn: "Midnight CTA & Dark Footer",
          layoutZh: "夜蓝收口脚",
          layoutEn: "Midnight Footer",
          noteZh: "全站统一的深夜蓝收口转化区与页脚。",
          noteEn: "Consistent deep-navy closing CTA and sitemap footer.",
          bounds: {
            desktop: { topPct: 82, heightPct: 18 },
            mobile: { topPct: 80, heightPct: 20 }
          }
        }
      ]
    },
    {
      id: "teachers",
      titleZh: "导师名录",
      titleEn: "Teachers",
      path: "/teachers",
      url: "https://www.wakingup.com/teachers",
      desktopImg: "/catalog/waking-up/pages/teachers-desktop.webp",
      mobileImg: "/catalog/waking-up/pages/teachers-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "双层浅底通告导航栏",
          nameEn: "Two-Tier Light Nav Bar",
          layoutZh: "双层通告栏",
          layoutEn: "2-Tier Light Nav",
          noteZh: "实测高度约 138px，素雅浅灰白顶栏配圆角二级通告导航。",
          noteEn: "Measured ~138px two-tier light header and pill sub-navigation strip.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.84 },
            mobile: { topPct: 0, heightPct: 2.3 }
          }
        },
        {
          index: "02",
          nameZh: "导师页头与检索排序条",
          nameEn: "Teachers Masthead & Filter",
          layoutZh: "居中加筛选",
          layoutEn: "Title + Search",
          noteZh: "居中大标配简洁全宽搜索输入框与右侧排序筛选控件。",
          noteEn: "Centered display heading above a clean search input and sort/filter trigger.",
          bounds: {
            desktop: { topPct: 3.84, heightPct: 10.82 },
            mobile: { topPct: 2.3, heightPct: 6.9 }
          }
        },
        {
          index: "03",
          nameZh: "四列艺术肖像网格与分页",
          nameEn: "4-Col Portrait Grid & Pager",
          layoutZh: "四列肖像墙",
          layoutEn: "4-Col Portraits",
          noteZh: "统一水彩晕染风格的四列导师方卡矩阵，移动端转为紧凑左图右名列表，底附数字分页。",
          noteEn: "Four-column watercolor-accented portrait grid collapsing to a compact mobile list with numeric pagination.",
          bounds: {
            desktop: { topPct: 14.66, heightPct: 56.08 },
            mobile: { topPct: 9.2, heightPct: 54.59 }
          }
        },
        {
          index: "04",
          nameZh: "深海夜蓝收口与品牌页脚",
          nameEn: "Midnight CTA & Dark Footer",
          layoutZh: "夜蓝收口脚",
          layoutEn: "Midnight Footer",
          noteZh: "夜蓝底板承托会员转化行动条与全站目录页脚。",
          noteEn: "Midnight-navy conversion block and global footer.",
          bounds: {
            desktop: { topPct: 70.74, heightPct: 29.26 },
            mobile: { topPct: 63.79, heightPct: 36.21 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "waking-up-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 138px (y: 0px)",
      img: "/catalog/waking-up/sections/01-header.webp",
      nameZh: "晴空双层品牌顶栏",
      nameEn: "Sky-Blue Brand Header",
      noteZh: "实测高度 138px，全大写 WAKING UP 字标配右侧登录与纯白蓝字 Become a Member 按钮。",
      noteEn: "Measured 138px sky-blue top navigation pairing the WAKING UP wordmark with a crisp white-on-blue member CTA."
    },
    {
      id: "waking-up-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 780px (y: 138px)",
      img: "/catalog/waking-up/sections/02-hero.webp",
      nameZh: "云海首屏与深色应用真机",
      nameEn: "Cloudscape Hero & App Frame",
      noteZh: "半透明细框子导航下方，68px 粗体白标配十万五星评价与 Wirecutter 徽章，右浮深色课程手机。",
      noteEn: "Translucent bordered sub-nav over 68px headline, 100k+ review laurels, and floating dark course app frame."
    },
    {
      id: "waking-up-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 342px (y: 921px)",
      img: "/catalog/waking-up/sections/02-section.webp",
      nameZh: "核心理念标题与三段切换器",
      nameEn: "Difference Heading & Tab Switch",
      noteZh: "58px 居中黑标配左文右三段胶囊切换（Practice / Theory / Life），过渡清爽自然。",
      noteEn: "Centered 58px heading paired with a clean 3-tab segmented switch (Practice, Theory, Life) on #F4F4F4."
    },
    {
      id: "waking-up-sec-04",
      index: "04",
      selector: "<article>",
      bbox: "1440 × 494px (y: 1263px)",
      img: "/catalog/waking-up/sections/03-article.webp",
      nameZh: "四列艺术封面课程卡墙",
      nameEn: "4-Col Illustrated Series Wall",
      noteZh: "圆角艺术插画方卡配简洁三级文字（类型 / 标题 / 导师），零多余装饰框线。",
      noteEn: "Four square illustrated artwork tiles paired with restrained 3-line metadata and zero clutter."
    },
    {
      id: "waking-up-sec-05",
      index: "05",
      selector: "<article>",
      bbox: "1440 × 595px (y: 1975px)",
      img: "/catalog/waking-up/sections/05-article.webp",
      nameZh: "三列大画幅精选试听卡",
      nameEn: "3-Col Featured Listening Cards",
      noteZh: "美术馆级水彩与油画肌理大封面三列排开，呈现睡眠、对谈与正念短课。",
      noteEn: "Gallery-grade painterly square covers arranged in 3 balanced columns for Sleep, Conversations, and Lessons."
    },
    {
      id: "waking-up-sec-06",
      index: "06",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2570px)",
      img: "/catalog/waking-up/sections/06-section.webp",
      nameZh: "钢蓝主题探索双栏折叠区",
      nameEn: "Slate-Blue Explore Topics Split",
      noteZh: "柔和肌理钢蓝画布左叠艺术封面、右列白色极细横线主题手风琴，沉静而具深度。",
      noteEn: "Textured slate-blue section pairing stacked artworks with a crisp hairline topic accordion."
    }
  ],
  measuredColors: [
    { roleZh: "素雅暖灰白画布", roleEn: "Calm Off-White Canvas", cssVar: "--brand-canvas", hex: "#F4F4F4", share: "62.5%" },
    { roleZh: "晴空蓝首屏主色", roleEn: "Sky Horizon Blue", cssVar: "--brand-sky", hex: "#3678CE", share: "14.2%" },
    { roleZh: "静谧钢蓝专题底", roleEn: "Muted Slate Blue", cssVar: "--brand-slate", hex: "#4E7D9E", share: "10.8%" },
    { roleZh: "深海夜蓝页脚底", roleEn: "Midnight Navy Base", cssVar: "--brand-navy", hex: "#0E1529", share: "7.5%" },
    { roleZh: "钴蓝主行动焦点", roleEn: "Cobalt Primary Accent", cssVar: "--brand-accent", hex: "#0D5EC9", share: "2.8%" },
    { roleZh: "纯黑主标题墨色", roleEn: "Pure Black Display Ink", cssVar: "--brand-ink", hex: "#000000", share: "2.2%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "68px",
      weight: "600",
      lineHeight: "81.6px (1.20)",
      tracking: "-1.36px",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 68px; font-weight: 600; line-height: 1.2; letter-spacing: -0.02em; color: #F4F4F4;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "58px",
      weight: "600",
      lineHeight: "69.6px (1.20)",
      tracking: "-1.16px",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 58px; font-weight: 600; line-height: 1.2; letter-spacing: -0.02em; color: #000000;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "600",
      lineHeight: "27.2px (1.36)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 20px; font-weight: 600; line-height: 1.36; color: #000000;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #0E1529;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "晴空白底钴蓝字主钮（Become a Member）",
      targetEn: "White Cobalt-Ink Primary CTA",
      radius: "8px",
      border: "1px solid #FFFFFF",
      shadow: "none",
      extra: "height: 36px · padding: 0 13px · bg: #FFFFFF · ink: #0D5EC9",
      cssSnippet: "height: 36px; padding: 0 13px; border-radius: 8px; background: #FFFFFF; color: #0D5EC9; font-weight: 600;"
    },
    {
      targetZh: "半透明细线二级导航条",
      targetEn: "Translucent Hairline Sub-Nav",
      radius: "8px",
      border: "1px solid rgba(255, 255, 255, 0.35)",
      shadow: "none",
      extra: "height: 44px · full container width",
      cssSnippet: "height: 44px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.35); background: rgba(255, 255, 255, 0.08);"
    },
    {
      targetZh: "原创艺术音频方形卡片",
      targetEn: "Square Illustrated Audio Tile",
      radius: "10px",
      border: "1px solid rgba(14, 21, 41, 0.08)",
      shadow: "none",
      extra: "aspect-ratio: 1 / 1 · painterly gallery art",
      cssSnippet: "aspect-ratio: 1 / 1; border-radius: 10px; border: 1px solid rgba(14, 21, 41, 0.08); overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "晴空白底蓝字行动钮",
      targetEn: "White Hero CTA Button",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#0D5EC9",
      hoverBg: "#EAF2FC",
      hoverBorder: "#EAF2FC",
      hoverColor: "#09489B",
      transition: "250ms ease",
      cssSnippet: ".wu-hero-cta { background: #FFFFFF; color: #0D5EC9; border-radius: 8px; transition: all 250ms ease; }\n.wu-hero-cta:hover { background: #EAF2FC; color: #09489B; }"
    },
    {
      targetZh: "深蓝实底会员行动钮",
      targetEn: "Cobalt Membership Button",
      restBg: "#0D5EC9",
      restBorder: "#0D5EC9",
      restColor: "#FFFFFF",
      hoverBg: "#09489B",
      hoverBorder: "#09489B",
      hoverColor: "#FFFFFF",
      transition: "250ms ease",
      cssSnippet: ".wu-cobalt-cta { background: #0D5EC9; color: #FFFFFF; border-radius: 8px; transition: background-color 250ms ease; }\n.wu-cobalt-cta:hover { background: #09489B; }"
    }
  ]
};
