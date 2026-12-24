import type { CatalogScrapedData } from "@/core/design-md";
export const openSourceDesignScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth:
    "864px desktop main measure, 358px on a 390px phone; 1120px desktop masthead and footer",
  pages: [
    {
      id: "home",
      titleZh: "品牌标志与使用规范",
      titleEn: "Identity and brand assets",
      path: "/brand/",
      url: "https://opensourcedesign.net/brand/",
      desktopImg: "/catalog/open-source-design/pages/home-desktop.jpg",
      mobileImg: "/catalog/open-source-design/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "网站顶栏",
          nameEn: "Site navigation",
          layoutZh: "横栏入口",
          layoutEn: "Global bar",
          noteZh: "桌面高度 61px，手机 63px，以原生 Menu 取代并列入口。",
          noteEn:
            "The desktop bar is 61px; a 63px mobile bar replaces the full links with the Menu button.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.6667
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.0013
            }
          }
        },
        {
          index: "02",
          nameZh: "品牌指南开篇",
          nameEn: "Identity opening",
          layoutZh: "正文引导",
          layoutEn: "Title and intro",
          noteZh: "36px/40px 标题在手机缩为 30px/36px，说明铺陈而非促销大图。",
          noteEn:
            "The 36px/40px title shrinks to 30px/36px on mobile; prose introduces the identity guide.",
          bounds: {
            desktop: {
              topPct: 1.6667,
              heightPct: 8.9207
            },
            mobile: {
              topPct: 1.0013,
              heightPct: 6.544
            }
          }
        },
        {
          index: "03",
          nameZh: "使用规范与许可",
          nameEn: "Use and license",
          layoutZh: "规则列表",
          layoutEn: "Usage rules",
          noteZh: "图标须保留空间、颜色、比例和官方反色版本；品牌资产 CC BY4。",
          noteEn:
            "Rules cover clear space, color, proportion and the supplied inverted variants; the brand assets are CC BY 4.0.",
          bounds: {
            desktop: {
              topPct: 10.5874,
              heightPct: 14.9713
            },
            mobile: {
              topPct: 7.5453,
              heightPct: 11.3787
            }
          }
        },
        {
          index: "04",
          nameZh: "原版双态图标",
          nameEn: "Primary mark pair",
          layoutZh: "双态样卡",
          layoutEn: "Paired panels",
          noteZh: "同一标志在浅白和深色容器中并列，手机纵向阅读。",
          noteEn:
            "Original black and inverted white variants sit on opposite backgrounds and stack on phones.",
          bounds: {
            desktop: {
              topPct: 25.5587,
              heightPct: 10.8129
            },
            mobile: {
              topPct: 18.924,
              heightPct: 10.6127
            }
          }
        },
        {
          index: "05",
          nameZh: "字标组合",
          nameEn: "Wordmark lockup",
          layoutZh: "字标双态",
          layoutEn: "Wordmark pair",
          noteZh: "完整字标与图形仍使用真实官方版本，保持下载按钮分开。",
          noteEn:
            "The full wordmark and graphic retain their source variants with separate file links.",
          bounds: {
            desktop: {
              topPct: 36.3716,
              heightPct: 10.8128
            },
            mobile: {
              topPct: 29.5367,
              heightPct: 10.6127
            }
          }
        },
        {
          index: "06",
          nameZh: "窄版字标",
          nameEn: "Narrow lockup",
          layoutZh: "横版对照",
          layoutEn: "Narrow pair",
          noteZh: "横向短版适用导航，它不是把长版本任意压缩出来的。",
          noteEn:
            "The narrow mark fits banners and navigation; it is not a stretched full wordmark.",
          bounds: {
            desktop: {
              topPct: 47.1844,
              heightPct: 9.9386
            },
            mobile: {
              topPct: 40.1494,
              heightPct: 9.5955
            }
          }
        },
        {
          index: "07",
          nameZh: "安全留白",
          nameEn: "Safe area",
          layoutZh: "留白对照",
          layoutEn: "Clear-area pair",
          noteZh: "原版 SVG 把正确留白放在画布本身，图鉴识别标志选用这对文件。",
          noteEn:
            "The supplied safe-area SVGs include padding in their original viewBox. UIFino uses this exact pair.",
          bounds: {
            desktop: {
              topPct: 57.123,
              heightPct: 10.8128
            },
            mobile: {
              topPct: 49.7449,
              heightPct: 10.6127
            }
          }
        },
        {
          index: "08",
          nameZh: "活动物料",
          nameEn: "Event materials",
          layoutZh: "三种物料",
          layoutEn: "Three formats",
          noteZh:
            "海报、项目名片和贴纸是三种官方模板，名片仅项目名、网址和招募说明，无私人联系方式。",
          noteEn:
            "Poster, project business card and sticker are three official templates; the displayed card has project-level messaging and no personal contact information.",
          bounds: {
            desktop: {
              topPct: 67.9358,
              heightPct: 15.415
            },
            mobile: {
              topPct: 60.3576,
              heightPct: 21.2293
            }
          }
        },
        {
          index: "09",
          nameZh: "源文件入口",
          nameEn: "Source bundle",
          layoutZh: "源仓入口",
          layoutEn: "Repository link",
          noteZh: "统一的原仓入口放在所有下载示例之后，不触发下载。",
          noteEn:
            "The source repository link follows the example file links; no download is triggered.",
          bounds: {
            desktop: {
              topPct: 83.3508,
              heightPct: 5.7855
            },
            mobile: {
              topPct: 81.5869,
              heightPct: 3.3456
            }
          }
        },
        {
          index: "10",
          nameZh: "公共页脚",
          nameEn: "Site footer",
          layoutZh: "分组索引",
          layoutEn: "Link groups",
          noteZh: "桌面四组并列，手机纵向排列；最下方独立列版权及许可。",
          noteEn:
            "Four groups span desktop and stack on a phone; the copyright and license remain below.",
          bounds: {
            desktop: {
              topPct: 89.1363,
              heightPct: 10.8637
            },
            mobile: {
              topPct: 84.9325,
              heightPct: 15.0675
            }
          }
        }
      ]
    },
    {
      id: "jobs",
      titleZh: "UX 与设计研究职位",
      titleEn: "UX & research jobs",
      path: "/jobs/?cat=ux-research",
      url: "https://opensourcedesign.net/jobs/?cat=ux-research",
      desktopImg: "/catalog/open-source-design/pages/jobs-desktop.jpg",
      mobileImg: "/catalog/open-source-design/pages/jobs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "网站顶栏",
          nameEn: "Site navigation",
          layoutZh: "横栏入口",
          layoutEn: "Global bar",
          noteZh: "桌面高度 61px，手机 63px，以原生 Menu 取代并列入口。",
          noteEn:
            "The desktop bar is 61px; a 63px mobile bar replaces the full links with the Menu button.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.8438
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.8879
            }
          }
        },
        {
          index: "02",
          nameZh: "职位列表开篇",
          nameEn: "Jobs introduction",
          layoutZh: "标题与入口",
          layoutEn: "Title and actions",
          noteZh: "标题和发布职位入口先于筛选；手机将发布入口移到介绍下方。",
          noteEn:
            "The title and post link precede filters; the post link drops under the introduction on mobile.",
          bounds: {
            desktop: {
              topPct: 2.8438,
              heightPct: 12.3077
            },
            mobile: {
              topPct: 1.8879,
              heightPct: 10.0689
            }
          }
        },
        {
          index: "03",
          nameZh: "职位筛选",
          nameEn: "Job filters",
          layoutZh: "条件与检索",
          layoutEn: "Search and pills",
          noteZh: "补偿选项和岗位类型之间保留搜索与 Clear。UX & research 设为选中，结果数为五。",
          noteEn:
            "Compensation and category controls wrap around search and Clear. UX & research is selected with five matches.",
          bounds: {
            desktop: {
              topPct: 15.1515,
              heightPct: 12.3893
            },
            mobile: {
              topPct: 11.9568,
              heightPct: 12.1891
            }
          }
        },
        {
          index: "04",
          nameZh: "五项职位摘要",
          nameEn: "Five job summaries",
          layoutZh: "逐条记录",
          layoutEn: "Job rows",
          noteZh: "五项真实职位按来源顺序排列，组织、标签和状态仍与原文同行；没有采详细申请页。",
          noteEn:
            "Five real summaries stay in source order with organization and status tags intact. No individual application page is included.",
          bounds: {
            desktop: {
              topPct: 27.5408,
              heightPct: 43.2284
            },
            mobile: {
              topPct: 24.1459,
              heightPct: 39.152
            }
          }
        },
        {
          index: "05",
          nameZh: "归档与方法",
          nameEn: "Archive and method",
          layoutZh: "尾部说明",
          layoutEn: "Archive links",
          noteZh: "归档原则及另一种发布方式以低权重文本置于列表之后。",
          noteEn: "Archive policy and another posting method sit below the list in quieter text.",
          bounds: {
            desktop: {
              topPct: 70.7692,
              heightPct: 10.676
            },
            mobile: {
              topPct: 63.2979,
              heightPct: 8.3008
            }
          }
        },
        {
          index: "06",
          nameZh: "公共页脚",
          nameEn: "Site footer",
          layoutZh: "分组索引",
          layoutEn: "Link groups",
          noteZh: "桌面四组并列，手机纵向排列；最下方独立列版权及许可。",
          noteEn:
            "Four groups span desktop and stack on a phone; the copyright and license remain below.",
          bounds: {
            desktop: {
              topPct: 81.4452,
              heightPct: 18.5548
            },
            mobile: {
              topPct: 71.5987,
              heightPct: 28.4013
            }
          }
        }
      ]
    },
    {
      id: "resources",
      titleZh: "设计工具资源目录",
      titleEn: "Design tools directory",
      path: "/resources/links/?cat=tools",
      url: "https://opensourcedesign.net/resources/links/?cat=tools",
      desktopImg: "/catalog/open-source-design/pages/resources-desktop.jpg",
      mobileImg: "/catalog/open-source-design/pages/resources-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "网站顶栏",
          nameEn: "Site navigation",
          layoutZh: "横栏入口",
          layoutEn: "Global bar",
          noteZh: "桌面高度 61px，手机 63px，以原生 Menu 取代并列入口。",
          noteEn:
            "The desktop bar is 61px; a 63px mobile bar replaces the full links with the Menu button.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 3.2778
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.1084
            }
          }
        },
        {
          index: "02",
          nameZh: "资源目录开篇",
          nameEn: "Directory introduction",
          layoutZh: "引导正文",
          layoutEn: "Title and intro",
          noteZh: "原站资源类别、社区署名和推荐入口之后给出使用说明；不下载任何外链素材。",
          noteEn:
            "Resource context and community attribution introduce the list without visiting or downloading external assets.",
          bounds: {
            desktop: {
              topPct: 3.2778,
              heightPct: 26.1419
            },
            mobile: {
              topPct: 2.1084,
              heightPct: 20.072
            }
          }
        },
        {
          index: "03",
          nameZh: "资源筛选",
          nameEn: "Resource filters",
          layoutZh: "分类与搜索",
          layoutEn: "Search and chips",
          noteZh: "全部 136 条的类别计数中选中 Design tools，明确显示 18 条结果。",
          noteEn:
            "From the full list of 136 resources, selecting Design tools produces eighteen matches.",
          bounds: {
            desktop: {
              topPct: 29.4197,
              heightPct: 15.5427
            },
            mobile: {
              topPct: 22.1804,
              heightPct: 13.9725
            }
          }
        },
        {
          index: "04",
          nameZh: "设计工具索引",
          nameEn: "Design tool references",
          layoutZh: "双端链接列",
          layoutEn: "Resource columns",
          noteZh: "桌面两栏每列宽 412px，手机名单改为单列。作品不离开原来源引用语境。",
          noteEn:
            "Two 412px columns become a single phone list. Items are links and editorial descriptions, not copied works.",
          bounds: {
            desktop: {
              topPct: 44.9624,
              heightPct: 33.6244
            },
            mobile: {
              topPct: 36.1529,
              heightPct: 32.1286
            }
          }
        },
        {
          index: "05",
          nameZh: "公共页脚",
          nameEn: "Site footer",
          layoutZh: "分组索引",
          layoutEn: "Link groups",
          noteZh: "桌面四组并列，手机纵向排列；最下方独立列版权及许可。",
          noteEn:
            "Four groups span desktop and stack on a phone; the copyright and license remain below.",
          bounds: {
            desktop: {
              topPct: 78.5868,
              heightPct: 21.4132
            },
            mobile: {
              topPct: 68.2815,
              heightPct: 31.7185
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "primary",
      index: "01",
      nameZh: "主标志对照",
      nameEn: "Primary mark pair",
      selector: "/brand/ · CSS y=935–1331",
      bbox: "1440 × 396px",
      img: "/catalog/open-source-design/sections/01-primary.jpg",
      noteZh: "同一标志在浅白和深色容器中并列，手机纵向阅读。",
      noteEn:
        "Original black and inverted white variants sit on opposite backgrounds and stack on phones."
    },
    {
      id: "clear-area",
      index: "02",
      nameZh: "安全留白",
      nameEn: "Clear-area pair",
      selector: "/brand/ · CSS y=2091–2486",
      bbox: "1440 × 395px",
      img: "/catalog/open-source-design/sections/02-clear-area.jpg",
      noteZh: "原版 SVG 把正确留白放在画布本身，图鉴识别标志选用这对文件。",
      noteEn:
        "The supplied safe-area SVGs include padding in their original viewBox. UIFino uses this exact pair."
    },
    {
      id: "promo",
      index: "03",
      nameZh: "官方活动物料",
      nameEn: "Event materials",
      selector: "/brand/ · CSS y=2486–3051",
      bbox: "1440 × 565px",
      img: "/catalog/open-source-design/sections/03-promo.jpg",
      noteZh: "海报、项目名片和贴纸是三种官方模板，名片仅项目名、网址和招募说明，无私人联系方式。",
      noteEn:
        "Poster, project business card and sticker are three official templates; the displayed card has project-level messaging and no personal contact information."
    },
    {
      id: "job-filters",
      index: "04",
      nameZh: "职位筛选",
      nameEn: "Job filters",
      selector: "/jobs/?cat=ux-research · CSS y=325–591",
      bbox: "1440 × 266px",
      img: "/catalog/open-source-design/sections/04-job-filters.jpg",
      noteZh: "补偿选项和岗位类型之间保留搜索与 Clear。UX & research 设为选中，结果数为五。",
      noteEn:
        "Compensation and category controls wrap around search and Clear. UX & research is selected with five matches."
    },
    {
      id: "tool-directory",
      index: "05",
      nameZh: "资源目录",
      nameEn: "Resource directory",
      selector: "/resources/links/?cat=tools · CSS y=548–1462",
      bbox: "1440 × 914px",
      img: "/catalog/open-source-design/sections/05-tool-directory.jpg",
      noteZh: "桌面两栏每列宽 412px，手机名单改为单列。作品不离开原来源引用语境。",
      noteEn:
        "Two 412px columns become a single phone list. Items are links and editorial descriptions, not copied works."
    }
  ],
  measuredColors: [
    {
      roleZh: "淡灰画布",
      roleEn: "Page canvas",
      cssVar: "UIFino alias (measured): page-canvas",
      hex: "#F8FAFC",
      share: "76.4555%"
    },
    {
      roleZh: "标志白底",
      roleEn: "Light mark panel",
      cssVar: "UIFino alias (measured): light-mark-panel",
      hex: "#FFFFFF",
      share: "9.2390%"
    },
    {
      roleZh: "深色标板",
      roleEn: "Dark mark panel",
      cssVar: "UIFino alias (measured): dark-mark-panel",
      hex: "#0F172B",
      share: "8.4978%"
    },
    {
      roleZh: "正文墨色",
      roleEn: "Body copy",
      cssVar: "UIFino alias (measured): body-copy",
      hex: "#314158",
      share: "0.6769%"
    },
    {
      roleZh: "辅助文字",
      roleEn: "Muted copy",
      cssVar: "UIFino alias (measured): muted-copy",
      hex: "#45556C",
      share: "0.1927%"
    },
    {
      roleZh: "分隔线",
      roleEn: "Dividers",
      cssVar: "UIFino alias (measured): dividers",
      hex: "#E2E8F0",
      share: "0.3787%"
    },
    {
      roleZh: "志愿标签",
      roleEn: "Volunteer badge",
      cssVar: "UIFino alias (measured): volunteer-badge",
      hex: "#EDE9FE",
      share: "0.0000%"
    },
    {
      roleZh: "过期提示",
      roleEn: "Stale-post badge",
      cssVar: "UIFino alias (measured): stale-post-badge",
      hex: "#FEF3C6",
      share: "0.0000%"
    }
  ],
  measuredTypography: [
    {
      level: "Desktop title",
      detectedFamily: "InterVariable",
      freeAlternative: "Inter",
      size: "36px",
      weight: "700",
      lineHeight: "40px",
      tracking: "-0.9px",
      cssSnippet: "font: 700 36px/40px 'InterVariable';"
    },
    {
      level: "Phone title",
      detectedFamily: "InterVariable",
      freeAlternative: "Inter",
      size: "30px",
      weight: "700",
      lineHeight: "36px",
      tracking: "-0.75px",
      cssSnippet: "font: 700 30px/36px 'InterVariable';"
    },
    {
      level: "Guide heading",
      detectedFamily: "InterVariable",
      freeAlternative: "Inter",
      size: "24px",
      weight: "600",
      lineHeight: "31.9999px",
      tracking: "normal",
      cssSnippet: "font: 600 24px/31.9999px 'InterVariable';"
    },
    {
      level: "Reading copy",
      detectedFamily: "InterVariable",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/28px 'InterVariable';"
    },
    {
      level: "Filter chip",
      detectedFamily: "InterVariable",
      freeAlternative: "Inter",
      size: "13px",
      weight: "500",
      lineHeight: "19.5px",
      tracking: "normal",
      cssSnippet: "font: 500 13px/19.5px 'InterVariable';"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "网站顶栏",
      targetEn: "Global bar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "1440 × 61 CSS px; padding 0px",
      cssSnippet: "border-radius: 0px; padding: 0px;"
    },
    {
      targetZh: "职位搜索",
      targetEn: "Job search",
      radius: "8px",
      border: "1px solid oklch(0.869 0.022 252.894)",
      shadow: "none",
      extra: "288 × 42 CSS px; padding 10px 16px",
      cssSnippet: "border-radius: 8px; padding: 10px 16px;"
    },
    {
      targetZh: "补偿条件",
      targetEn: "Compensation chip",
      radius: "9999px (visual pill equivalent; source computed 3.35544e+07px)",
      border: "1px solid oklch(0.208 0.042 265.755)",
      shadow: "none",
      extra: "66 × 33.5 CSS px; padding 6px 12px",
      cssSnippet: "border-radius: 3.35544e+07px; padding: 6px 12px;"
    },
    {
      targetZh: "资源搜索",
      targetEn: "Resource search",
      radius: "8px",
      border: "1px solid oklch(0.869 0.022 252.894)",
      shadow: "none",
      extra: "369 × 42 CSS px; padding 10px 16px",
      cssSnippet: "border-radius: 8px; padding: 10px 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "文件格式入口",
      targetEn: "Format link",
      restBg: "rgb(255, 255, 255)",
      restBorder: "oklch(0.869 0.022 252.894)",
      restColor: "oklch(0.372 0.044 257.287)",
      hoverBg: "oklch(0.968 0.007 247.896)",
      hoverBorder: "oklch(0.869 0.022 252.894)",
      hoverColor: "oklch(0.372 0.044 257.287)",
      transition:
        "color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), translate 0.15s cubic-bezier(0.4, 0, 0.2, 1), scale 0.15s cubic-bezier(0.4, 0, 0.2, 1), rotate 0.15s cubic-bezier(0.4, 0, 0.2, 1), filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), -webkit-backdrop-filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), backdrop-filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), display 0.15s cubic-bezier(0.4, 0, 0.2, 1), content-visibility 0.15s cubic-bezier(0.4, 0, 0.2, 1), overlay 0.15s cubic-bezier(0.4, 0, 0.2, 1), pointer-events 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        'main a[href="/images/brand/opensourcedesign-logo.svg"]:hover { color: oklch(0.372 0.044 257.287); background-color: oklch(0.968 0.007 247.896); border-color: oklch(0.869 0.022 252.894); }'
    },
    {
      targetZh: "未选补偿条件",
      targetEn: "Inactive compensation filter",
      restBg: "rgb(255, 255, 255)",
      restBorder: "oklch(0.929 0.013 255.508)",
      restColor: "oklch(0.372 0.044 257.287)",
      hoverBg: "rgb(255, 255, 255)",
      hoverBorder: "oklch(0.704 0.04 256.788)",
      hoverColor: "oklch(0.372 0.044 257.287)",
      transition:
        "color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        "button[data-comp=paid]:hover { color: oklch(0.372 0.044 257.287); background-color: rgb(255, 255, 255); border-color: oklch(0.704 0.04 256.788); }"
    }
  ]
};
