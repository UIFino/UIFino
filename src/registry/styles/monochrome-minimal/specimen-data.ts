import type { StyleSpecimenUniverse } from "@/core/styles";

export const monochromeMinimalSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "KERN & CAST",
  wallSubtitle: {
    zh: "铸黑字坊 · 零色相黑白灰阶与字体工程组件墙",
    en: "Kern & Cast · Pure Monochrome Type Foundry Kit"
  },
  heroImgLight: "/styles/monochrome-minimal/hero-alabaster-arch.png",
  heroImgDark: "/styles/monochrome-minimal/hero-obsidian-monolith.png",
  heroCardTitle: {
    zh: "Kern Complete 全字族永久买断套装",
    en: "Kern Complete Foundry Master Collection"
  },
  heroCardMeta: {
    zh: "含无衬线、现代衬线与等宽体共 24 款字重 · 附 WOFF2 可变源码",
    en: "Includes Grotesk, Serif & Mono across 24 cuts + WOFF2 variable files"
  },
  heroCardValue: { zh: "¥4,800", en: "$690" },
  displayHeadline: {
    zh: "剥离装饰色相，靠字重与留白建立秩序。",
    en: "Zero color hue; hierarchy forged purely from weight and space."
  },
  bodySample: {
    zh: "铸黑字坊坚持彻底无色相的 #000000 与 #FFFFFF 明暗阶梯：不借一颗彩色圆点抢戏，完全凭字号跨度、灰阶细线与黑白反转实心按钮引导阅读视线。",
    en: "Kern & Cast operates on a strictly achromatic #000000 to #FFFFFF contrast ladder—zero decorative rainbow hues, relying solely on typographic scale and inverted fills."
  },
  quoteSample: {
    zh: "当界面拿掉所有讨巧的彩色糖衣，排版比例与骨骼优劣便在黑白之间一览无余。",
    en: "Strip away decorative color and every proportion, margin, and counterform stands accountable in plain black and white."
  },
  kpis: [
    { label: { zh: "收录字符总量", en: "Total Glyphs" }, value: { zh: "22,430 字", en: "22,430" } },
    { label: { zh: "手工字偶距对", en: "Kerning Pairs" }, value: { zh: "4,800 对", en: "4,800" } },
    { label: { zh: "单字族起售价", en: "Single Family" }, value: { zh: "¥1,800", en: "$260" } }
  ],
  primaryCta: { zh: "下载试用字库", en: "Download Trial" },
  secondaryCta: { zh: "查看字符全表", en: "Inspect Glyphs" },
  dangerCta: { zh: "吊销旧版证书", en: "Revoke Seat Key" },
  searchPlaceholder: {
    zh: "检索字族名称、Unicode 编码、语种覆盖或授权类型…",
    en: "Search typeface family, Unicode point, script, or license…"
  },
  textareaPlaceholder: {
    zh: "在此粘贴您的品牌标题或长文段落，测试中西文混排灰度均匀度…",
    en: "Paste your headline or paragraph copy to test bilingual grayscale density…"
  },
  inputLabel: { zh: "企业商业授权证书编号", en: "Commercial License Certificate ID" },
  inputDefaultValue: "KC-2026-8840",
  inputValidText: { zh: "永久买断授权有效 · 支持全站子集内嵌", en: "Perpetual license active · Uncapped web embedding" },
  inputInvalidText: { zh: "未查到该证书号（格式如 KC-2026-8840）", en: "Certificate not found (e.g. KC-2026-8840)" },
  selectLabel: { zh: "目标交付字体文件格式", en: "Font Delivery Format" },
  selectOptions: [
    { zh: "WOFF2 可变字体单文件 · 网页极速加载", en: "WOFF2 Variable Single File · Web Optimized" },
    { zh: "OTF 静态全字重套装 · 印刷与出版排版", en: "OTF Static Master Cuts · Print & Editorial" },
    { zh: "TTF 屏幕点阵微调版 · 客户端界面内嵌", en: "TTF Screen-Hinted Cuts · Native App UI" }
  ],
  sliderLabel: { zh: "屏显可变字重轴刻度", en: "Variable Weight Axis" },
  sliderUnit: { zh: " %", en: " %" },
  stepperLabel: { zh: "设计师席位授权规模", en: "Studio Seats" },
  switches: [
    { zh: "默认启用等宽制表数字（tnum）对齐财务列", en: "Enable tabular numerals (tnum) by default" },
    { zh: "开启中西文混排盘古四分之一字宽自动留白", en: "Auto-insert quarter-em CJK/Latin optical spacing" }
  ],
  checkboxes: [
    { zh: "同步下载 PDF 印刷级纸质字体样张手册", en: "Include printable A4 specimen booklet PDF" },
    { zh: "包含西里尔文、希腊文与国际音标扩展字符集", en: "Include Cyrillic, Greek & IPA phonetic extensions" }
  ],
  radioOptions: [
    {
      title: { zh: "独立设计室永久授权（1–5 席）", en: "Boutique Studio License (1–5 Seats)" },
      meta: { zh: "¥1,800 · 一次买断无年费续订", en: "$260 · One-time perpetual license" }
    },
    {
      title: { zh: "全渠道商业买断套装（不限席位）", en: "Enterprise All-Media Buyout" },
      meta: { zh: "¥9,600 · 覆盖桌面、网页与全球客户端", en: "$1,380 · Unlimited desktop, web & app seats" }
    }
  ],
  tabs: [
    {
      label: { zh: "光学墨阱", en: "Ink Traps" },
      summary: {
        zh: "在锐角交汇处内缩微米级负空间，无论新闻纸胶印还是低分屏小字均保持干净利落。",
        en: "Micro-sculpted interior corners prevent dark ink pooling in print and subpixel blur on screens."
      }
    },
    {
      label: { zh: "无级可变", en: "Variable VF" },
      summary: {
        zh: "单个 48KB WOFF2 文件连续覆盖 100 至 900 字重，深色模式下可自动微减 18 单位字重防晕光。",
        en: "One 48KB WOFF2 file spans weights 100–900 continuously, allowing -18 optical weight compensation on dark mode."
      }
    },
    {
      label: { zh: "买断协议", en: "Perpetual EULA" },
      summary: {
        zh: "拒绝按月统计网站流量的繁琐计费，所有商业字库均采用透明一次性席位买断制。",
        en: "Zero traffic-metering scripts or recurring subscriptions—pay once and self-host forever."
      }
    }
  ],
  breadcrumbs: [
    { zh: "铸黑字坊", en: "Kern & Cast" },
    { zh: "商业字库", en: "Catalog" },
    { zh: "Kern Grotesk VF", en: "Kern Grotesk VF" }
  ],
  commandItems: [
    { label: { zh: "切换纯黑反转画布检验暗底字重膨胀", en: "Invert Canvas to Test Halation Weight" }, shortcut: "⌘I" },
    { label: { zh: "打包下载全套试用版字库文件（ZIP）", en: "Download Complete Trial Font Pack (ZIP)" }, shortcut: "⌘D" },
    { label: { zh: "复制 CSS @font-face 自托管声明代码", en: "Copy Self-Hosted @font-face Snippet" }, shortcut: "⌘C" }
  ],
  alerts: {
    info: {
      zh: "Kern Grotesk v4.2 现已补齐越南文声调符号与全部货币符号等宽对齐。",
      en: "Kern Grotesk v4.2 adds full Vietnamese diacritics and tabular currency symbols."
    },
    success: {
      zh: "已生成您的五席位商业授权书与 WOFF2/OTF 字库下载包。",
      en: "Your 5-seat perpetual license certificate and WOFF2/OTF archive are ready."
    },
    warning: {
      zh: "试用版字库仅包含常用三千汉字与基础拉丁字母，正式商业发布请切换完整包。",
      en: "Trial cuts include basic ASCII and 3,000 core CJK glyphs for layout testing only."
    },
    error: {
      zh: "检测到子集裁剪参数移除了必要标点表，已自动恢复基础排版度量表。",
      en: "Subset config stripped required GPOS kerning tables—restored safe defaults."
    }
  },
  toastTitle: { zh: "试用字库包已开始下载", en: "Trial Pack Downloading" },
  toastDesc: {
    zh: "内含桌面测试字库与网页可变字体示例代码。",
    en: "Contains desktop evaluation cuts and variable CSS starter snippets."
  },
  progressLabel: { zh: "国标通用规范汉字表（8,105 字）精修完成度", en: "Extended CJK Character Set Completion" },
  progressValue: 92,
  filterChips: [
    { zh: "无衬线体", en: "Grotesk" },
    { zh: "可变字重", en: "Variable" },
    { zh: "等宽数字", en: "Tabular" },
    { zh: "买断授权", en: "Perpetual" }
  ],
  statusTags: [
    { zh: "v4.2 正式版", en: "v4.2 Stable" },
    { zh: "含可变轴", en: "VF Ready" },
    { zh: "免流量统计", en: "No Tracking" }
  ],
  avatars: ["KC", "ZH", "SH", "AT"],
  tableHeaders: {
    code: { zh: "字族代号", en: "CODE" },
    item: { zh: "字体家族名称", en: "TYPEFACE FAMILY" },
    group: { zh: "字重与轴向", en: "AXES" },
    status: { zh: "发布状态", en: "RELEASE" },
    metric: { zh: "字符数", en: "GLYPHS" }
  },
  tableRows: [
    {
      code: "KG-VF",
      name: { zh: "Kern Grotesk 无衬线可变体", en: "Kern Grotesk Variable" },
      category: { zh: "wght 100–900", en: "wght 100–900" },
      status: "active",
      statusLabel: { zh: "现货授权", en: "Available" },
      metric: { zh: "9,420 字", en: "9,420" }
    },
    {
      code: "KD-SR",
      name: { zh: "Kern Display 现代高对比衬线", en: "Kern Display Serif" },
      category: { zh: "wght + opsz", en: "wght + opsz" },
      status: "active",
      statusLabel: { zh: "现货授权", en: "Available" },
      metric: { zh: "8,160 字", en: "8,160" }
    },
    {
      code: "KT-MN",
      name: { zh: "Kern Tabular 工程代码等宽体", en: "Kern Tabular Mono" },
      category: { zh: "wght 300–700", en: "wght 300–700" },
      status: "active",
      statusLabel: { zh: "现货授权", en: "Available" },
      metric: { zh: "4,850 字", en: "4,850" }
    },
    {
      code: "KS-CJK",
      name: { zh: "Kern Song 铸宋屏显正文家族", en: "Kern Song CJK Text" },
      category: { zh: "wght 300–800", en: "wght 300–800" },
      status: "warning",
      statusLabel: { zh: "公测预览", en: "Public Beta" },
      metric: { zh: "8,105 字", en: "8,105" }
    }
  ],
  dialogTitle: { zh: "签发「Kern 全字族」五席位永久授权？", en: "Issue 5-seat perpetual Kern Complete license?" },
  dialogBody: {
    zh: "一次买断即可获得全部 OTF、TTF 与 WOFF2 可变字体源码，终身免费接收后续字符扩充更新。",
    en: "One-time purchase unlocks all OTF, TTF, and WOFF2 variable masters with lifetime glyph updates."
  },
  dialogConfirm: { zh: "确认签发 · ¥4,800", en: "Issue License · $690" },
  tooltipTrigger: { zh: "暗底字重补偿", en: "Optical Grade" },
  tooltipContent: {
    zh: "黑底白字易产生视觉光晕膨胀，微减字重可还原等同白底黑字的笔画粗细",
    en: "White-on-black text appears optically heavier; subtle weight reduction restores crisp strokes"
  },
  calendarMonth: { zh: "2026年12月 · 字坊发版排期", en: "Dec 2026 · Foundry Release Schedule" },
  accordionItems: [
    {
      title: {
        zh: "为什么极简黑白风格坚持完全去除彩色品牌点缀色？",
        en: "Why eliminate all chromatic accent colors in Monochrome Minimal?"
      },
      body: {
        zh: "彻底剥离色相干扰后，用户视线自然聚焦于字重对比、留白比例与实心反转主按钮，营造冷静隽永的建筑感。",
        en: "Removing hue forces every layout decision onto pure proportion, weight contrast, and inverted solid actions."
      }
    },
    {
      title: {
        zh: "网页自托管字体是否需要嵌入第三方统计脚本？",
        en: "Does self-hosting require external tracking scripts or pageview caps?"
      },
      body: {
        zh: "完全不需要。所有 WOFF2 字体文件直接托管于您自己的服务器，零外部请求且不限访问流量。",
        en: "Never. Host WOFF2 files directly on your own CDN with zero external pings and unlimited traffic."
      }
    },
    {
      title: {
        zh: "下载试用包后可以用于向客户提案演示吗？",
        en: "Can we use the free trial font package in client pitch decks?"
      },
      body: {
        zh: "完全允许用于内部设计探索、高校学生作业与商业比稿提案，正式上线发布前补购对应席位即可。",
        en: "Yes—trial cuts are free for internal prototypes, academic work, and client pitch presentations."
      }
    }
  ]
};
