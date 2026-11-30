import type { StyleSpecimenUniverse } from "@/core/styles";

export const frostedGlassSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "BOREALIS",
  wallSubtitle: {
    zh: "极光声场 · 空间音频与悬浮毛玻璃组件墙",
    en: "Borealis Acoustics · Spatial Glass & Soundscape Kit"
  },
  heroImgLight: "/styles/frosted-glass/bg-glacier-prism-light.png",
  heroImgDark: "/styles/frosted-glass/bg-aurora-fjord-dark.png",
  heroCardTitle: {
    zh: "极光声学球 Borealis Orb · 桌面空间扬声器",
    en: "Borealis Orb · Frosted Glass Spatial Speaker"
  },
  heroCardMeta: {
    zh: "硼硅酸盐喷砂磨砂玻璃腔体 · 内置北极圈 48 处无损实地声场",
    en: "Sandblasted borosilicate glass shell · 48 lossless Arctic soundscapes"
  },
  heroCardValue: { zh: "¥1,890", en: "$269" },
  displayHeadline: {
    zh: "光线穿过磨砂界面，让专注悬浮极地静谧。",
    en: "Translucent glass and refracted aurora light built for spatial calm."
  },
  bodySample: {
    zh: "极光声场受现代空间操作系统光学材质启发，在真实自然景深之上悬浮半透明模糊面板，以 1px 顶部镜面内高光勾勒边界，兼顾晶莹通透与全天候清晰可读。",
    en: "Inspired by spatial computing optics, Borealis floats blurred translucent surfaces with 1px specular top rims over atmospheric Arctic photography while preserving crisp legibility."
  },
  quoteSample: {
    zh: "好的毛玻璃从不靠杂乱炫光抢戏，它柔和地消融背景噪点，只把温润色晕留在边缘。",
    en: "Great optical glass never muddies readability; it diffuses background noise into a calm luminous halo while keeping foreground controls razor-sharp."
  },
  kpis: [
    { label: { zh: "极地采样站", en: "Arctic Stations" }, value: { zh: "48 处", en: "48 sites" } },
    { label: { zh: "母带采样率", en: "Master Audio" }, value: { zh: "96 kHz", en: "96 kHz" } },
    { label: { zh: "全平台年卡", en: "Annual Pass" }, value: { zh: "¥198", en: "$29" } }
  ],
  primaryCta: { zh: "开启空间声场", en: "Launch Soundscape" },
  secondaryCta: { zh: "试听峡湾母带", en: "Preview Lossless" },
  dangerCta: { zh: "清空离线缓存", en: "Clear Offline Cache" },
  searchPlaceholder: {
    zh: "搜索峡湾坐标、冰川站名、风雪声景或专注时长…",
    en: "Search Arctic fjord, glacier station, weather mood, or timer…"
  },
  textareaPlaceholder: {
    zh: "记录此刻的专注目标，或保存您调配的三轨空间混音笔记…",
    en: "Jot down your current focus intention or custom three-stem spatial mix notes…"
  },
  inputLabel: { zh: "极光声学球配对序列号", en: "Borealis Orb Pairing Code" },
  inputDefaultValue: "BOR-69N-402",
  inputValidText: { zh: "声学球已就绪 · 空间头部追踪已同步", en: "Orb linked · Spatial head-tracking active" },
  inputInvalidText: { zh: "请输入底座六位配对码（如 BOR-69N-402）", en: "Enter valid 6-char orb code (e.g. BOR-69N-402)" },
  selectLabel: { zh: "空间声场渲染制式", en: "Spatial Rendering Profile" },
  selectOptions: [
    { zh: "双耳球面全景声 · 耳机沉浸模式", en: "Binaural Ambisonics · Headphone Sanctuary" },
    { zh: "桌面近场立体声 · 适配极光声学球", en: "Near-Field Stereo · Tuned for Borealis Orb" },
    { zh: "空间头显悬浮窗 · 头部姿态声源锚定", en: "visionOS Window · Head-Tracked Soundstage" }
  ],
  sliderLabel: { zh: "空间声场混响深度", en: "Spatial Reverb Depth" },
  sliderUnit: { zh: " %", en: " %" },
  stepperLabel: { zh: "单次深度专注番茄钟数", en: "Focus Cycles" },
  switches: [
    { zh: "随本机日出日落自动切换冰川晨雾与夜间极光", en: "Sync glacier dawn and polar night with local sun" },
    { zh: "专注倒计时结束时渐弱海浪并鸣响水晶泛音", en: "Fade ocean swell into crystal chime when timer ends" }
  ],
  checkboxes: [
    { zh: "预下载 24-bit 无损离线声景包至本机闪存", en: "Cache 24-bit lossless stems for offline flights" },
    { zh: "开启空间窗口 1px 顶部动态镜面边缘高光", en: "Enable 1px dynamic specular rim refraction" }
  ],
  radioOptions: [
    {
      title: { zh: "全平台空间声场年卡", en: "All-Device Spatial Pass" },
      meta: { zh: "¥198 / 年 · 支持桌面、手机与空间头显", en: "$29 / yr · macOS, iOS & spatial headsets" }
    },
    {
      title: { zh: "极光声学球硬件套装", en: "Borealis Orb Hardware Bundle" },
      meta: { zh: "¥1,890 · 含磨砂玻璃主机与终身曲库", en: "$269 · Frosted glass orb + lifetime library" }
    }
  ],
  tabs: [
    {
      label: { zh: "光学层次", en: "Glass Optics" },
      summary: {
        zh: "采用单层高饱和背景折射配合 1px 顶部内高光描边，杜绝多层毛玻璃叠压导致的灰蒙发糊。",
        en: "Uses single-pass high-vibrancy backdrop blur with a 1px specular top highlight—zero muddy nested blur stacks."
      }
    },
    {
      label: { zh: "极地采集", en: "Field Recording" },
      summary: {
        zh: "声学团队每年冬季驻扎北纬 68° 至 78° 无人海岸，在零下二十度严寒中录制零人为噪音的自然声底。",
        en: "Recorded each winter between 68°N and 78°N using custom heated ambisonic arrays free of human traffic."
      }
    },
    {
      label: { zh: "多端同步", en: "Continuity" },
      summary: {
        zh: "在笔记本悬浮小组件、手机锁屏灵动岛与空间头显侧边舱之间毫秒级接力当前混音配比。",
        en: "Hand off your live stem balance seamlessly across macOS menu-bar glass, iOS, and spatial headsets."
      }
    }
  ],
  breadcrumbs: [
    { zh: "极光声场", en: "Borealis" },
    { zh: "北极圈声景库", en: "Arctic Atlas" },
    { zh: "特罗姆瑟峡湾", en: "Tromsø Fjord" }
  ],
  commandItems: [
    { label: { zh: "切换特罗姆瑟夜间极光峡湾声场", en: "Switch to Tromsø Polar Night Fjord" }, shortcut: "⌘1" },
    { label: { zh: "开启 45 分钟无打扰深度专注计时", en: "Start 45-Minute Deep Focus Session" }, shortcut: "⌘F" },
    { label: { zh: "调节玻璃面板背景模糊折射强度", en: "Cycle Optical Backdrop Blur Depth" }, shortcut: "⌘B" }
  ],
  alerts: {
    info: {
      zh: "斯瓦尔巴群岛春季蓝冰溶洞新采集的 6 组水听器母带已上线，支持 96kHz 无损串流。",
      en: "Six new hydrophone masters from Svalbard blue-ice caves are now streaming in 96kHz lossless."
    },
    success: {
      zh: "您的「峡湾碎冰 + 玻璃泛音」空间混音预设已同步至桌面悬浮控制舱。",
      en: "Your custom Fjord Ice + Glass Harmonics preset is synced across all spatial devices."
    },
    warning: {
      zh: "检测到当前处于低电量续航模式，已自动将实时背景折射平滑收敛至省电档。",
      en: "Low Power Mode detected—optical backdrop blur automatically tuned for battery efficiency."
    },
    error: {
      zh: "罗弗敦外海气象浮标实时风速遥测暂时离线，本地无损声景回放不受影响。",
      en: "Lofoten offshore buoy telemetry is briefly offline; local lossless playback continues uninterrupted."
    }
  },
  toastTitle: { zh: "空间专注计时已开启", en: "Spatial Focus Started" },
  toastDesc: {
    zh: "未来 45 分钟已为您屏蔽系统通知，峡湾夜风声正平稳渐入。",
    en: "Notifications silenced for 45 minutes as Tromsø fjord night air fades in."
  },
  progressLabel: { zh: "斯瓦尔巴无损离线声景包缓存进度", en: "Svalbard Lossless Pack Download" },
  progressValue: 84,
  filterChips: [
    { zh: "夜间极光", en: "Polar Night" },
    { zh: "蓝冰溶洞", en: "Glacier Cave" },
    { zh: "深海慢浪", en: "Ocean Swell" },
    { zh: "96kHz 母带", en: "96kHz Master" }
  ],
  statusTags: [
    { zh: "空间全景声", en: "Spatial Audio" },
    { zh: "离线就绪", en: "Cached" },
    { zh: "新采入库", en: "New Master" }
  ],
  avatars: ["NL", "SK", "AV", "MR"],
  tableHeaders: {
    code: { zh: "测站编号", en: "Station" },
    item: { zh: "采集地与自然声景", en: "Location & Soundscape" },
    group: { zh: "纬度带", en: "Latitude" },
    status: { zh: "母带规格", en: "Stream" },
    metric: { zh: "时长", en: "Loop" }
  },
  tableRows: [
    {
      code: "ARC-69N",
      name: { zh: "特罗姆瑟静水浮冰与极光夜风", en: "Tromsø Drifting Ice & Polar Air" },
      category: { zh: "69.6° N 挪威", en: "69.6° N Norway" },
      status: "active",
      statusLabel: { zh: "空间全景声", en: "Ambisonic" },
      metric: { zh: "64 分钟", en: "64 min" }
    },
    {
      code: "SVB-78N",
      name: { zh: "斯瓦尔巴千年蓝冰穹顶水滴", en: "Svalbard Blue-Ice Cathedral Drops" },
      category: { zh: "78.2° N 斯瓦尔巴", en: "78.2° N Svalbard" },
      status: "active",
      statusLabel: { zh: "双耳水听器", en: "Hydrophone" },
      metric: { zh: "52 分钟", en: "52 min" }
    },
    {
      code: "LOF-68N",
      name: { zh: "罗弗敦花岗岩海岬十秒慢浪", en: "Lofoten Granite Cape Long Swell" },
      category: { zh: "68.1° N 挪威海", en: "68.1° N Lofoten" },
      status: "active",
      statusLabel: { zh: "宽距立体声", en: "Wide Stereo" },
      metric: { zh: "78 分钟", en: "78 min" }
    },
    {
      code: "VAT-64N",
      name: { zh: "瓦特纳冰原玄武岩风雪低鸣", en: "Vatnajökull Basalt Ridge Drift" },
      category: { zh: "64.4° N 冰岛", en: "64.4° N Iceland" },
      status: "warning",
      statusLabel: { zh: "母带后期中", en: "Mastering" },
      metric: { zh: "45 分钟", en: "45 min" }
    }
  ],
  dialogTitle: { zh: "下载「斯瓦尔巴蓝冰洞」24-bit 无损声景包？", en: "Download Svalbard Blue-Ice 24-bit lossless pack?" },
  dialogBody: {
    zh: "完整四阶球面全景声母带约占 420 MB 本地空间，下载后可在飞行模式与无网络旅途中零缓冲聆听。",
    en: "The full 4th-order ambisonic master requires 420 MB and plays gaplessly offline on flights."
  },
  dialogConfirm: { zh: "缓存无损包 · 420 MB", en: "Download · 420 MB" },
  tooltipTrigger: { zh: "1px 顶光折射", en: "Specular Rim" },
  tooltipContent: {
    zh: "模拟真实打磨光学玻璃顶边捕捉环境天光的 1px 镜面高光",
    en: "Simulates polished glass bevels catching overhead skylight"
  },
  calendarMonth: { zh: "2026 年 12 月 · 极夜专注时长记录", en: "Dec 2026 · Polar Focus Streak" },
  accordionItems: [
    {
      title: {
        zh: "如何在亮色与暗色壁纸上同时保证毛玻璃文字清晰可读？",
        en: "How does Borealis keep text sharp over bright ice and dark aurora scenes?"
      },
      body: {
        zh: "通过自适应底色明度阻尼与 160% 饱和度模糊扩散，将杂乱背景高频细节柔化为均匀色晕，正文对比度始终高于 7:1。",
        en: "Adaptive luminance tinting paired with 165% vibrancy blur smooths sharp background edges so text contrast stays above 7:1."
      }
    },
    {
      title: {
        zh: "极光声学球硬件是否支持脱离手机独立播放？",
        en: "Can the Borealis Orb play soundscapes standalone without a phone?"
      },
      body: {
        zh: "内置 64 GB 固态存储与触控钛金属底座环，轻旋机身即可在三组收藏北极声场之间无缝渐变切换。",
        en: "Built-in 64 GB flash storage and a rotary titanium base ring let you crossfade favorite Arctic scenes untethered."
      }
    },
    {
      title: {
        zh: "为什么空间界面严格限制不超过两层毛玻璃叠加？",
        en: "Why cap optical blur hierarchy at a maximum of two layers?"
      },
      body: {
        zh: "单层主玻璃窗配微透明内嵌胶囊既能呈现晶莹景深，又能避免多层重复采样造成的边缘发脏与帧率损耗。",
        en: "One primary blurred window housing non-blurred specular chips preserves crystal clarity and silky 120Hz frame pacing."
      }
    }
  ]
};
