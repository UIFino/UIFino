import type { CatalogScrapedData } from "@/core/design-md";

export const blackForestLabsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1240px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://bfl.ai/",
      desktopImg: "/catalog/black-forest-labs/pages/home-desktop.webp",
      mobileImg: "/catalog/black-forest-labs/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与透明顶栏",
          nameEn: "Announcement & Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "白色公告细条配透明导航栏，左侧山峰几何徽标，右侧细框 Contact Sales 与微圆角 Try it 按钮。",
          noteEn: "Slim white announcement strip over a transparent navbar with the peak mark, Contact Sales, and 3px Try it CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.58 },
            mobile: { topPct: 0, heightPct: 1.16 }
          }
        },
        {
          index: "02",
          nameZh: "三联影像首屏画幅",
          nameEn: "Triptych Media Hero",
          layoutZh: "满幅叠字图",
          layoutEn: "Triptych Hero",
          noteZh: "三联影像与机器人实拍铺满首屏，居中排布 66.56px Instrument Sans 标题与双微圆角按钮。",
          noteEn: "Three editorial/robotics plates fill the hero behind a centered 66.56px Instrument Sans headline and dual 3px CTAs.",
          bounds: {
            desktop: { topPct: 1.58, heightPct: 11.42 },
            mobile: { topPct: 1.16, heightPct: 9.34 }
          }
        },
        {
          index: "03",
          nameZh: "双平台分栏与核心指标带",
          nameEn: "Platforms Grid & Metrics Band",
          layoutZh: "双栏卡片格",
          layoutEn: "2-Col Platforms",
          noteZh: "纯黑底陈列客户徽标、01 Creative / 02 Robotics 巨幅双卡以及 100x / <60s / 12s 实测指标和顾问评语。",
          noteEn: "Customer logo strip above bold 01 Creative / 02 Robotics plates, compact key metrics, and advisor endorsement.",
          bounds: {
            desktop: { topPct: 13, heightPct: 15 },
            mobile: { topPct: 10.5, heightPct: 13.5 }
          }
        },
        {
          index: "04",
          nameZh: "创意工作台与 FLUX 模型展示",
          nameEn: "FLUX for Creative Showcase",
          layoutZh: "多卡网格组",
          layoutEn: "Editorial Grid",
          noteZh: "暗林绿底卡片与多幅影像样张交替排布，清晰呈现文生图、视频与编辑模型矩阵。",
          noteEn: "Deep pine-accented studio UI frames paired with FLUX image and video sample cards.",
          bounds: {
            desktop: { topPct: 28, heightPct: 22 },
            mobile: { topPct: 24, heightPct: 22 }
          }
        },
        {
          index: "05",
          nameZh: "全栈具身智能与工业部署",
          nameEn: "Full-Stack Robotics Section",
          layoutZh: "大图图文带",
          layoutEn: "Robotics Plate",
          noteZh: "低饱和工厂机械手摄影横跨版心，演绎世界模型向物理工业场景延伸。",
          noteEn: "Moody industrial robotics macro photography demonstrating embodied world-model deployment.",
          bounds: {
            desktop: { topPct: 50, heightPct: 15 },
            mobile: { topPct: 46, heightPct: 17 }
          }
        },
        {
          index: "06",
          nameZh: "最新研究动态三栏新闻墙",
          nameEn: "Latest Research News Grid",
          layoutZh: "三列资讯卡",
          layoutEn: "3-Col Updates",
          noteZh: "整齐排列 FLUX 3.1 与研究发布拼图卡片，配备紧凑等宽时间戳与分类角标。",
          noteEn: "Crisp 3-column release grid indexed with IBM Plex Mono dates and category badges.",
          bounds: {
            desktop: { topPct: 65, heightPct: 11 },
            mobile: { topPct: 63, heightPct: 13 }
          }
        },
        {
          index: "07",
          nameZh: "构建合作召唤横幅",
          nameEn: "Build With Us CTA Band",
          layoutZh: "双栏行动条",
          layoutEn: "Split CTA",
          noteZh: "极简 Build with us. 巨标配合双列轻量输入与行动按钮，过渡到深林页脚。",
          noteEn: "Minimal Build with us. heading paired with crisp monochrome API and enterprise contact actions.",
          bounds: {
            desktop: { topPct: 76, heightPct: 10.61 },
            mobile: { topPct: 76, heightPct: 11.49 }
          }
        },
        {
          index: "08",
          nameZh: "暗林肌理多栏站点页脚",
          nameEn: "Forest-Textured Dark Footer",
          layoutZh: "多列目录格",
          layoutEn: "Forest Footer",
          noteZh: "以黑森林俯拍底纹叠压 #07130E 暗绿，左下角醒目呈现白色山峰徽标与全称。",
          noteEn: "Atmospheric aerial black-forest backdrop tinted #07130E beneath clean sitemap columns and the peak mark.",
          bounds: {
            desktop: { topPct: 86.61, heightPct: 13.39 },
            mobile: { topPct: 87.49, heightPct: 12.51 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://bfl.ai/pricing",
      desktopImg: "/catalog/black-forest-labs/pages/pricing-desktop.webp",
      mobileImg: "/catalog/black-forest-labs/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页全局顶栏",
          nameEn: "Pricing Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "极简白底顶栏，保持跨路由一致的导航结构与行动按钮。",
          noteEn: "Crisp light-surface top navigation bar maintaining consistent route links and CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.3 },
            mobile: { topPct: 0, heightPct: 1.31 }
          }
        },
        {
          index: "02",
          nameZh: "按量计费价目总表",
          nameEn: "Pay-As-You-Go API Table",
          layoutZh: "浅底价目表",
          layoutEn: "Pricing Table",
          noteZh: "定价页切换为极净白底，细线表格清晰罗列 FLUX 3.1 视频与图像模型单价。",
          noteEn: "Pricing route flips to crisp white with hairline-ruled FLUX 3.1 Video and Image rates.",
          bounds: {
            desktop: { topPct: 2.3, heightPct: 22.7 },
            mobile: { topPct: 1.31, heightPct: 28.69 }
          }
        },
        {
          index: "03",
          nameZh: "规模化与开源权重授权",
          nameEn: "Scale & Open Weights Licensing",
          layoutZh: "三列授权卡",
          layoutEn: "3-Col Licenses",
          noteZh: "深墨黑与浅灰对比卡片区分自托管、开源权重商用许可与企业定制方案。",
          noteEn: "High-contrast dark and light cards outlining self-hosting, open-weight licensing, and enterprise tiers.",
          bounds: {
            desktop: { topPct: 25, heightPct: 17 },
            mobile: { topPct: 30, heightPct: 23 }
          }
        },
        {
          index: "04",
          nameZh: "常见问题与交互定价器",
          nameEn: "FAQs & Pricing Calculator",
          layoutZh: "折叠加试算",
          layoutEn: "FAQ + Calc",
          noteZh: "单栏折页 FAQ 下方嵌入带滑块与即时总价测算的 Pricing Calculator 细框面板。",
          noteEn: "Clean FAQ accordion followed by an interactive hairline-framed Pricing Calculator widget.",
          bounds: {
            desktop: { topPct: 42, heightPct: 28 },
            mobile: { topPct: 53, heightPct: 23 }
          }
        },
        {
          index: "05",
          nameZh: "愿景收束行动横幅",
          nameEn: "Closing Vision CTA Band",
          layoutZh: "居中召唤区",
          layoutEn: "Centered CTA",
          noteZh: "简洁居中标题配合双按钮完成浅色区向深林页脚的过渡。",
          noteEn: "Minimal centered headline and dual CTAs bridging into the forest footer.",
          bounds: {
            desktop: { topPct: 70, heightPct: 9.39 },
            mobile: { topPct: 76, heightPct: 8.94 }
          }
        },
        {
          index: "06",
          nameZh: "暗林肌理多栏站点页脚",
          nameEn: "Forest-Textured Dark Footer",
          layoutZh: "多列目录格",
          layoutEn: "Forest Footer",
          noteZh: "与首页一脉相承的深林航拍底纹页脚。",
          noteEn: "Consistent aerial pine-forest footer unifying dark and light routes.",
          bounds: {
            desktop: { topPct: 79.39, heightPct: 20.61 },
            mobile: { topPct: 84.94, heightPct: 15.06 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "bfl-sec-01",
      index: "01",
      nameZh: "三联影像首屏与极简导航",
      nameEn: "Triptych Hero & Navigation",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/black-forest-labs/sections/01-div.webp",
      noteZh: "山峰几何徽标与透明单行导航浮于三联高质量生成图像之上，下方落位 66.56px Instrument Sans 标题。",
      noteEn: "Peak geometric mark and transparent nav sit atop three editorial plates above a 66.56px Instrument Sans title."
    },
    {
      id: "bfl-sec-02",
      index: "02",
      nameZh: "双平台分栏卡片展区",
      nameEn: "Platforms Dual-Card Showcase",
      selector: "<section>",
      bbox: "1440 × 820px (y: 920px)",
      img: "/catalog/black-forest-labs/sections/04-platforms.webp",
      noteZh: "并列展示 01 Creative 与 02 Robotics 两大核心方向，序号采用冷峻浅灰极细排版。",
      noteEn: "Dual showcase plates contrasting 01 Creative and 02 Robotics with restrained typographic numbering."
    },
    {
      id: "bfl-sec-03",
      index: "03",
      nameZh: "创意工作台样张网格",
      nameEn: "FLUX for Creative Grid",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2430px)",
      img: "/catalog/black-forest-labs/sections/05-creative.webp",
      noteZh: "极暗森林绿表面承载影像生成卡片与微标签，秩序严密且完全无冗余装饰。",
      noteEn: "Deep pine-black surface framing FLUX image/video capability cards with crisp mono tags."
    },
    {
      id: "bfl-sec-04",
      index: "04",
      nameZh: "最新研究动态三栏墙",
      nameEn: "Latest Research News Grid",
      selector: "<section>",
      bbox: "1440 × 740px (y: 4500px)",
      img: "/catalog/black-forest-labs/sections/06-latest.webp",
      noteZh: "等宽时间戳与 11px IBM Plex Mono 类别标整齐对齐三列研究发布卡。",
      noteEn: "Three-column publication grid indexed with 11px IBM Plex Mono dates and category labels."
    },
    {
      id: "bfl-sec-05",
      index: "05",
      nameZh: "构建合作召唤横幅",
      nameEn: "Build With Us CTA Band",
      selector: "<article>",
      bbox: "1440 × 840px (y: 4967px)",
      img: "/catalog/black-forest-labs/sections/02-article.webp",
      noteZh: "留白克制的纯黑行动收束块，引导开发者接入 API 与企业部署。",
      noteEn: "Restrained pure-black conversion band directing developers to API and enterprise tracks."
    },
    {
      id: "bfl-sec-06",
      index: "06",
      nameZh: "暗林肌理多栏站点页脚",
      nameEn: "Forest-Textured Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 6016px)",
      img: "/catalog/black-forest-labs/sections/03-footer.webp",
      noteZh: "黑森林航拍底纹叠染 #07130E 暗绿，白色几何徽标与全称落位左下角。",
      noteEn: "Aerial pine forest photography tinted #07130E behind clean sitemap columns and the white brand lockup."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑研究主画布",
      roleEn: "Pure Black Canvas",
      cssVar: "--bfl-canvas",
      hex: "#000000",
      share: "67%"
    },
    {
      roleZh: "暗灰卡片表层色",
      roleEn: "Charcoal Plate Surface",
      cssVar: "--bfl-surface",
      hex: "#1F1F1F",
      share: "12.7%"
    },
    {
      roleZh: "黑森林墨绿底色",
      roleEn: "Deep Pine Forest",
      cssVar: "--bfl-forest",
      hex: "#07130E",
      share: "9.1%"
    },
    {
      roleZh: "曜石过渡容器底",
      roleEn: "Obsidian Panel",
      cssVar: "--bfl-panel",
      hex: "#151515",
      share: "8.7%"
    },
    {
      roleZh: "苔绿细框边框色",
      roleEn: "Muted Pine Border",
      cssVar: "--bfl-border",
      hex: "#556659",
      share: "0.8%"
    },
    {
      roleZh: "柔白主文字前景色",
      roleEn: "Off-White Primary Ink",
      cssVar: "--bfl-ink",
      hex: "#F5F5F5",
      share: "0.9%"
    },
    {
      roleZh: "纯白高对比强调",
      roleEn: "Pure White Highlight",
      cssVar: "--bfl-white",
      hex: "#FFFFFF",
      share: "0.5%"
    },
    {
      roleZh: "深苔次级分隔底",
      roleEn: "Moss Undertone",
      cssVar: "--bfl-moss",
      hex: "#0D1310",
      share: "1.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Instrument Sans",
      freeAlternative: "Instrument Sans",
      size: "66.56px",
      weight: "500",
      lineHeight: "67.89px (1.02)",
      tracking: "-2.6624px",
      cssSnippet:
        "font-family: \"Instrument Sans\", system-ui, sans-serif; font-size: 66.56px; font-weight: 500; line-height: 1.02; letter-spacing: -0.04em; color: #F5F5F5;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Instrument Sans",
      freeAlternative: "Instrument Sans",
      size: "35.84px",
      weight: "500",
      lineHeight: "38.71px (1.08)",
      tracking: "-1.0752px",
      cssSnippet:
        "font-family: \"Instrument Sans\", system-ui, sans-serif; font-size: 35.84px; font-weight: 500; line-height: 1.08; letter-spacing: -0.03em; color: #F5F5F5;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Instrument Sans",
      freeAlternative: "Instrument Sans",
      size: "16px",
      weight: "500",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Instrument Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5; color: #F5F5F5;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "IBM Plex Mono",
      freeAlternative: "IBM Plex Mono",
      size: "11px",
      weight: "500",
      lineHeight: "13.2px (1.20)",
      tracking: "0.66px",
      cssSnippet:
        "font-family: \"IBM Plex Mono\", monospace; font-size: 11px; font-weight: 500; line-height: 1.2; letter-spacing: 0.06em; text-transform: uppercase;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "微圆角柔白主按钮（Explore Creative）",
      targetEn: "Crisp 3px White Primary CTA",
      radius: "3px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 44px · padding: 0 20px · bg: #F5F5F5",
      cssSnippet:
        "height: 44px; padding: 0 20px; border-radius: 3px; background: #F5F5F5; color: #000000; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "苔绿细框幽灵按钮（Contact Sales）",
      targetEn: "Hairline Pine Ghost Button",
      radius: "3px",
      border: "1px solid rgba(245,245,245,0.30)",
      shadow: "none",
      extra: "height: 44px · padding: 0 20px",
      cssSnippet:
        "height: 44px; padding: 0 20px; border-radius: 3px; background: transparent; border: 1px solid rgba(245,245,245,0.3); color: #F5F5F5;"
    },
    {
      targetZh: "等宽技术分类微标（Robotics）",
      targetEn: "Mono Metadata Micro-Tag",
      radius: "2px",
      border: "1px solid #556659",
      shadow: "none",
      extra: "font-size: 11px · IBM Plex Mono",
      cssSnippet:
        "font-family: \"IBM Plex Mono\", monospace; font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase; border: 1px solid #556659; border-radius: 2px; padding: 3px 6px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "柔白主行动按钮（Explore Creative）",
      targetEn: "Primary White Action CTA",
      restBg: "#F5F5F5",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#FFFFFF",
      hoverBorder: "rgba(255,255,255,0.35)",
      hoverColor: "#07130E",
      transition: "280ms cubic-bezier(0.25, 1, 0.5, 1)",
      cssSnippet:
        ".bfl-cta { background: #F5F5F5; color: #000000; border-radius: 3px; transition: background-color 280ms cubic-bezier(0.25,1,0.5,1); }\n.bfl-cta:hover { background: #FFFFFF; color: #07130E; }"
    },
    {
      targetZh: "细线透明次级按钮（Explore Robotics）",
      targetEn: "Hairline Ghost Secondary Button",
      restBg: "transparent",
      restBorder: "rgba(245,245,245,0.30)",
      restColor: "#F5F5F5",
      hoverBg: "rgba(255,255,255,0.10)",
      hoverBorder: "rgba(255,255,255,0.55)",
      hoverColor: "#FFFFFF",
      transition: "280ms cubic-bezier(0.25, 1, 0.5, 1)",
      cssSnippet:
        ".bfl-ghost { background: transparent; border: 1px solid rgba(245,245,245,0.3); color: #F5F5F5; border-radius: 3px; transition: all 280ms ease; }\n.bfl-ghost:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.55); }"
    }
  ]
};
