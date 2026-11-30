import type { StyleSpecimenUniverse } from "@/core/styles";

export const bentoModularSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "LUMINA M1",
  wallSubtitle: {
    zh: "卢米纳光学 · 全画幅旁轴与模块便当组件墙",
    en: "Lumina Optik · Modular Camera & Bento Kit"
  },
  heroImgLight: "/styles/bento-modular/hero-lumina-body.png",
  heroImgDark: "/styles/bento-modular/hero-lumina-body.png",
  heroCardTitle: {
    zh: "LUMINA M1 全画幅模块化旁轴机身",
    en: "LUMINA M1 Full-Frame Rangefinder Body"
  },
  heroCardMeta: {
    zh: "6140 万像素背照式传感器 · 整块钛铝合金铣削 · 内置 256GB 闪存",
    en: "61.4MP BSI CMOS · Unibody CNC titanium · 256GB internal NVMe"
  },
  heroCardValue: { zh: "¥24,800", en: "$3,490" },
  displayHeadline: {
    zh: "外圆内方的同心分格秩序，让每项硬核参数各司其职。",
    en: "Concentric modular cells built to spotlight every hardware metric."
  },
  bodySample: {
    zh: "卢米纳 M1 机身与界面遵循同一套几何工程语言：外层 16px 分格容器配内层 10px 同心控件圆角，每格严守单一信息焦点，辅以电光紫镀膜焦点卡提振视觉重心。",
    en: "Lumina M1 pairs outer 16px bento compartments with concentric 10px inner controls and focused electric-violet coating accents—strictly one clear metric per cell."
  },
  quoteSample: {
    zh: "优秀的便当格从不把三个杂乱主题硬塞进同一个盒子；留住均匀槽距，高密度规格自然一目了然。",
    en: "Great bento layouts never cram three unrelated widgets into one box; uniform gutters and single-purpose cells make dense specs effortless to scan."
  },
  kpis: [
    { label: { zh: "全画幅解析力", en: "Full-Frame CMOS" }, value: { zh: "61.4 MP", en: "61.4 MP" } },
    { label: { zh: "原生动态范围", en: "Dynamic Range" }, value: { zh: "15.4 档", en: "15.4 EV" } },
    { label: { zh: "裸机净重", en: "Body Weight" }, value: { zh: "405 克", en: "405 g" } }
  ],
  primaryCta: { zh: "预订首批机身", en: "Pre-Order Body" },
  secondaryCta: { zh: "下载无损样片", en: "Download DNG" },
  dangerCta: { zh: "重置自定义键位", en: "Reset Dial Map" },
  searchPlaceholder: {
    zh: "搜索 APO 定焦镜头、取景器模块、固件版本或样片…",
    en: "Search APO prime lens, snap-on module, firmware, or DNG…"
  },
  textareaPlaceholder: {
    zh: "填写机身顶盖激光镌刻签名（限 18 字符），或备注门店自提时间…",
    en: "Enter top-plate custom laser engraving (up to 18 chars) or boutique pickup note…"
  },
  inputLabel: { zh: "镜头光学出厂校准确认码", en: "APO Optical Calibration Serial" },
  inputDefaultValue: "LM-35APO-882",
  inputValidText: { zh: "已匹配单镜手调 MTF 暗角补偿档案", en: "Matched individual hand-tuned MTF profile" },
  inputInvalidText: { zh: "请输入镜尾九位光学序列号（如 LM-35APO-882）", en: "Enter valid 9-char lens code (e.g. LM-35APO-882)" },
  selectLabel: { zh: "出厂预装旁轴亮框取景焦段", en: "Default Bright-Line Frame Set" },
  selectOptions: [
    { zh: "28mm / 50mm 双焦段街头人文亮框组", en: "28mm / 50mm Street & Portrait Bright-Lines" },
    { zh: "35mm / 75mm 经典纪实双焦段亮框组", en: "35mm / 75mm Classic Reportage Bright-Lines" },
    { zh: "外接 EVF-02 全焦段实时景深预览模式", en: "EVF-02 Live Depth-of-Field Preview Mode" }
  ],
  sliderLabel: { zh: "机械快门拨盘阻尼力矩", en: "Shutter Dial Tactile Torque" },
  sliderUnit: { zh: " %", en: " %" },
  stepperLabel: { zh: "备用硅碳电池加购块数", en: "Spare Batteries" },
  switches: [
    { zh: "半按快门时自动放大旁轴黄斑对焦中心区域", en: "Auto-magnify rangefinder patch on half-press" },
    { zh: "同步双写内置 256GB 闪存与外接高速存储卡", en: "Mirror 14-bit DNG simultaneously to internal NVMe" }
  ],
  checkboxes: [
    { zh: "加购 35mm f/1.4 ASPH 复消色差定焦套机镜头", en: "Bundle 35mm f/1.4 ASPH apochromatic prime lens" },
    { zh: "附赠三年全球光学清洁与旁轴黄斑校准服务", en: "Include 3-year global sensor clean & rangefinder alignment" }
  ],
  radioOptions: [
    {
      title: { zh: "LUMINA M1 单机身标准版", en: "LUMINA M1 Body Only" },
      meta: { zh: "¥24,800 · 曜石钛黑或原色喷砂钛", en: "$3,490 · Obsidian Black or Raw Titanium" }
    },
    {
      title: { zh: "35mm f/1.4 APO 大师定焦套装", en: "35mm f/1.4 APO Master Kit" },
      meta: { zh: "¥36,800 · 含遮光罩与真皮半套", en: "$5,190 · Includes square hood & leather half-case" }
    }
  ],
  tabs: [
    {
      label: { zh: "三层感光", en: "Triple-ISO" },
      summary: {
        zh: "支持 64 / 200 / 800 三档硬件双原生增益无缝切换，正午雪地与午夜暗巷均能输出纯净暗部。",
        en: "Hardware triple-base ISO (64 / 200 / 800) preserves highlight detail at noon and clean shadows at midnight."
      }
    },
    {
      label: { zh: "铣削机身", en: "CNC Chassis" },
      summary: {
        zh: "由整块航空级钛铝合金经 14 道五轴精铣掏空成型，取消脆弱蒙皮接缝，防尘防滴溅。",
        en: "Carved from a solid aerospace titanium-aluminum billet across 14 five-axis passes with weather-sealed seams."
      }
    },
    {
      label: { zh: "镀膜光学", en: "Violet Coat" },
      summary: {
        zh: "七层纳米电光紫减反射真空镀膜将逆光眩光抑制在 0.08% 以下，边缘分辨率直达全开光圈。",
        en: "Seven-layer violet nano-coating cuts backlight ghosting below 0.08% for corner-to-corner sharpness wide open."
      }
    }
  ],
  breadcrumbs: [
    { zh: "卢米纳光学", en: "Lumina Optik" },
    { zh: "M 系列机身", en: "M-System" },
    { zh: "LUMINA M1", en: "LUMINA M1" }
  ],
  commandItems: [
    { label: { zh: "切换 61MP / 36MP / 18MP 全画幅无损像素合并", en: "Cycle 61MP / 36MP / 18MP Lossless DNG Binning" }, shortcut: "⌘M" },
    { label: { zh: "对比三种内置银盐与反转片色彩科学直出曲线", en: "Compare Built-In Silver & Chrome Film Profiles" }, shortcut: "⌘C" },
    { label: { zh: "计算当前磁吸模块组合总重量与续航", en: "Calculate Modular Rig Weight & Balance" }, shortcut: "⌘W" }
  ],
  alerts: {
    info: {
      zh: "固件 v2.1 已推送：新增 1/16000 秒电子静音快门与 USB-C 直连硬盘录制。",
      en: "Firmware v2.1 available: unlocks 1/16000s electronic shutter and direct USB-C SSD tethered DNG."
    },
    success: {
      zh: "您的 LUMINA M1（曜石钛黑）首批预订席位已锁定，预计两周内由光学工坊发出。",
      en: "Your first-batch LUMINA M1 (Obsidian Titanium) allocation is confirmed for dispatch."
    },
    warning: {
      zh: "35mm f/1.4 APO 手工研磨非球面镜片月产能有限，套机订单按定金顺序排产。",
      en: "Hand-polished 35mm f/1.4 APO aspherical elements ship sequentially in order of reservation."
    },
    error: {
      zh: "检测到非原厂低压充电器，已暂停机身高速快充以保护硅碳电芯寿命。",
      en: "Unregulated USB adapter detected—high-wattage fast charge paused to protect battery health."
    }
  },
  toastTitle: { zh: "模块化套装已更新", en: "Modular Kit Updated" },
  toastDesc: {
    zh: "已选配 EVF-02 取景器，整机配重与总价已重算。",
    en: "Added EVF-02 Tilting Finder; total rig weight and bundle price updated."
  },
  progressLabel: { zh: "内置 256GB NVMe 高速闪存剩余可用容量", en: "Internal 256GB NVMe Storage Available" },
  progressValue: 74,
  filterChips: [
    { zh: "61.4MP 全画幅", en: "61.4MP BSI" },
    { zh: "APO 复消色差", en: "APO Optics" },
    { zh: "五轴钛机身", en: "CNC Titanium" },
    { zh: "内置 256GB", en: "256GB NVMe" }
  ],
  statusTags: [
    { zh: "首批可订", en: "Available" },
    { zh: "手工校轴", en: "Hand-Tuned" },
    { zh: "限量镌刻", en: "Engravable" }
  ],
  avatars: ["KM", "AT", "SL", "DR"],
  tableHeaders: {
    code: { zh: "模块代号", en: "SKU" },
    item: { zh: "光学镜头与机身组件", en: "Lens & System Module" },
    group: { zh: "核心规格", en: "Key Spec" },
    status: { zh: "供货状态", en: "Stock" },
    metric: { zh: "净重", en: "Mass" }
  },
  tableRows: [
    {
      code: "LM-M1-BLK",
      name: { zh: "LUMINA M1 全画幅旁轴机身", en: "LUMINA M1 Rangefinder Body" },
      category: { zh: "61.4MP · 15.4 EV", en: "61.4MP · 15.4 EV" },
      status: "active",
      statusLabel: { zh: "首批可订", en: "In Stock" },
      metric: { zh: "405 克", en: "405 g" }
    },
    {
      code: "LM-35-APO",
      name: { zh: "35mm f/1.4 ASPH 复消色差定焦", en: "35mm f/1.4 ASPH Prime" },
      category: { zh: "9片7组 · 双非球面", en: "9E/7G · Dual ASPH" },
      status: "active",
      statusLabel: { zh: "首批可订", en: "In Stock" },
      metric: { zh: "310 克", en: "310 g" }
    },
    {
      code: "LM-EVF-02",
      name: { zh: "576 万点可翻折电子取景器", en: "5.76M-Dot Tilting OLED EVF" },
      category: { zh: "120Hz · 0.78x 放大", en: "120Hz · 0.78x Mag" },
      status: "active",
      statusLabel: { zh: "现货速发", en: "Ready" },
      metric: { zh: "42 克", en: "42 g" }
    },
    {
      code: "LM-50-APO",
      name: { zh: "50mm f/1.4 APO 镜间快门标头", en: "50mm f/1.4 Leaf-Shutter APO" },
      category: { zh: "1/4000s 全速闪光同步", en: "1/4000s Flash Sync" },
      status: "warning",
      statusLabel: { zh: "按序排产", en: "Backorder" },
      metric: { zh: "335 克", en: "335 g" }
    }
  ],
  dialogTitle: { zh: "锁定 LUMINA M1 首批工坊配额？", en: "Reserve first-batch LUMINA M1 studio allocation?" },
  dialogBody: {
    zh: "每台机身出厂前均经 48 小时高低温激光干涉合焦标定，支持 14 天无损样片实拍试机。",
    en: "Every body undergoes 48-hour laser rangefinder calibration prior to shipment with a 14-day studio trial."
  },
  dialogConfirm: { zh: "确认预订 · ¥24,800", en: "Reserve · $3,490" },
  tooltipTrigger: { zh: "同心圆角几何", en: "Concentric Math" },
  tooltipContent: {
    zh: "内嵌元素圆角 = 外框圆角 16px - 内边距 6px = 10px，视觉曲率平行",
    en: "Inner radius (10px) = Outer radius (16px) minus 6px inset for parallel curvature"
  },
  calendarMonth: { zh: "2026 年 12 月 · 工坊试拍与交货排期", en: "Dec 2026 · Boutique Demo & Dispatch" },
  accordionItems: [
    {
      title: {
        zh: "什么是便当格设计中的「内外同心圆角」定律？",
        en: "What is the concentric border-radius rule in modular bento grids?"
      },
      body: {
        zh: "当内层图片或按钮距离外层 16px 圆角卡片边缘有内边距时，内层改用 10px 圆角才能让两条弧线共享同一圆心，彻底消除拐角拥挤感。",
        en: "Nesting a 10px inner element inside a 16px outer bento tile aligns both corner arcs around a shared center point."
      }
    },
    {
      title: {
        zh: "内置 256GB 固态闪存大约能存储多少张全像素无损照片？",
        en: "How many 61.4MP lossless DNG frames fit on the internal 256GB NVMe?"
      },
      body: {
        zh: "可连续存储约 3,400 张 14-bit 无损压缩 DNG 原始文件，忘带存储卡也能完成整趟旅行拍摄。",
        en: "Holds approximately 3,400 lossless 14-bit DNG raw frames—shoot an entire assignment even without an SD card."
      }
    },
    {
      title: {
        zh: "现有徕卡 M 卡口手动定焦镜头能否直接转接使用？",
        en: "Are classic M-mount manual rangefinder lenses natively supported?"
      },
      body: {
        zh: "原生搭载高精度黄铜测距联动凸轮与 6-bit 光学触点识别，无缝兼容七十年历史全系旁轴名镜。",
        en: "Features a precision brass cam roller and 6-bit optical sensor for native coupling with classic M-mount glass."
      }
    }
  ]
};
