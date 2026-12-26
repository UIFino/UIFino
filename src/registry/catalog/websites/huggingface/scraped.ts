import type { CatalogScrapedData } from "@/core/design-md";

export const huggingfaceScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://huggingface.co/",
      desktopImg: "/catalog/huggingface/pages/home-desktop.webp",
      mobileImg: "/catalog/huggingface/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全局搜索与主导航顶栏",
          nameEn: "Global Search Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 65px，左侧经典黄色 Hugging Face 图标与字标，居中 Ctrl K 全局检索框，右侧频道导航与深色胶囊注册按钮。",
          noteEn: "65px bar combining the iconic yellow HF mark, Ctrl K search input, hub links, and a dark Sign Up pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.09 },
            mobile: { topPct: 0, heightPct: 0.72 }
          }
        },
        {
          index: "02",
          nameZh: "深蓝夜空社区首屏",
          nameEn: "Deep-Navy Community Hero",
          layoutZh: "居中暗首屏",
          layoutEn: "Centered Hero",
          noteZh: "#0B0F19 午夜蓝底配黄色笑脸徽标、48px 粗体白字标题与简洁副标，直白传达开源 AI 社区定位。",
          noteEn: "#0B0F19 midnight hero highlighting the smiling mascot, bold 48px headline, and open-science mission.",
          bounds: {
            desktop: { topPct: 1.09, heightPct: 11.29 },
            mobile: { topPct: 0.72, heightPct: 7.47 }
          }
        },
        {
          index: "03",
          nameZh: "热门模型与数据集排行卡",
          nameEn: "Trending Models & Datasets",
          layoutZh: "三列榜单格",
          layoutEn: "3-Col Trending",
          noteZh: "纯白底以极淡 #F3F4F6 细框高密度排布 Models、Datasets 与 Spaces 实时热度榜单。",
          noteEn: "Crisp 3-column trending feed framed by #F3F4F6 hairlines covering Models, Datasets, and Spaces.",
          bounds: {
            desktop: { topPct: 12.38, heightPct: 18.62 },
            mobile: { topPct: 8.19, heightPct: 23.81 }
          }
        },
        {
          index: "04",
          nameZh: "Spaces 应用画廊与开源栈",
          nameEn: "Spaces Hub & Compute Platform",
          layoutZh: "混合功能格",
          layoutEn: "Hub + Compute",
          noteZh: "彩色渐层应用卡片衔接深色推理算力与协作平台横幅，平衡社区活力与企业级可靠性。",
          noteEn: "Colorful Space showcase cards flowing into dark compute and enterprise collaboration sections.",
          bounds: {
            desktop: { topPct: 31, heightPct: 36 },
            mobile: { topPct: 32, heightPct: 40 }
          }
        },
        {
          index: "05",
          nameZh: "社区数据墙与微笑人群页脚",
          nameEn: "Ecosystem Stats & Emoji Footer",
          layoutZh: "统计加目录",
          layoutEn: "Stats + Footer",
          noteZh: "顶部以标志性黄色抱抱表情群插画收束社区温度，底部紧接简洁四栏站点地图。",
          noteEn: "Playful golden mascot crowd illustration leading into the crisp 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 67, heightPct: 33 },
            mobile: { topPct: 72, heightPct: 28 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://huggingface.co/pricing",
      desktopImg: "/catalog/huggingface/pages/pricing-desktop.webp",
      mobileImg: "/catalog/huggingface/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全局搜索与主导航顶栏",
          nameEn: "Global Search Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 65px，与首页保持完全统一的社区检索与账户入口。",
          noteEn: "65px hub navigation bar consistent across all platform routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.11 },
            mobile: { topPct: 0, heightPct: 0.69 }
          }
        },
        {
          index: "02",
          nameZh: "PRO 与企业协作套餐卡",
          nameEn: "PRO, Team & Enterprise Tiers",
          layoutZh: "三列卡片格",
          layoutEn: "3-Col Tiers",
          noteZh: "清爽纯白底呈现 PRO、Team 与 Enterprise 套餐卡片，零多余渐变边框。",
          noteEn: "Minimal white plan cards distinguishing PRO, Team, and Enterprise capabilities.",
          bounds: {
            desktop: { topPct: 1.11, heightPct: 17.57 },
            mobile: { topPct: 0.69, heightPct: 11.36 }
          }
        },
        {
          index: "03",
          nameZh: "按量 GPU 与推理算力表",
          nameEn: "Volume GPU & Inference Tables",
          layoutZh: "多表分组列",
          layoutEn: "GPU Rate Table",
          noteZh: "以 IBM Plex Mono 等宽数字对齐各类 GPU 实例按小时单价与免费额度。",
          noteEn: "Tabular hardware pricing matrices aligned in IBM Plex Mono across CPU/GPU tiers.",
          bounds: {
            desktop: { topPct: 18.68, heightPct: 74.43 },
            mobile: { topPct: 12.05, heightPct: 77.95 }
          }
        },
        {
          index: "04",
          nameZh: "四栏纯白站点页脚",
          nameEn: "4-Column White Footer",
          layoutZh: "四列目录格",
          layoutEn: "4-Col Footer",
          noteZh: "与首页统一的四栏纯白社区与公司目录。",
          noteEn: "Consistent 4-column white sitemap footer.",
          bounds: {
            desktop: { topPct: 93.11, heightPct: 6.89 },
            mobile: { topPct: 90, heightPct: 10 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://huggingface.co/changelog",
      desktopImg: "/catalog/huggingface/pages/changelog-desktop.webp",
      mobileImg: "/catalog/huggingface/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局搜索与主导航顶栏",
          nameEn: "Global Search Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 65px，跨频道保持一致顶栏导航。",
          noteEn: "65px consistent hub header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.81 },
            mobile: { topPct: 0, heightPct: 1.65 }
          }
        },
        {
          index: "02",
          nameZh: "频道标题与发布流时间线",
          nameEn: "Release Stream Timeline",
          layoutZh: "单栏信息流",
          layoutEn: "Single Stream",
          noteZh: "干净时间轴卡片依次呈现 Hub 权限策略、新模型功能与开发者工具更新。",
          noteEn: "Clean reverse-chronological changelog feed covering platform and API updates.",
          bounds: {
            desktop: { topPct: 1.81, heightPct: 96.41 },
            mobile: { topPct: 1.65, heightPct: 84.13 }
          }
        },
        {
          index: "03",
          nameZh: "精简站点底栏",
          nameEn: "Compact Site Footer",
          layoutZh: "四列目录格",
          layoutEn: "4-Col Footer",
          noteZh: "简洁版权与文档入口收尾。",
          noteEn: "Compact footer linking docs, status, and legal pages.",
          bounds: {
            desktop: { topPct: 98.22, heightPct: 1.78 },
            mobile: { topPct: 85.78, heightPct: 14.22 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://huggingface.co/docs",
      desktopImg: "/catalog/huggingface/pages/docs-desktop.webp",
      mobileImg: "/catalog/huggingface/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局搜索与主导航顶栏",
          nameEn: "Global Search Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 65px，提供文档与开源库快速切换。",
          noteEn: "65px global navbar linking directly to libraries and docs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.87 },
            mobile: { topPct: 0, heightPct: 1.47 }
          }
        },
        {
          index: "02",
          nameZh: "开源库文档分类索引矩阵",
          nameEn: "Library Docs Index Matrix",
          layoutZh: "多列索引格",
          layoutEn: "Docs Index",
          noteZh: "整齐陈列 Transformers、Diffusers、PEFT、Accelerate 等开源框架文档入口。",
          noteEn: "Structured directory indexing Transformers, Diffusers, PEFT, and core ML libraries.",
          bounds: {
            desktop: { topPct: 2.87, heightPct: 94.31 },
            mobile: { topPct: 1.47, heightPct: 85.86 }
          }
        },
        {
          index: "03",
          nameZh: "四栏纯白站点页脚",
          nameEn: "4-Column White Footer",
          layoutZh: "四列目录格",
          layoutEn: "4-Col Footer",
          noteZh: "全站统一的简洁页脚。",
          noteEn: "Unified sitewide white footer.",
          bounds: {
            desktop: { topPct: 97.18, heightPct: 2.82 },
            mobile: { topPct: 87.33, heightPct: 12.67 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "huggingface-sec-01",
      index: "01",
      nameZh: "全局检索社区导航栏",
      nameEn: "Global Search Hub Header",
      selector: "<header>",
      bbox: "1440 × 65px (y: 0px)",
      img: "/catalog/huggingface/sections/01-header.webp",
      noteZh: "实测 65px 顶栏，集成了标志性抱抱脸图标、Ctrl K 搜索框与简洁胶囊注册入口。",
      noteEn: "Measured 65px header featuring the yellow mascot mark, Ctrl K search bar, and dark Sign Up pill."
    },
    {
      id: "huggingface-sec-02",
      index: "02",
      nameZh: "深蓝夜空开源社区首屏",
      nameEn: "Deep-Navy Community Hero",
      selector: "<section>",
      bbox: "1440 × 676px (y: 65px)",
      img: "/catalog/huggingface/sections/02-div.webp",
      noteZh: "#0B0F19 午夜蓝底与黄色表情形成极高辨识度对比，48px 粗体宣言居中呈现。",
      noteEn: "#0B0F19 midnight canvas spotlighting the yellow emblem and crisp 48px centered bold headline."
    },
    {
      id: "huggingface-sec-03",
      index: "03",
      nameZh: "热门模型实时榜单区",
      nameEn: "Trending Models Strip",
      selector: "<section>",
      bbox: "1440 × 226px (y: 741px)",
      img: "/catalog/huggingface/sections/03-div.webp",
      noteZh: "纯白底以极淡 #F3F4F6 边框组织高信息密度模型卡片与下载热度标识。",
      noteEn: "Compact hairline-framed model tiles surfacing live community downloads and likes."
    },
    {
      id: "huggingface-sec-04",
      index: "04",
      nameZh: "算力平台与企业协作暗带",
      nameEn: "Compute & Enterprise Showcase",
      selector: "<section>",
      bbox: "1440 × 778px (y: 2573px)",
      img: "/catalog/huggingface/sections/04-compute.webp",
      noteZh: "以深蓝黑控制台卡片展示 GPU 推理加速与私有模型托管方案。",
      noteEn: "High-contrast dark console showcase highlighting Inference Endpoints and Enterprise Hub."
    },
    {
      id: "huggingface-sec-05",
      index: "05",
      nameZh: "标志表情插画与四栏页脚",
      nameEn: "Mascot Illustration & Footer",
      selector: "<footer>",
      bbox: "1440 × 898px (y: 5088px)",
      img: "/catalog/huggingface/sections/05-footer.webp",
      noteZh: "黄色表情群插画温暖收尾，衔接简洁清晰的四栏社区与公司目录。",
      noteEn: "Warm golden mascot illustration anchored above the crisp 4-column community footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "社区纯白主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--hf-canvas",
      hex: "#FFFFFF",
      share: "88.3%"
    },
    {
      roleZh: "首屏午夜深蓝底",
      roleEn: "Midnight Navy Hero",
      cssVar: "--hf-navy",
      hex: "#0B0F19",
      share: "11.4%"
    },
    {
      roleZh: "主操作深灰黑钮",
      roleEn: "Primary Dark Pill CTA",
      cssVar: "--hf-cta",
      hex: "#101828",
      share: "0.5%"
    },
    {
      roleZh: "标志暖金黄品牌色",
      roleEn: "Iconic Mascot Gold",
      cssVar: "--hf-yellow",
      hex: "#FFD21E",
      share: "0.5%"
    },
    {
      roleZh: "卡片 1px 浅灰边",
      roleEn: "Hairline Gray Border",
      cssVar: "--hf-border",
      hex: "#E5E7EB",
      share: "0.5%"
    },
    {
      roleZh: "活力橙分类强调",
      roleEn: "Category Orange Accent",
      cssVar: "--hf-orange",
      hex: "#FF6900",
      share: "0.5%"
    },
    {
      roleZh: "Spaces 紫罗兰标",
      roleEn: "Spaces Violet Accent",
      cssVar: "--hf-violet",
      hex: "#8E51FF",
      share: "0.5%"
    },
    {
      roleZh: "辅助冷灰说明字",
      roleEn: "Secondary Slate Text",
      cssVar: "--hf-muted",
      hex: "#4A5565",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Source Sans Pro",
      freeAlternative: "Inter",
      size: "48px",
      weight: "700",
      lineHeight: "48px (1.00)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Source Sans Pro",
      freeAlternative: "Inter",
      size: "20px",
      weight: "600",
      lineHeight: "28px (1.40)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 600; line-height: 1.4; color: #000000;"
    },
    {
      level: "Code & Shortcut",
      detectedFamily: "IBM Plex Mono",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 12px; line-height: 1.33; font-variant-numeric: tabular-nums; color: #4A5565;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑全胶囊注册按钮",
      targetEn: "Dark Full-Pill Sign Up CTA",
      radius: "9999px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 30px · padding: 0 12px · bg: #101828",
      cssSnippet:
        "height: 30px; padding: 0 12px; border-radius: 9999px; background: #101828; color: #FFFFFF; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "模型与数据集榜单卡片",
      targetEn: "Model & Dataset Feed Card",
      radius: "8px",
      border: "1px solid #F3F4F6",
      shadow: "none",
      extra: "background: #FFFFFF · high-density rows",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #F3F4F6; border-radius: 8px; padding: 12px;"
    },
    {
      targetZh: "顶栏全局检索输入框",
      targetEn: "Navbar Ctrl K Search Box",
      radius: "8px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "background: #FFFFFF · mono hint badge",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 8px; color: #6A7282;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭黑注册主按钮",
      targetEn: "Dark Sign Up Pill CTA",
      restBg: "#101828",
      restBorder: "#101828",
      restColor: "#FFFFFF",
      hoverBg: "#1F2937",
      hoverBorder: "#1F2937",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".hf-cta { background: #101828; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.hf-cta:hover { background: #1F2937; }"
    },
    {
      targetZh: "暖金黄亮点强调按钮",
      targetEn: "Brand Gold Highlight Action",
      restBg: "#FFD21E",
      restBorder: "#E5B800",
      restColor: "#101828",
      hoverBg: "#FFE055",
      hoverBorder: "#D9AC00",
      hoverColor: "#101828",
      transition: "150ms ease",
      cssSnippet:
        ".hf-gold-btn { background: #FFD21E; color: #101828; border-radius: 8px; transition: background-color 150ms ease; }\n.hf-gold-btn:hover { background: #FFE055; }"
    }
  ]
};
