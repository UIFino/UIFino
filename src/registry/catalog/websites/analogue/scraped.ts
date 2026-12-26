import type { CatalogScrapedData } from "@/core/design-md";

export const analogueScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "品牌展厅",
      titleEn: "Studio Home",
      path: "/",
      url: "https://www.analogue.co/",
      desktopImg: "/catalog/analogue/pages/home-desktop.webp",
      mobileImg: "/catalog/analogue/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "瑞士四列微型双行顶栏",
          nameEn: "Swiss 4-Column Micro Topbar",
          layoutZh: "四列微字顶栏",
          layoutEn: "4-Col Micro Header",
          noteZh: "78px 极简无框顶栏，左置几何三圆三角标志，中央三组双行微字号入口，右置单像素方框购物袋计数。",
          noteEn: "78px frameless header setting a geometric mark, three 2-line micro-nav columns, and a 1px square bag counter.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.35 },
            mobile: { topPct: 0, heightPct: 1.81 }
          }
        },
        {
          index: "02",
          nameZh: "双世代旗舰主机影棚大片",
          nameEn: "3D & Pocket Studio Stages",
          layoutZh: "双屏影棚主秀",
          layoutEn: "Dual Studio Heroes",
          noteZh: "纯白影棚托起插着 007 卡带的 Analogue 3D 主机，经黑底固件跑马灯切入冷银灰双色 Pocket 底座特写。",
          noteEn: "Stark #FFFFFF Analogue 3D hero separated by a black `3DOS` ticker from the silver-gray Analogue Pocket dock study.",
          bounds: {
            desktop: { topPct: 1.35, heightPct: 37.85 },
            mobile: { topPct: 1.81, heightPct: 34.69 }
          }
        },
        {
          index: "03",
          nameZh: "对角双机与潮流联名掌机",
          nameEn: "Diagonal Split & Supreme",
          layoutZh: "斜切配联名款",
          layoutEn: "Split + Supreme",
          noteZh: "深蓝与纯白对角斜切同屏呈现 Mega Sg+ 与 Super Nt+，下接纯白影棚内红金双色 Supreme 联名掌机。",
          noteEn: "Diagonal dark-navy/white split for Mega Sg+ and Super Nt+, followed by red and gold Supreme × Analogue editions.",
          bounds: {
            desktop: { topPct: 39.2, heightPct: 36.8 },
            mobile: { topPct: 36.5, heightPct: 36.0 }
          }
        },
        {
          index: "04",
          nameZh: "纯黑媒体评分墙与宣言底",
          nameEn: "Black Review Cards & Manifesto",
          layoutZh: "黑底评分宣言",
          layoutEn: "Reviews + Colophon",
          noteZh: "#000000 暗房底横排 WIRED、CNET 四张 1px 描边高分评测卡，下承居中品牌敬畏宣言与极简四列页脚。",
          noteEn: "#000000 gallery of 1px-bordered WIRED/CNET score cards above the preservation manifesto and minimalist footer.",
          bounds: {
            desktop: { topPct: 76.0, heightPct: 24.0 },
            mobile: { topPct: 72.5, heightPct: 27.5 }
          }
        }
      ]
    },
    {
      id: "pocket",
      titleZh: "掌机专著",
      titleEn: "Analogue Pocket",
      path: "/pocket",
      url: "https://www.analogue.co/pocket",
      desktopImg: "/catalog/analogue/pages/pocket-desktop.webp",
      mobileImg: "/catalog/analogue/pages/pocket-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑暗房悬浮微型顶栏",
          nameEn: "Darkroom Micro Header",
          layoutZh: "黑底微字顶栏",
          layoutEn: "Dark Micro Topbar",
          noteZh: "78px 纯黑顶栏隐入暗调微距舞台，仅以高对比纯白微字与几何徽标锚定视线。",
          noteEn: "78px #000000 header receding into the darkroom stage with crisp #FFFFFF micro-typography.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.57 },
            mobile: { topPct: 0, heightPct: 0.55 }
          }
        },
        {
          index: "02",
          nameZh: "黑白双机悬浮与像素微距",
          nameEn: "Monochrome Pair & 615 PPI",
          layoutZh: "双机配屏微距",
          layoutEn: "2 Consoles + LCD",
          noteZh: "黑白双色掌机在暗房中错落悬浮，紧接 615 PPI 翠绿点阵液晶屏微距放大与六张原汁原味显示模式扇面。",
          noteEn: "Floating black/white Pocket duo followed by a macro 615 PPI green subpixel closeup and 6-screen display fan.",
          bounds: {
            desktop: { topPct: 0.57, heightPct: 45.43 },
            mobile: { topPct: 0.55, heightPct: 42.45 }
          }
        },
        {
          index: "03",
          nameZh: "卡带矩阵与四款转接器卡",
          nameEn: "Cartridge Sea & 4 Adapters",
          layoutZh: "卡带海配四格",
          layoutEn: "Carts + 4 Adapters",
          noteZh: "斜向铺满整屏的经典游戏卡带阵列下方，以四列黑底精细针脚特写展示 Game Gear 等四款硬件转接器。",
          noteEn: "Full-bleed isometric sea of classic cartridges above a 4-column pin-connector grid of cartridge adapters.",
          bounds: {
            desktop: { topPct: 46.0, heightPct: 24.5 },
            mobile: { topPct: 43.0, heightPct: 27.5 }
          }
        },
        {
          index: "04",
          nameZh: "底座侧面雕塑像与黑页脚",
          nameEn: "Dock Profile Study & Footer",
          layoutZh: "底座雕塑页脚",
          layoutEn: "Dock Profile + End",
          noteZh: "纯灰影棚立起如建筑雕塑般的底座侧面剪影与三联接口微距图，最终沉入 #000000 纯黑页脚。",
          noteEn: "Architectural side-elevation Dock monolith and 3-port detail triptych closing on the #000000 footer.",
          bounds: {
            desktop: { topPct: 70.5, heightPct: 29.5 },
            mobile: { topPct: 70.5, heightPct: 29.5 }
          }
        }
      ]
    },
    {
      id: "3d",
      titleZh: "四代重塑",
      titleEn: "Analogue 3D",
      path: "/3d",
      url: "https://www.analogue.co/3d",
      desktopImg: "/catalog/analogue/pages/3d-desktop.webp",
      mobileImg: "/catalog/analogue/pages/3d-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗夜旗舰主机悬浮顶栏",
          nameEn: "Nocturnal Console Header",
          layoutZh: "暗夜极简顶栏",
          layoutEn: "Noir Studio Bar",
          noteZh: "78px 暗炭顶栏无缝融入《The Future is here》四手柄孔位主机暗房逆光首屏。",
          noteEn: "78px dark studio topbar opening onto `The Future is here` rim-lit console hero.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.59 },
            mobile: { topPct: 0, heightPct: 0.55 }
          }
        },
        {
          index: "02",
          nameZh: "百分百兼容波浪卡带长卷",
          nameEn: "100% Compatibility & Carts",
          layoutZh: "轮播配卡带浪",
          layoutEn: "Gallery + Carts",
          noteZh: "银灰影棚横滑画廊下方，数十枚原装卡带排成精密骨牌波浪弧线，辅以清洁套盒双栏黑卡。",
          noteEn: "Studio hardware carousel followed by a sweeping domino wave of N64 cartridges and cleaner kit card.",
          bounds: {
            desktop: { topPct: 0.59, heightPct: 35.41 },
            mobile: { topPct: 0.55, heightPct: 33.45 }
          }
        },
        {
          index: "03",
          nameZh: "显像管荧光束与四人同屏",
          nameEn: "4K CRT Beam & 4-Player Halo",
          layoutZh: "荧光束配四柄",
          layoutEn: "CRT Glow + 4 Pads",
          noteZh: "模拟显像管投射出柔和锥形光幕与扫描线分屏滑块，环绕主机摆开四支无线手柄致敬黄金多人时代。",
          noteEn: "Atmospheric CRT light cone, 4-controller multiplayer halo, and interactive 4K phosphor comparison slider.",
          bounds: {
            desktop: { topPct: 36.0, heightPct: 35.5 },
            mobile: { topPct: 34.0, heightPct: 37.5 }
          }
        },
        {
          index: "04",
          nameZh: "接口工程线图与系统页脚",
          nameEn: "Port CAD Diagram & 3DOS Foot",
          layoutZh: "线框图配页脚",
          layoutEn: "CAD Ports + Footer",
          noteZh: "背部接口采用精密白线工程引出标注，经满幅卡带海与客厅线框示意图收束至纯黑页脚。",
          noteEn: "Hairline CAD callouts for rear I/O ports, cartridge grid, and living-room wireframe above the black footer.",
          bounds: {
            desktop: { topPct: 71.5, heightPct: 28.5 },
            mobile: { topPct: 71.5, heightPct: 28.5 }
          }
        }
      ]
    },
    {
      id: "developer",
      titleZh: "芯片开发",
      titleEn: "openFPGA Dev",
      path: "/developer",
      url: "https://www.analogue.co/developer",
      desktopImg: "/catalog/analogue/pages/developer-desktop.webp",
      mobileImg: "/catalog/analogue/pages/developer-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖水泥灰二级开发顶栏",
          nameEn: "Warm Concrete Dev Subnav",
          layoutZh: "双层灰底顶栏",
          layoutEn: "2-Tier Gray Header",
          noteZh: "暖灰画布顶栏下设 `openFPGA`、`Spacewar! History`、`Docs`、`Resources` 四枚细下划线锚点。",
          noteEn: "Warm concrete-gray header with a 4-link `openFPGA` underlined sub-navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.95 },
            mobile: { topPct: 0, heightPct: 1.15 }
          }
        },
        {
          index: "02",
          nameZh: "纯白开发机与历史档案照",
          nameEn: "White Dev Unit & PDP-1 Photo",
          layoutZh: "立机配历史照",
          layoutEn: "Dev Unit + Archive",
          noteZh: "极简水泥台面直立纯白开发机，下接 1962 年 MIT PDP-1《Spacewar!》黑白纪实摄影与暗房实机演示。",
          noteEn: "Standing white Pocket monolith above archival 1962 MIT PDP-1 photography and darkroom `Spacewar!` demo.",
          bounds: {
            desktop: { topPct: 0.95, heightPct: 43.55 },
            mobile: { topPct: 1.15, heightPct: 41.85 }
          }
        },
        {
          index: "03",
          nameZh: "黑金主板微距与双芯参数",
          nameEn: "Gold PCB Macro & Dual-FPGA",
          layoutZh: "主板配参数榜",
          layoutEn: "PCB + Logic Specs",
          noteZh: "纯白底悬浮沉金工艺主板特写，紧接水泥灰横幅居中大字罗列 49K 逻辑单元与多通道同步内存规格。",
          noteEn: "Floating black-and-gold PCB macro followed by centered `49K logic elements` Cyclone V/10 hardware telemetry.",
          bounds: {
            desktop: { topPct: 44.5, heightPct: 24.5 },
            mobile: { topPct: 43.0, heightPct: 26.5 }
          }
        },
        {
          index: "04",
          nameZh: "芯片总线架构图与套件底",
          nameEn: "Bus Architecture & Kit Footer",
          layoutZh: "框图配平铺套",
          layoutEn: "Bus Map + Dev Kit",
          noteZh: "纯黑底绘制精密黑白硬件总线信号框图，下方展示限量开发套件俯拍开箱阵列与黑底页脚。",
          noteEn: "Monochrome hardware bus schematic on #000000 above an overhead developer-kit flatlay and footer.",
          bounds: {
            desktop: { topPct: 69.0, heightPct: 31.0 },
            mobile: { topPct: 69.5, heightPct: 30.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "analogue-sec-01",
      index: "01",
      nameZh: "几何三圆徽标与四列微字顶栏",
      nameEn: "Geometric Mark & 4-Col Micro Bar",
      selector: "<header>",
      bbox: "1440 × 78px (y: 0px)",
      img: "/catalog/analogue/sections/01-header.webp",
      noteZh: "零分割线浅灰顶栏，三组双行 12px 紧凑导航居中分布，最右以 1px 方框数字显示购物袋状态。",
      noteEn: "78px borderless header spacing 12px 2-row navigation columns between the Analogue mark and square cart badge."
    },
    {
      id: "analogue-sec-02",
      index: "02",
      nameZh: "纯白无影棚四代主机微距首屏",
      nameEn: "Seamless White Analogue 3D Hero",
      selector: "<section>",
      bbox: "1440 × 920px (y: 78px)",
      img: "/catalog/analogue/sections/02-section.webp",
      noteZh: "53px -2.6px 超紧字距 `Shipping Now` 标题下，哑光黑主机与经典卡带在无影白底上投出柔和自然接触影。",
      noteEn: "53px `-0.05em` headline above a matte-black Analogue 3D console and cartridges on seamless studio white."
    },
    {
      id: "analogue-sec-03",
      index: "03",
      nameZh: "阳极冷灰双色掌机与底座倒影",
      nameEn: "Anodized Gray Pocket & Dock Study",
      selector: "<section>",
      bbox: "1440 × 920px (y: 1399px)",
      img: "/catalog/analogue/sections/03-section.webp",
      noteZh: "黑底固件跑马灯切入冷银灰渐层画布，黑白两台掌机点亮经典点阵绿屏并倒映在金属台面之上。",
      noteEn: "Black `3DOS V1.7.0` ticker band opening onto a cool aluminum backdrop with black/white Pocket units and table reflections."
    },
    {
      id: "analogue-sec-04",
      index: "04",
      nameZh: "深蓝与纯白对角斜切双主机秀",
      nameEn: "Diagonal Navy-White Console Split",
      selector: "<section>",
      bbox: "1440 × 920px (y: 2720px)",
      img: "/catalog/analogue/sections/04-section.webp",
      noteZh: "锐利对角线将主机一分为二，左侧午夜深蓝衬托世嘉黑卡，右侧纯白衬托超任灰卡，构图极具现代建筑张力。",
      noteEn: "Razor-sharp diagonal split bisecting Mega Sg+ on midnight navy and Super Nt+ on studio white with floating cartridges."
    },
    {
      id: "analogue-sec-05",
      index: "05",
      nameZh: "红金双色潮流联名掌机陈列台",
      nameEn: "Supreme × Analogue Red & Gold Pair",
      selector: "<section>",
      bbox: "1440 × 920px (y: 4040px)",
      img: "/catalog/analogue/sections/05-section.webp",
      noteZh: "极致留白画布中央并立正红与香槟金阳极氧化铝联名掌机，下方仅置一枚 41px 黑底 `Sold Out` 满圆胶囊。",
      noteEn: "Minimalist white vitrine centering anodized red and champagne-gold Supreme Pocket editions above a single black pill."
    },
    {
      id: "analogue-sec-06",
      index: "06",
      nameZh: "纯黑暗房极简四列单线订阅底",
      nameEn: "Pitch-Black 4-Column Hairline Footer",
      selector: "<footer>",
      bbox: "1440 × 420px (y: 5361px)",
      img: "/catalog/analogue/sections/06-footer.webp",
      noteZh: "#000000 底板分四列排印纯白微字导航与仅有 1px 底边线的无框邮箱输入栏。",
      noteEn: "#000000 4-column footer pairing 13px white links with a bottom-ruled `E-Mail / Subscribe` input line."
    }
  ],
  measuredColors: [
    {
      roleZh: "无影棚纯白主展台画布",
      roleEn: "Seamless Cyclorama White",
      cssVar: "--ana-white",
      hex: "#FFFFFF",
      share: "46.2%"
    },
    {
      roleZh: "博物馆暗房纯黑背景底",
      roleEn: "Darkroom Vitrine Pitch Black",
      cssVar: "--ana-black",
      hex: "#000000",
      share: "32.8%"
    },
    {
      roleZh: "阳极氧化铝浅冷灰过渡底",
      roleEn: "Anodized Aluminum Light Gray",
      cssVar: "--ana-silver",
      hex: "#EAEAEA",
      share: "12.4%"
    },
    {
      roleZh: "主机表面炭黑层次卡片色",
      roleEn: "Console Chassis Charcoal",
      cssVar: "--ana-surface",
      hex: "#1A1A1C",
      share: "4.6%"
    },
    {
      roleZh: "评测卡片与参数表细描边灰",
      roleEn: "Review Card Hairline Gray",
      cssVar: "--ana-border",
      hex: "#2B2B2E",
      share: "2.2%"
    },
    {
      roleZh: "次级微字说明中性银灰",
      roleEn: "Technical Caption Muted Gray",
      cssVar: "--ana-muted",
      hex: "#858585",
      share: "1.8%"
    }
  ],
  measuredTypography: [
    {
      level: "Hero H1",
      detectedFamily: "Circular XX",
      freeAlternative: "Plus Jakarta Sans",
      size: "52.9px",
      weight: "500",
      lineHeight: "58.7px (1.11)",
      tracking: "-2.64px (-0.05em)",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", "Inter", sans-serif; font-size: 53px; font-weight: 500; line-height: 1.11; letter-spacing: -0.05em; color: #000000;'
    },
    {
      level: "Chapter H2",
      detectedFamily: "Circular XX",
      freeAlternative: "Plus Jakarta Sans",
      size: "47px",
      weight: "500",
      lineHeight: "47px (1.00)",
      tracking: "-0.04em",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", "Inter", sans-serif; font-size: 47px; font-weight: 500; line-height: 1.0; letter-spacing: -0.04em; color: #FFFFFF;'
    },
    {
      level: "Monograph Body",
      detectedFamily: "Circular XX",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "-0.01em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; letter-spacing: -0.01em; color: #9A9AA0;'
    },
    {
      level: "Micro Nav & Colophon",
      detectedFamily: "Circular XX",
      freeAlternative: "Inter",
      size: "13.2px",
      weight: "400",
      lineHeight: "19.8px (1.50)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 13px; font-weight: 400; line-height: 1.5; color: #FFFFFF;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "无框满圆胶囊购买按钮（Buy Now / Available now）",
      targetEn: "Solid Monochrome Pill CTA",
      radius: "999px",
      border: "none",
      shadow: "none",
      extra: "width: 165px–203px · height: 41px",
      cssSnippet:
        "height: 41px; padding: 0 28px; border-radius: 999px; background: #000000; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "暗房 1px 细框媒体评分方卡（WIRED 9/10）",
      targetEn: "1px Hairline Press Score Card",
      radius: "12px",
      border: "1px solid #2B2B2E",
      shadow: "none",
      extra: "pure #000000 fill · zero gradient",
      cssSnippet:
        "padding: 24px; border-radius: 12px; background: #000000; border: 1px solid #2B2B2E; color: #FFFFFF;"
    },
    {
      targetZh: "右上角单像素正方购物袋徽章",
      targetEn: "1px Square Cart Counter",
      radius: "0px",
      border: "1.5px solid currentColor",
      shadow: "none",
      extra: "width: 22px · height: 24px",
      cssSnippet:
        "width: 22px; height: 24px; border: 1.5px solid currentColor; display: inline-flex; align-items: center; justify-content: center; font-size: 11px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主舞台满圆胶囊按钮（Buy Now）",
      targetEn: "Primary Monochrome Pill CTA",
      restBg: "#000000",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#2B2B2E",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "background-color 180ms ease, opacity 180ms ease",
      cssSnippet:
        ".ana-pill { background: #000000; color: #FFFFFF; border-radius: 999px; transition: background-color 180ms ease; }\n.ana-pill:hover { background: #2B2B2E; }"
    },
    {
      targetZh: "下划线次级探索文字链（Explore now）",
      targetEn: "Underlined Text Trigger",
      restBg: "transparent",
      restBorder: "currentColor",
      restColor: "#000000",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#595959",
      transition: "opacity 160ms ease",
      cssSnippet:
        ".ana-link { text-decoration: underline; text-underline-offset: 4px; transition: opacity 160ms ease; }\n.ana-link:hover { opacity: 0.6; }"
    },
    {
      targetZh: "暗房媒体评测卡片（WIRED / CNET）",
      targetEn: "Press Score Hairline Card",
      restBg: "#000000",
      restBorder: "#2B2B2E",
      restColor: "#FFFFFF",
      hoverBg: "#0F0F10",
      hoverBorder: "#595959",
      hoverColor: "#FFFFFF",
      transition: "border-color 200ms ease, background-color 200ms ease",
      cssSnippet:
        ".ana-review-card { background: #000000; border: 1px solid #2B2B2E; transition: border-color 200ms ease; }\n.ana-review-card:hover { background: #0F0F10; border-color: #595959; }"
    }
  ]
};
