import type { StyleSpecimenUniverse } from "@/core/styles";

export const hairlineGridSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "VERNIER",
  wallSubtitle: {
    zh: "维尼尔光学 · 全量组件样本墙",
    en: "Vernier Optics · Full Component Kit"
  },
  heroImgDark: "/styles/hairline-grid/hero-optic-dark.png",
  heroImgLight: "/styles/hairline-grid/hero-optic-light.png",
  heroCardTitle: { zh: "VNR-M4 双频激光测头", en: "VNR-M4 Dual-Frequency Head" },
  heroCardMeta: { zh: "殷钢基座 · 轴向重复精度 ±0.4 μm", en: "Invar-36 chassis · ±0.4 μm repeatability" },
  heroCardValue: "1550nm",
  displayHeadline: {
    zh: "强光野外与暗隧道下的微米读数。",
    en: "Sub-micron legibility from tunnel to daylight."
  },
  bodySample: {
    zh: "全量波长、位移、倾角与环境温压均采用等宽数字排印，消除高频相位采样刷新时的字符抖动，让工程人员一眼锁定漂移异常。",
    en: "Every wavelength, drift vector, and pressure reading locks to tabular figures so high-frequency phase telemetry stays steady under continuous sampling."
  },
  quoteSample: {
    zh: "在 240 米基线上消除 0.4 微米的读数歧义，依靠精密秩序而非视觉装饰。",
    en: "Eliminating 0.4-micron ambiguity across a 240 m baseline demands structural clarity, never surface ornament."
  },
  kpis: [
    { label: { zh: "轴向重复精度", en: "Repeatability" }, value: "±0.4 μm" },
    { label: { zh: "相干采样率", en: "Sample Rate" }, value: "2.40 M/s" },
    { label: { zh: "倾角分辨率", en: "Tilt Res." }, value: "0.0008°" }
  ],
  primaryCta: { zh: "启动激光锁相", en: "Lock Phase" },
  secondaryCta: { zh: "导出观测表", en: "Export RINEX" },
  dangerCta: { zh: "重置零点", en: "Reset Zero" },
  searchPlaceholder: { zh: "检索测站桩号、检定证书或历史闭合环…", en: "Search benchmark stations, certs, or loops…" },
  textareaPlaceholder: {
    zh: "记录隧道桩号区间、花岗岩基床工况或现场温压梯度备注…",
    en: "Log tunnel station range, bedrock conditions, or thermal gradient notes…"
  },
  inputLabel: { zh: "强制归心基准桩号", en: "Forced-Centering Station ID" },
  inputDefaultValue: "BSL-01-Z04",
  inputValidText: { zh: "基准桩坐标已就绪", en: "Station locked" },
  inputInvalidText: { zh: "请输入至少 4 位有效桩号", en: "Enter a valid station ID" },
  selectLabel: { zh: "参考激光波段", en: "Reference Laser Band" },
  selectOptions: [
    { zh: "1550.12 nm · 乙炔分子稳频主干", en: "1550.12 nm · Acetylene Locked" },
    { zh: "532.00 nm · 可见光准直引导", en: "532.00 nm · Visible Alignment" },
    { zh: "双波段同步外差解算", en: "Dual-Band Heterodyne Sync" }
  ],
  sliderLabel: { zh: "外差积分滤波时间", en: "Integration Window" },
  sliderUnit: " ms",
  stepperLabel: { zh: "并发观测测站数", en: "Active Stations" },
  switches: [
    { zh: "大气温压群折射率实时补偿", en: "Real-time Edlen atmospheric compensation" },
    { zh: "双轴石英液体倾角计自动归零", en: "Auto-zero dual-axis quartz tilt sensor" }
  ],
  checkboxes: [
    { zh: "同步写入 ISO 17123-4 原始校验头", en: "Append ISO 17123-4 raw audit header" },
    { zh: "自动保存断电前的干涉相位快照", en: "Persist interferometric snapshot on power loss" }
  ],
  radioOptions: [
    {
      title: { zh: "殷钢球棱镜精测", en: "Invar Retro-Prism" },
      meta: { zh: "重复精度 ±0.4 μm · 240 m", en: "±0.4 μm · up to 240 m" }
    },
    {
      title: { zh: "免棱镜表面直测", en: "Reflectorless Mode" },
      meta: { zh: "有效测程 180 m · 钢构/混凝土", en: "180 m · raw steel & concrete" }
    }
  ],
  tabs: [
    {
      label: { zh: "相位剖面", en: "Phase Profile" },
      summary: {
        zh: "查看基线各测站当前轴向位移、外差信噪比与乙炔参考腔锁相状态。",
        en: "Review per-station axial displacement, heterodyne SNR, and reference cell lock status."
      }
    },
    {
      label: { zh: "环境补偿", en: "Atmosphere" },
      summary: {
        zh: "实时接入现场温度、气压与湿度传感器，自动修正空气群折射率偏差。",
        en: "Ingest live temperature, barometric pressure, and humidity sensors for group index correction."
      }
    },
    {
      label: { zh: "检定证书", en: "Calibration" },
      summary: {
        zh: "保留每台测头在苏黎世光学实验室的溯源检定记录与周期复检提醒。",
        en: "Store Zurich metrology lab traceability records and scheduled recertification alerts."
      }
    }
  ],
  breadcrumbs: [
    { zh: "测绘控制台", en: "Console" },
    { zh: "长基线监测网", en: "Baseline Net" },
    { zh: "BSL-01 隧道环", en: "BSL-01 Ring" }
  ],
  commandItems: [
    { label: { zh: "执行全站外差单次采样", en: "Trigger Single Heterodyne Sweep" }, shortcut: "⌘R" },
    { label: { zh: "导出 RINEX 观测数据包", en: "Export RINEX Observation Log" }, shortcut: "⌘E" },
    { label: { zh: "切换 532nm 可见准直光", en: "Toggle 532nm Alignment Beam" }, shortcut: "⇧L" }
  ],
  alerts: {
    info: { zh: "参考稳频腔已完成预热，当前波段锁定于 1550.12 nm。", en: "Reference cell stabilized at 1550.12 nm." },
    success: { zh: "BSL-01 闭合环平差通过，全环最大残差 +0.42 μm。", en: "BSL-01 loop closure passed within +0.42 μm." },
    warning: { zh: "OSK-04 桥塔迎风侧瞬时风振接近 ±2.0 μm 警戒廊道。", en: "OSK-04 windward tower nearing ±2.0 μm corridor." },
    error: { zh: "S07 反射棱镜回波衰减至 18 dB，请检查现场遮挡物。", en: "S07 return signal dropped to 18 dB—inspect line of sight." }
  },
  toastTitle: { zh: "相位快照已归档", en: "Phase Snapshot Archived" },
  toastDesc: { zh: "批次 #4A10 共 8 组测站数据已写入本地防篡改日志。", en: "Batch #4A10 (8 stations) committed to immutable log." },
  progressLabel: { zh: "全环 24 小时稳定性巡检", en: "24h Ring Stability Sweep" },
  progressValue: 86,
  filterChips: [
    { zh: "1550nm 主干", en: "1550nm Primary" },
    { zh: "已锁相", en: "Phase Locked" },
    { zh: "地下花岗岩", en: "Granite Bed" },
    { zh: "ISO 17123-4", en: "ISO 17123-4" }
  ],
  statusTags: [
    { zh: "已锁相 99.99%", en: "Locked 99.99%" },
    { zh: "温压补偿中", en: "Compensating" },
    { zh: "待复检", en: "Due Audit" }
  ],
  avatars: ["ZH", "CR", "FR", "AR"],
  tableHeaders: {
    code: { zh: "测站编号", en: "Station" },
    item: { zh: "工程监测点", en: "Monitoring Site" },
    group: { zh: "基线长度", en: "Baseline" },
    status: { zh: "锁相状态", en: "Lock State" },
    metric: { zh: "轴向位移", en: "Axial ΔZ" }
  },
  tableRows: [
    {
      code: "BSL-01",
      name: { zh: "同步辐射环形隧道准直", en: "Synchrotron Ring Alignment" },
      category: { zh: "240 m · 瑞士巴塞尔", en: "240 m · Basel" },
      status: "active",
      statusLabel: { zh: "锁相正常", en: "Locked" },
      metric: "+0.42 μm"
    },
    {
      code: "TPE-09",
      name: { zh: "极紫外光刻洁净室微振台", en: "EUV Litho Isolation Stage" },
      category: { zh: "42 m · 主动气浮", en: "42 m · Air-Bearing" },
      status: "active",
      statusLabel: { zh: "锁相正常", en: "Locked" },
      metric: "±0.14 μm"
    },
    {
      code: "ZRH-03",
      name: { zh: "殷钢基线标定廊道", en: "Invar Calibration Corridor" },
      category: { zh: "120 m · 苏黎世实验室", en: "120 m · Zurich Lab" },
      status: "pending",
      statusLabel: { zh: "复检排期", en: "Scheduled" },
      metric: "+0.08 μm"
    },
    {
      code: "OSK-04",
      name: { zh: "跨海悬索主塔风振追踪", en: "Suspension Tower Wind Drift" },
      category: { zh: "165 m · 钢箱迎风侧", en: "165 m · Windward" },
      status: "warning",
      statusLabel: { zh: "临近廊道", en: "Near Limit" },
      metric: "-1.85 μm"
    }
  ],
  dialogTitle: { zh: "确认重置当前基准零点？", en: "Reset active baseline zero?" },
  dialogBody: {
    zh: "重置后将以当前时刻的 8 组测站相位均值作为新参考面，历史偏移曲线仍完整保留供回溯。",
    en: "Resets the active reference plane to the current 8-station mean while keeping historical curves intact."
  },
  dialogConfirm: { zh: "执行归零", en: "Confirm Zero" },
  tooltipTrigger: { zh: "折射率补偿公式", en: "Refractive Index" },
  tooltipContent: { zh: "按修正 Edlen 公式实时换算空气群折射率 n = 1.0002684", en: "Modified Edlen group index n = 1.0002684" },
  calendarMonth: { zh: "2026 年 12 月 · 复检排期", en: "Dec 2026 · Audit Schedule" },
  accordionItems: [
    {
      title: { zh: "雨雾或粉尘环境下如何保证测距精度？", en: "How is accuracy preserved in tunnel mist or dust?" },
      body: {
        zh: "采用 1550 nm 红外相干主干与双频外差解调，配合大气温压实时群折射率修正，在恶劣隧道内仍能稳定保持亚微米级重复精度。",
        en: "1550 nm coherent heterodyne demodulation paired with live pressure-temperature compensation maintains sub-micron stability in harsh tunnels."
      }
    },
    {
      title: { zh: "是否支持免装专有软件直接读取观测日志？", en: "Can logs be exported without proprietary desktop apps?" },
      body: {
        zh: "支持直接输出标准 RINEX 与纯文本 CSV 原始相位记录，也可通过内置命令行工具自动同步至本地科研集群。",
        en: "Exports standard RINEX and plain CSV phase tables directly, or streams straight to research clusters via CLI."
      }
    },
    {
      title: { zh: "殷钢光学基准腔的建议复检周期是多久？", en: "What is the recommended calibration interval?" },
      body: {
        zh: "常规隧道与桥梁工程建议每 12 个月执行一次实验室溯源复检，极紫外光刻洁净室场景建议每 6 个月核验一次。",
        en: "Every 12 months for civil infrastructure baselines, and every 6 months for EUV cleanroom vibration stages."
      }
    }
  ]
};
