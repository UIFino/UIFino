import type { StyleSpecimenUniverse } from "@/core/styles";

export const softTactileSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "SORA CLIMATE",
  wallSubtitle: {
    zh: "素岚微气候 · 哑光陶瓷微浮雕与实体键帽组件墙",
    en: "Sora Climate · Matte Ceramic Tactile Keycap UI Kit"
  },
  heroImgLight: "/styles/soft-tactile/ceramic-thermostat-light.png",
  heroImgDark: "/styles/soft-tactile/ceramic-thermostat-dark.png",
  heroCardTitle: {
    zh: "SORA C2 双联素烧陶瓷温湿主控台",
    en: "Sora C2 Matte Ceramic Wall Console"
  },
  heroCardMeta: {
    zh: "磁编码无级阻尼旋钮 · 12px 实体陶瓷键帽 · 原生 KNX 与 Matter 总线",
    en: "Magnetic detent rotary dial · 12px ceramic keycaps · Native KNX & Matter"
  },
  heroCardValue: { zh: "¥5,680", en: "$790" },
  displayHeadline: {
    zh: "让墙面温湿与新风调控，回归温润可靠的指尖物理触感。",
    en: "Architectural climate control restored to calm, unmistakable tactile touch."
  },
  bodySample: {
    zh: "素岚摒弃刺眼发光玻璃大屏，采用素烧哑光陶瓷面板配以 1px 清晰顶边高光与内凹槽光影，无需低头凝视即可凭指腹凹凸直觉盲操。",
    en: "Sora replaces glaring wall tablets with matte ceramic surfaces, crisp 1px bevel rims, and recessed readout wells designed for effortless muscle memory."
  },
  quoteSample: {
    zh: "好的建筑硬件应当安静退隐于墙面肌理之中，只在手指触碰的瞬间给出恰到好处的微弹回馈。",
    en: "Great architectural hardware recedes quietly into the wall until your fingertips meet a crisp, reassuring mechanical detent."
  },
  kpis: [
    { label: { zh: "全屋恒定目标温度", en: "Target Setpoint" }, value: { zh: "22.5°C", en: "22.5°C" } },
    { label: { zh: "室内二氧化碳浓度", en: "Indoor CO₂" }, value: { zh: "410 ppm", en: "410 ppm" } },
    { label: { zh: "夜间风道运行声压", en: "Night Duct Noise" }, value: { zh: "17 dBA", en: "17 dBA" } }
  ],
  primaryCta: { zh: "应用微气候设定", en: "Apply Setpoint" },
  secondaryCta: { zh: "校准房间探头", en: "Calibrate Sensor" },
  dangerCta: { zh: "关闭全屋新风阀", en: "Shut Damper" },
  searchPlaceholder: {
    zh: "检索房间分区、传感器序列号、KNX 地址或预设场景…",
    en: "Search room zone, sensor serial, KNX address, or scene…"
  },
  textareaPlaceholder: {
    zh: "填写建筑墙面开孔底盒规格（标准 86 型或欧标圆盒）与新风主机品牌备注…",
    en: "Note wall backbox standard (86mm or EU round) and HRV/ERV unit model…"
  },
  inputLabel: { zh: "楼宇总线网关物理地址", en: "KNX / Matter Bridge Address" },
  inputDefaultValue: "SORA-BUS-01.04.12",
  inputValidText: {
    zh: "总线握手正常 · 4 个房间温湿探头毫秒级在线回传",
    en: "Bus link active · 4 room ceramic sensors reporting live"
  },
  inputInvalidText: {
    zh: "未检测到该物理域地址（格式如 SORA-BUS-01.04.12）",
    en: "Physical bus node unreachable (e.g. SORA-BUS-01.04.12)"
  },
  selectLabel: { zh: "当前接管微气候建筑分区", en: "Active Architectural Zone" },
  selectOptions: [
    { zh: "起居主厅 · 22.5°C · 相对湿度 48%", en: "Living Gallery · 22.5°C · 48% RH" },
    { zh: "静音书房 · 21.0°C · 相对湿度 46%", en: "Quiet Study · 21.0°C · 46% RH" },
    { zh: "北向主卧 · 19.5°C · 深睡静风档", en: "North Suite · 19.5°C · Night Whisper" }
  ],
  sliderLabel: { zh: "全热新风潜热能量回收率", en: "Enthalpy Heat Recovery Ratio" },
  sliderUnit: { zh: " %", en: " %" },
  stepperLabel: { zh: "全屋联动房间分控器台数", en: "Linked Room Consoles" },
  switches: [
    { zh: "启用毛细管辐射冷暖防结露露点保护锁", en: "Enable radiant ceiling dew-point condensation guard" },
    { zh: "随户外日照角度自动平滑调节节律天光色温", en: "Sync skylight color temperature with solar elevation" }
  ],
  checkboxes: [
    { zh: "二氧化碳超 650 ppm 时自动提速新风旁通阀", en: "Auto-boost fresh-air damper above 650 ppm CO₂" },
    { zh: "夜间十一点后关闭面板全部微孔状态指示灯", en: "Dim all pinhole LED indicators after 23:00" }
  ],
  radioOptions: [
    {
      title: { zh: "毛细管水力柔和调温（静音零风感）", en: "Hydronic Radiant Conditioning (Zero Draft)" },
      meta: { zh: "温差波动 ±0.2°C · 贴合人体自然热辐射", en: "±0.2°C stability · Silent hydronic manifold" }
    },
    {
      title: { zh: "双流向全热置换速调（快速除湿换气）", en: "Dual-Stream Enthalpy Rapid Conditioning" },
      meta: { zh: "15 分钟完成全厅空气置换 · 梅雨季深度除湿", en: "Full room air exchange in 15 min · Dehumidify" }
    }
  ],
  tabs: [
    {
      label: { zh: "键帽触感", en: "Keycap Physics" },
      summary: {
        zh: "每枚外凸按键均保留 1px 清晰轮廓边与顶部微白倒角，可输入槽与读数窗则采用内凹阴影明确区分层级。",
        en: "Raised buttons combine a 1px crisp seam with top bevel highlights, while inputs and gauges sit inside recessed wells."
      }
    },
    {
      label: { zh: "露点防护", en: "Dew-Point Guard" },
      summary: {
        zh: "每秒比对墙面表面温度与室内空气露点，提前介入除湿回路，彻底杜绝南方梅雨季墙面微凝露。",
        en: "Continuously tracks surface temperature against indoor dew point to prevent radiant cooling condensation."
      }
    },
    {
      label: { zh: "本地离线", en: "Local Bus" },
      summary: {
        zh: "所有温控算法与场景按键均在墙面本地微控制器闭环运行，即便外网中断依旧零延迟响应。",
        en: "Every rotary detent and keycap scene executes locally over wired bus with zero cloud dependency."
      }
    }
  ],
  breadcrumbs: [
    { zh: "素岚微气候", en: "Sora Climate" },
    { zh: "住宅总控", en: "Residence" },
    { zh: "起居主厅面板", en: "Living Gallery" }
  ],
  commandItems: [
    { label: { zh: "一键开启全屋 15 分钟强力换气焕新", en: "Trigger 15-Minute Whole-Home Fresh Air Flush" }, shortcut: "⌘F" },
    { label: { zh: "切换全部卧室进入 17 分贝深睡静风模式", en: "Set All Bedrooms to 17 dBA Night Whisper" }, shortcut: "⌘N" },
    { label: { zh: "导出过去七天室内温湿度与 CO₂ 曲线报告", en: "Export 7-Day Psychrometric & CO₂ Log" }, shortcut: "⌘E" }
  ],
  alerts: {
    info: {
      zh: "户外黄昏气压平稳且空气优良，新风主机已自动切入免热损自然旁通模式。",
      en: "Outdoor air quality is pristine—enthalpy core switched to free-cooling bypass."
    },
    success: {
      zh: "起居主厅已稳定达到 22.5°C 与 48% 黄金体感湿度。",
      en: "Living Gallery stabilized at 22.5°C and 48% relative comfort humidity."
    },
    warning: {
      zh: "高效除醛复合滤芯剩余寿命 12%，建议在本月底前预约更换。",
      en: "HEPA + activated carbon filter cartridge at 12% life—schedule replacement soon."
    },
    error: {
      zh: "茶室东厢检测到推拉门持续开启超 10 分钟，已自动暂停该区制冷循环。",
      en: "Tea Pavilion sliding door open >10 min—zone cooling paused to conserve energy."
    }
  },
  toastTitle: { zh: "场景「恒温专注」已下发至书房", en: "Studio Focus Scene Applied" },
  toastDesc: {
    zh: "目标温度已平缓调至 21.0°C，天光色温同步锁定 4400K。",
    en: "Setpoint eased to 21.0°C with circadian louver balanced at 4400K."
  },
  progressLabel: { zh: "本季新风复合滤芯洁净余量", en: "HEPA H13 Filter Remaining Capacity" },
  progressValue: 84,
  filterChips: [
    { zh: "全部房间", en: "All Zones" },
    { zh: "恒温运行", en: "Conditioning" },
    { zh: "静音新风", en: "Silent Air" },
    { zh: "节律照明", en: "Circadian" }
  ],
  statusTags: [
    { zh: "KNX 有线直连", en: "KNX Wired" },
    { zh: "±0.2°C 精控", en: "±0.2°C PID" },
    { zh: "零云端延迟", en: "100% Local" }
  ],
  avatars: ["SR", "KM", "LT", "YH"],
  tableHeaders: {
    code: { zh: "分区编号", en: "ZONE" },
    item: { zh: "空间名称与传感器节点", en: "ARCHITECTURAL SPACE" },
    group: { zh: "当前模式", en: "SCENE" },
    status: { zh: "环境状态", en: "AIR QUALITY" },
    metric: { zh: "实测温湿", en: "READOUT" }
  },
  tableRows: [
    {
      code: "ZN-01",
      name: { zh: "起居主厅 · 双联陶瓷主控", en: "Living Gallery · Dual Console" },
      category: { zh: "恒温专注", en: "Studio Focus" },
      status: "active",
      statusLabel: { zh: "优 · 435 ppm", en: "Pure · 435 ppm" },
      metric: { zh: "22.5°C · 48%", en: "22.5°C · 48%" }
    },
    {
      code: "ZN-02",
      name: { zh: "静音书房 · 单联键帽分控", en: "Quiet Study · Keycap Unit" },
      category: { zh: "恒温专注", en: "Studio Focus" },
      status: "active",
      statusLabel: { zh: "优 · 410 ppm", en: "Pure · 410 ppm" },
      metric: { zh: "21.0°C · 46%", en: "21.0°C · 46%" }
    },
    {
      code: "ZN-03",
      name: { zh: "茶室东厢 · 平嵌感知模块", en: "Tea Pavilion · Flush Sensor" },
      category: { zh: "庭院通风", en: "Natural Vent" },
      status: "warning",
      statusLabel: { zh: "推拉门开启", en: "Door Open" },
      metric: { zh: "23.0°C · 52%", en: "23.0°C · 52%" }
    },
    {
      code: "ZN-04",
      name: { zh: "北向主卧 · 夜灯静音分控", en: "North Suite · Night Unit" },
      category: { zh: "深睡静风", en: "Night Whisper" },
      status: "active",
      statusLabel: { zh: "极静 · 17 dBA", en: "Silent · 17 dBA" },
      metric: { zh: "19.5°C · 50%", en: "19.5°C · 50%" }
    }
  ],
  dialogTitle: { zh: "开启全屋「离家节能护航」模式？", en: "Engage Whole-Home Away Eco Guard?" },
  dialogBody: {
    zh: "各房间设定温度将放宽至 25.5°C 节能带，同时维持每两小时低速微正压防尘换气。",
    en: "Relaxes room setpoints to a 25.5°C conservation band while keeping positive-pressure dust filtration active."
  },
  dialogConfirm: { zh: "确认切入离家模式", en: "Engage Eco Guard" },
  tooltipTrigger: { zh: "微浮雕凹凸语义", en: "Bevel & Well Cues" },
  tooltipContent: {
    zh: "外凸顶白高光代表可按压实体键帽，内凹上暗阴影代表只读仪表槽或输入轨道",
    en: "Top-edge inner bevels signify pressable raised keycaps; top-cast inset shadows denote recessed wells"
  },
  calendarMonth: { zh: "2026年12月 · 新风滤芯养护日历", en: "Dec 2026 · Seasonal HRV Maintenance" },
  accordionItems: [
    {
      title: {
        zh: "现代「微浮雕」与早年模糊不清的旧式拟态有何本质区别？",
        en: "How does Soft Tactile avoid mushy 2020-era borderless neumorphism?"
      },
      body: {
        zh: "素岚严格为每枚控件保留 1px 清晰轮廓描边，再叠加克制的 1px 顶部微高光与内凹槽阴影，兼顾无障碍高对比度与真实陶瓷按键阻尼感。",
        en: "Every surface retains a crisp 1px machined border paired with directional top-edge highlights and recessed wells—never sacrificing WCAG contrast."
      }
    },
    {
      title: {
        zh: "墙面素烧陶瓷面板在日常按压后容易残留指纹油渍吗？",
        en: "Does the unglazed matte ceramic faceplate resist fingerprints?"
      },
      body: {
        zh: "经 1200°C 高温烧结并覆以微米级疏油釉封层，触感如温润河石般干爽细腻，长年高频按压亦不泛油光。",
        en: "Kiln-sintered micro-matte ceramic with an oleophobic seal stays dry, cool, and smudge-free across decades of daily touch."
      }
    },
    {
      title: {
        zh: "旧房改造是否可以直接替换原有的标准 86 型开关底盒？",
        en: "Can Sora consoles retrofit standard 86mm or European wall backboxes?"
      },
      body: {
        zh: "完全兼容国标 86 型暗盒与欧标双联底盒，支持四芯低压总线供电与无线双模组网。",
        en: "Mounts directly onto standard 86mm square and European flush gang boxes over 24V bus or Thread wireless mesh."
      }
    }
  ]
};
