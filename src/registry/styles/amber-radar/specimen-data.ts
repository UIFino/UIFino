import type { StyleSpecimenUniverse } from "@/core/styles";

export const amberRadarSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "KESTREL AVIONICS",
  wallSubtitle: {
    zh: "游隼低空航电 · 战术琥珀雷达与夜航仪表组件墙",
    en: "Kestrel Avionics · Tactical Amber Scope & Telemetry Kit"
  },
  heroImgLight: "/styles/amber-radar/hero-radar-transceiver.png",
  heroImgDark: "/styles/amber-radar/hero-radar-transceiver.png",
  heroCardTitle: {
    zh: "KR-94 毫米波跨谷线缆规避雷达总成",
    en: "KR-94 W-Band Wire-Strike & Terrain Radar Pod"
  },
  heroCardMeta: {
    zh: "94 GHz 双极化相控阵 · 15 Hz 实时方位刷新 · 极寒防冰锗罩",
    en: "94 GHz dual-polar array · 15 Hz sweep · Heated germanium dome"
  },
  heroCardValue: { zh: "3.4 海里", en: "3.4 NM" },
  displayHeadline: {
    zh: "纯黑吸光座舱配暖琥珀等宽读数，守住暗夜飞行每一秒判断。",
    en: "Zero-glare black decks and phosphor amber readouts tuned for night flight."
  },
  bodySample: {
    zh: "游隼航电界面遵循夜间暗适应人因工程，摒弃刺眼蓝白泛光，以等宽表格数字、极坐标刻度环与高敏琥珀告警标示关键净空边界。",
    en: "Kestrel preserves dark-adapted pilot vision by pairing matte obsidian panels with tabular monospace readouts and crisp amber caution reticles."
  },
  quoteSample: {
    zh: "暴风雪山谷里不需要花哨渐变，飞行员只需一眼看清航向、斜距与离地净空。",
    en: "In a whiteout canyon, ornament is noise—pilots need bearing, slant range, and wire clearance in one glance."
  },
  kpis: [
    { label: { zh: "高压线缆锁距", en: "Wire Detection" }, value: { zh: "3.4 海里", en: "3.4 NM" } },
    { label: { zh: "方位角解析度", en: "Azimuth Beam" }, value: { zh: "0.45°", en: "0.45°" } },
    { label: { zh: "平均无故障时长", en: "Avionics MTBF" }, value: { zh: "18,500 小时", en: "18,500 h" } }
  ],
  primaryCta: { zh: "锁定航道净空包线", en: "Engage Terrain Lock" },
  secondaryCta: { zh: "导出飞行黑匣日志", en: "Export Sortie Log" },
  dangerCta: { zh: "静默当前近地告警", en: "Inhibit Caution Tone" },
  searchPlaceholder: {
    zh: "输入航路点代号、信标频段、地形扇区或机尾号…",
    en: "Query waypoint code, squawk frequency, sector, or tail ID…"
  },
  textareaPlaceholder: {
    zh: "记录本架次山地侧风切变高度、除冰电流与索道障碍坐标备注…",
    en: "Log mountain rotor altitude, radome heater draw, and wire obstacle coordinates…"
  },
  inputLabel: { zh: "搜救应答机与导航信标频段", en: "SAR Transponder & VOR Channel" },
  inputDefaultValue: "SQUAWK-7700-CH42",
  inputValidText: { zh: "频段校验锁定 · 双冗余总线同步在线", en: "Bus locked · Dual ARINC-429 channels nominal" },
  inputInvalidText: { zh: "无效信标格式（标准示例：SQUAWK-7700-CH42）", en: "Invalid channel syntax (e.g. SQUAWK-7700-CH42)" },
  selectLabel: { zh: "前视雷达波束增益模式", en: "Forward Radar Gain Profile" },
  selectOptions: [
    { zh: "线缆高敏模式 · 42.0 kHz 窄波束跨谷扫掠", en: "Wire-Strike High Gain · 42.0 kHz Narrow Beam" },
    { zh: "白化雪盲地形 · 等高净空安全包线", en: "Whiteout Terrain Contour · Ground Clearance" },
    { zh: "峡谷风切变测绘 · 冰晶多普勒径向测速", en: "Canyon Rotor Doppler · Shear Velocity Map" }
  ],
  sliderLabel: { zh: "地物杂波抑制门限", en: "Ground Clutter Rejection" },
  sliderUnit: { zh: " dB", en: " dB" },
  stepperLabel: { zh: "扫描量程环档位步进", en: "Range Ring Scale Steps" },
  switches: [
    { zh: "开启夜视镜兼容低照度琥珀背光限幅", en: "Enable NVG-compatible low-luminance amber clamp" },
    { zh: "自动在主姿态仪叠加高压索道高度廓线", en: "Overlay catenary wire spans onto primary HUD" }
  ],
  checkboxes: [
    { zh: "同步激活锗透镜电热除霜防冰膜", en: "Engage germanium dome electro-thermal anti-ice" },
    { zh: "将实时多普勒风切变回波广播至编队僚机", en: "Broadcast Doppler rotor cells over tactical datalink" }
  ],
  radioOptions: [
    {
      title: { zh: "双机冗余搜救航电套件", en: "Dual-Redundant SAR Fleet Package" },
      meta: { zh: "含机鼻雷达舱 + 双座舱琥珀显示端", en: "Nose radome + dual night-vision cockpit displays" }
    },
    {
      title: { zh: "轻型单发科考吊舱套件", en: "Light Utility Belly-Pod Kit" },
      meta: { zh: "3.8 kg 快拆挂架 · 适配高海拔轻型旋翼机", en: "3.8 kg quick-mount pod for high-altitude rotorcraft" }
    }
  ],
  tabs: [
    {
      label: { zh: "波束参数", en: "Beam Physics" },
      summary: {
        zh: "94 GHz 短波长对直径仅 8 毫米的结冰钢缆具备强交叉极化散射特征，远优于传统 X 波段气象雷达。",
        en: "94 GHz millimeter waves resolve 8 mm iced steel cables via cross-polar backscatter missed by X-band weather units."
      }
    },
    {
      label: { zh: "夜航人因", en: "Night Ergonomics" },
      summary: {
        zh: "590 nm 主波长暖琥珀字符在漆黑驾驶舱中零紫边眩光，飞行员移开视线即可看清窗外雪峰暗影。",
        en: "Monochromatic 590 nm amber typography prevents rod-cell bleaching when transitioning eyes outside the canopy."
      }
    },
    {
      label: { zh: "适航环境", en: "DO-160G Spec" },
      summary: {
        zh: "整机充氮密封并通过高海拔低气压、盐雾、冻雨结冰及旋翼高频振动全项台架考核。",
        en: "Nitrogen-purged CNC chassis qualified against rotor vibration, freezing rain, and 25,000 ft decompression."
      }
    }
  ],
  breadcrumbs: [
    { zh: "游隼航电", en: "Kestrel Avionics" },
    { zh: "前视雷达终端", en: "Forward Scope" },
    { zh: "阿尔卑斯搜救走廊", en: "Sector Bravo" }
  ],
  commandItems: [
    { label: { zh: "切换 6 / 12 / 24 海里极坐标量程环", en: "Cycle 6 / 12 / 24 NM Polar Range Rings" }, shortcut: "⌘R" },
    { label: { zh: "一键锁频 406 MHz 应急搜救信标方位", en: "Lock 406 MHz SAR Homing Bearing" }, shortcut: "⌘L" },
    { label: { zh: "执行发射机驻波比与锗罩温控自检", en: "Run Built-In VSWR & Dome Heater Test" }, shortcut: "⌘T" }
  ],
  alerts: {
    info: {
      zh: "二号冰原起降坪角反射器阵列已进入 10 海里扫描扇区，下滑道净空无障碍。",
      en: "Forward pad LZ-K2 corner reflectors acquired at 9.4 NM; 4.5° approach path clear."
    },
    success: {
      zh: "搜救目标信标 SAR-04 方位已稳定捕获，预计两分半钟抵达悬停区。",
      en: "SAR-04 homing transponder locked at 028°; hover point ETA 02m 34s."
    },
    warning: {
      zh: "正前方 342° 距离 2.8 海里检出跨谷高压悬索回波，请立即爬升保持安全余度。",
      en: "Catenary wire span detected 342° at 2.8 NM (+140 ft); initiate starboard climb."
    },
    error: {
      zh: "右舷背风坡检出 18 节下沉风切变涡流，严禁切入红色切变走廊。",
      en: "18 kt leeward rotor downdraft at 074°; hold north lateral bypass track."
    }
  },
  toastTitle: { zh: "方位准星已锁定目标", en: "Reticle Locked on Contact" },
  toastDesc: {
    zh: "已将 OBS-318 跨谷索塔相对高度与接近速率同步至主飞行显示器。",
    en: "OBS-318 wire span slant range and closure rate piped to primary flight display."
  },
  progressLabel: { zh: "全扇区地形高程网格缓存同步率", en: "Sector Elevation Mesh Sync" },
  progressValue: 91,
  filterChips: [
    { zh: "线缆障碍", en: "Wire Hazard" },
    { zh: "搜救信标", en: "SAR Beacon" },
    { zh: "风切变团", en: "Shear Cell" },
    { zh: "备降灯阵", en: "Approach Pad" }
  ],
  statusTags: [
    { zh: "发射锁定", en: "TX LOCKED" },
    { zh: "除冰恒温", en: "DOME WARM" },
    { zh: "夜视兼容", en: "NVG SAFE" }
  ],
  avatars: ["KP", "MR", "SL", "AV"],
  tableHeaders: {
    code: { zh: "呼号", en: "CALLSIGN" },
    item: { zh: "回波目标性质", en: "CONTACT TYPE" },
    group: { zh: "方位 / 斜距", en: "BRG / RNG" },
    status: { zh: "威胁等级", en: "STATUS" },
    metric: { zh: "相对高度", en: "REL ALT" }
  },
  tableRows: [
    {
      code: "OBS-318",
      name: { zh: "冰川垭口跨谷高压索塔", en: "Glacier Ridge Catenary Span" },
      category: { zh: "342° · 2.8 海里", en: "342° · 2.8 NM" },
      status: "warning",
      statusLabel: { zh: "越障告警", en: "WIRE ALERT" },
      metric: { zh: "+140 英尺", en: "+140 ft" }
    },
    {
      code: "SAR-04",
      name: { zh: "科考营地 406MHz 应急信标", en: "Expedition 406MHz Beacon" },
      category: { zh: "028° · 4.6 海里", en: "028° · 4.6 NM" },
      status: "active",
      statusLabel: { zh: "引导锁定", en: "HOMING" },
      metric: { zh: "-620 英尺", en: "-620 ft" }
    },
    {
      code: "WND-19",
      name: { zh: "背风坡下沉涡流切变锋", en: "Leeward Rotor Shear Cell" },
      category: { zh: "074° · 7.2 海里", en: "074° · 7.2 NM" },
      status: "warning",
      statusLabel: { zh: "绕飞建议", en: "BYPASS" },
      metric: { zh: "+380 英尺", en: "+380 ft" }
    },
    {
      code: "LZ-K2",
      name: { zh: "二号冰原前进补给起降坪", en: "Forward Firn Fueling Pad" },
      category: { zh: "295° · 9.4 海里", en: "295° · 9.4 NM" },
      status: "pending",
      statusLabel: { zh: "盲降待命", en: "GLIDESLOPE" },
      metric: { zh: "-1,120 英尺", en: "-1,120 ft" }
    }
  ],
  dialogTitle: { zh: "切换至线缆高敏窄波束越障模式？", en: "Engage 42 kHz Wire-Strike High-Gain Mode?" },
  dialogBody: {
    zh: "将扫描扇区收束至正前方 60° 并提升交叉极化增益，优先高亮直径 8mm 以上悬空钢缆与铁塔。",
    en: "Narrows forward azimuth scan to ±30° at maximum pulse repetition to highlight suspended cables and towers."
  },
  dialogConfirm: { zh: "确认切入高敏模式", en: "Confirm High-Gain Lock" },
  tooltipTrigger: { zh: "590nm 琥珀光谱说明", en: "590nm Phosphor Spec" },
  tooltipContent: {
    zh: "严格限制短波蓝光溢出，保护飞行员视网膜暗视觉恢复速度",
    en: "Eliminates short-wavelength blue spill to preserve dark-adapted scotopic acuity"
  },
  calendarMonth: { zh: "2026 年 12 月 · 高原挂飞定检与机队排班", en: "December 2026 · Alpine Flight-Test Schedule" },
  accordionItems: [
    {
      title: {
        zh: "为什么夜间航电与战术雷达偏爱暖琥珀色而非高饱和纯蓝色？",
        en: "Why use warm phosphor amber instead of saturated blue in dark cockpits?"
      },
      body: {
        zh: "人眼晶状体对短波蓝光容易产生夜间色差模糊，且强蓝光会迅速漂白视杆细胞；590nm 暖琥珀在低亮度下依然边缘锐利且不伤暗视力。",
        en: "Short-wavelength blue scatters inside the human lens and bleaches night vision, whereas 590 nm amber stays razor-sharp at low luminance."
      }
    },
    {
      title: {
        zh: "白昼雪原强反光环境下，这套界面的浅色模式如何保持可读性？",
        en: "How does the daylight mode stay legible under high-albedo snow glare?"
      },
      body: {
        zh: "白昼模式切换为防眩光暖米白航图底色配高对比纯黑墨字与国际航空橙焦点色，杜绝把荧光黄直接涂在白底上发灰。",
        en: "Daylight mode shifts to low-glare paper-chart ivory with deep black ink and high-contrast international aviation orange."
      }
    },
    {
      title: {
        zh: "KR-94 雷达吊舱能否直接改装至现役轻型救援直升机？",
        en: "Can the KR-94 pod retrofit onto existing light rescue helicopters?"
      },
      body: {
        zh: "整套收发前端仅重 3.8 公斤，可通过标准机鼻或机腹快拆挂点接入现有座舱多功能显示器。",
        en: "At 3.8 kg total mass, the sealed pod mounts to standard nose brackets and feeds existing ARINC-429 displays."
      }
    }
  ]
};
