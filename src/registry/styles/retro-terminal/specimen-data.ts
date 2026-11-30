import type { StyleSpecimenUniverse } from "@/core/styles";

export const retroTerminalSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "QHT-ARRAY",
  wallSubtitle: {
    zh: "冷湖射电阵 · 脉冲星测时与磷光终端组件墙",
    en: "Qaidam Pulsar Array · CRT Telemetry & CLI Kit"
  },
  heroImgLight: "/styles/retro-terminal/crt-phosphor-scope.png",
  heroImgDark: "/styles/retro-terminal/dish-array-night.png",
  heroCardTitle: {
    zh: "21cm 氢谱线液氦致冷接收前端 · Cryo-LNA",
    en: "21cm Hydrogen-Line Cryogenic Receiver Unit"
  },
  heroCardMeta: {
    zh: "海拔 4,200 米三面 16m 抛物面组阵 · 14.2 K 极低热噪底",
    en: "4,200m plateau 3×16m parabolic array · 14.2 K system noise floor"
  },
  heroCardValue: { zh: "1420 MHz", en: "1420 MHz" },
  displayHeadline: {
    zh: "零修饰全等宽字符矩阵，直读四千光年外的毫秒脉冲。",
    en: "Zero-ornament monospace telemetry locked to millisecond pulsars."
  },
  bodySample: {
    zh: "冷湖射电测时台采用纯等宽网格与 0px 直角线框：暗色对应暗室 P31 磷绿阴极射线屏，浅色对应连续走纸绿格电传记录单，杜绝模糊发光干扰长夜值守。",
    en: "Engineered around fixed-pitch character cells and 0px orthogonal frames: P31 green phosphor in dark control rooms and tractor-feed greenbar teletype paper by day."
  },
  quoteSample: {
    zh: "仪器界面不需要讨好眼球的圆滑渐变，每一个字符格都只对纳秒级到达时间负责。",
    en: "Observatory consoles have zero room for decorative gradients; every character cell answers strictly to nanosecond arrival precision."
  },
  kpis: [
    { label: { zh: "氢线中心频率", en: "H-I Center Freq" }, value: { zh: "1420 MHz", en: "1420 MHz" } },
    { label: { zh: "测时残差精度", en: "Timing Residual" }, value: { zh: "84 纳秒", en: "84 ns" } },
    { label: { zh: "冷头工作温度", en: "Cryo Stage" }, value: { zh: "14.2 K", en: "14.2 K" } }
  ],
  primaryCta: { zh: "[锁定脉冲源]", en: "[LOCK PULSAR]" },
  secondaryCta: { zh: "[注入校准噪源]", en: "[NOISE CAL]" },
  dangerCta: { zh: "[天线紧急归顶]", en: "[STOW ZENITH]" },
  searchPlaceholder: {
    zh: "输入脉冲星 J2000 编号、赤经赤纬或频段代码…",
    en: "Query pulsar J2000 ID, RA/DEC, or receiver band…"
  },
  textareaPlaceholder: {
    zh: "录入当班射电观测手记、太阳风色散异常或设备巡检电文…",
    en: "Enter shift observer log, solar-wind DM anomaly, or dish maintenance note…"
  },
  inputLabel: { zh: "测时目标源星表呼号", en: "Target Ephemeris Callsign" },
  inputDefaultValue: "PSR-B1937+21",
  inputValidText: { zh: "[仰角 58.2° · 在视场跟踪窗口内]", en: "[EL 58.2° · TARGET IN SLEW WINDOW]" },
  inputInvalidText: { zh: "[星表未收录 · 格式示例 PSR-B1937+21]", en: "[UNKNOWN SOURCE · e.g. PSR-B1937+21]" },
  selectLabel: { zh: "数字后端消色散波段", en: "FPGA Dedispersion Band" },
  selectOptions: [
    { zh: "L-BAND · 1420.4 MHz 中性氢谱线", en: "L-BAND · 1420.4 MHz Neutral Hydrogen" },
    { zh: "S-BAND · 2250.0 MHz 双极化测时通道", en: "S-BAND · 2250.0 MHz Dual-Pol Timing" },
    { zh: "X-BAND · 8400.0 MHz 深空巨脉冲窄带", en: "X-BAND · 8400.0 MHz Giant-Pulse Feed" }
  ],
  sliderLabel: { zh: "接收机中频链路增益", en: "IF Receiver Chain Gain" },
  sliderUnit: { zh: " dB", en: " dB" },
  stepperLabel: { zh: "组阵联测天线面数", en: "Active Dishes" },
  switches: [
    { zh: "启用 FPGA 实时卫星窄带射频干扰陷波", en: "Engage real-time FPGA satellite RFI notch" },
    { zh: "叠加 3% P31 阴极射线栅格扫描线参考", en: "Overlay 3% P31 CRT raster scanline graticule" }
  ],
  checkboxes: [
    { zh: "同步比对主动氢原子钟与北斗共视授时脉冲", en: "Cross-lock H-maser 1PPS against GNSS common-view" },
    { zh: "每十分钟向国际脉冲星测时阵自动发报 TOA", en: "Transmit folded TOA frames to IPTA mirror every 10m" }
  ],
  radioOptions: [
    {
      title: { zh: "[相干消色散折叠模式]", en: "[COHERENT FOLDING]" },
      meta: { zh: "8192 通道 · 纳秒级到达时间测量", en: "8192 channels · Sub-100ns TOA precision" }
    },
    {
      title: { zh: "[基带高速原始采样模式]", en: "[RAW BASEBAND CAPTURE]" },
      meta: { zh: "3.2 GB/s · 捕捉瞬态快速射电暴", en: "3.2 GB/s · Single-pulse FRB transient trigger" }
    }
  ],
  tabs: [
    {
      label: { zh: "[接收链路]", en: "[RF CHAIN]" },
      summary: {
        zh: "16 米正馈抛物面经波纹馈源直入 14K 液氦低噪放，光纤回传至地下屏蔽机房完成 8192 通道实时折叠。",
        en: "16m prime-focus dishes feed 14K cryogenic LNAs over phase-stabilized fiber into shielded underground FPGA racks."
      }
    },
    {
      label: { zh: "[时钟基准]", en: "[MASER 1PPS]" },
      summary: {
        zh: "双冗余主动氢原子钟置于恒温花岗岩基坑内，为每一帧脉冲到达时间打上皮秒级硬件时标。",
        en: "Dual active hydrogen masers in thermally isolated bedrock vaults stamp every pulse arrival to picosecond stability."
      }
    },
    {
      label: { zh: "[走纸电传]", en: "[GREENBAR]" },
      summary: {
        zh: "白昼值班切换为低反光工业淡绿格连续打印纸配色，长时间核对星历残差表不刺眼。",
        en: "Daytime shifts switch to continuous greenbar plotter stock tones for fatigue-free ephemeris auditing."
      }
    }
  ],
  breadcrumbs: [
    { zh: "QHT-ARRAY", en: "QHT-ARRAY" },
    { zh: "L-BAND-1420", en: "L-BAND-1420" },
    { zh: "PSR-B1937+21", en: "PSR-B1937+21" }
  ],
  commandItems: [
    { label: { zh: "slew --source PSR-B1937+21 --lock", en: "slew --source PSR-B1937+21 --lock" }, shortcut: "^L" },
    { label: { zh: "cal --noise-diode 10hz --verify", en: "cal --noise-diode 10hz --verify" }, shortcut: "^K" },
    { label: { zh: "dump --toa-format tempo2 --stdout", en: "dump --toa-format tempo2 --stdout" }, shortcut: "^D" }
  ],
  alerts: {
    info: {
      zh: "[UTC 14:20] 三号天线方位俯仰伺服已完成风载补偿，指向误差 1.8 角秒。",
      en: "[UTC 14:20] Dish-3 servo wind-load trim active; pointing RMS 1.8 arcsec."
    },
    success: {
      zh: "[LOCKED] PSR J0437-4715 连续 4096 周期积分信噪比达 +38.4 dB。",
      en: "[LOCKED] PSR J0437-4715 folded SNR reached +38.4 dB over 4096 turns."
    },
    warning: {
      zh: "[WIND-WARN] 高原阵地瞬时阵风 14.2 m/s，超过 18 m/s 将自动转入天顶驻留保护。",
      en: "[WIND-WARN] Plateau gusts at 14.2 m/s; auto-zenith stow triggers at 18.0 m/s."
    },
    error: {
      zh: "[RFI-TRIP] 1575 MHz 频点检出短时强过境干扰，已将该子带标记剔除。",
      en: "[RFI-TRIP] Transient saturation on sub-band 412; channel masked from sum."
    }
  },
  toastTitle: { zh: "[TOA 电文已签发]", en: "[TOA TELEGRAM DISPATCHED]" },
  toastDesc: {
    zh: "本轮 TEMPO2 测时残差帧已写入冷湖磁带库（校验和 9F4A）。",
    en: "TEMPO2 arrival-time frame committed to LTO tape vault (CRC 9F4A)."
  },
  progressLabel: { zh: "4096 周期相干消色散积分进度", en: "4096-Turn Coherent Integration" },
  progressValue: 88,
  filterChips: [
    { zh: "[1420MHz]", en: "[1420MHz]" },
    { zh: "[毫秒源]", en: "[MSP]" },
    { zh: "[液氦冷头]", en: "[14K-LNA]" },
    { zh: "[氢钟锁定]", en: "[MASER]" }
  ],
  statusTags: [
    { zh: "[TRACKING]", en: "[TRACKING]" },
    { zh: "[CAL-OK]", en: "[CAL-OK]" },
    { zh: "[RFI-MASK]", en: "[RFI-MASK]" }
  ],
  avatars: ["V7", "K2", "M9", "R4"],
  tableHeaders: {
    code: { zh: "星表源号", en: "SOURCE" },
    item: { zh: "自转特征与波段", en: "SPIN & BAND" },
    group: { zh: "色散量 DM", en: "DM (pc/cm³)" },
    status: { zh: "锁定状态", en: "LOCK" },
    metric: { zh: "信噪比", en: "SNR" }
  },
  tableRows: [
    {
      code: "B1937+21",
      name: { zh: "1.557 ms · L波段 21cm 氢线", en: "1.557 ms · L-Band 21cm H-I" },
      category: { zh: "71.04 pc/cm³", en: "71.04 pc/cm³" },
      status: "active",
      statusLabel: { zh: "[LOCKED]", en: "[LOCKED]" },
      metric: { zh: "+31.8 dB", en: "+31.8 dB" }
    },
    {
      code: "J0437-47",
      name: { zh: "5.757 ms · S波段引力波基准", en: "5.757 ms · S-Band PTA Ref" },
      category: { zh: "2.64 pc/cm³", en: "2.64 pc/cm³" },
      status: "active",
      statusLabel: { zh: "[LOCKED]", en: "[LOCKED]" },
      metric: { zh: "+38.4 dB", en: "+38.4 dB" }
    },
    {
      code: "B0531+21",
      name: { zh: "33.39 ms · X波段蟹状巨脉冲", en: "33.39 ms · X-Band Crab Giant" },
      category: { zh: "56.77 pc/cm³", en: "56.77 pc/cm³" },
      status: "active",
      statusLabel: { zh: "[GIANT-RX]", en: "[GIANT-RX]" },
      metric: { zh: "+42.1 dB", en: "+42.1 dB" }
    },
    {
      code: "J1713+07",
      name: { zh: "4.570 ms · 双波段色散校准", en: "4.570 ms · Dual-Band DM Cal" },
      category: { zh: "15.99 pc/cm³", en: "15.99 pc/cm³" },
      status: "warning",
      statusLabel: { zh: "[SLEWING]", en: "[SLEWING]" },
      metric: { zh: "+19.2 dB", en: "+19.2 dB" }
    }
  ],
  dialogTitle: { zh: "[确认执行三面抛物面同步转向？]", en: "[EXECUTE 3-DISH SYNCHRONIZED SLEW?]" },
  dialogBody: {
    zh: "一号至三号 16m 天线将以 0.8°/s 角速度转向 PSR B0531+21，期间自动闭锁噪声二极管校准源。",
    en: "Dishes 1–3 will slew at 0.8 deg/s to AZ 112.0 / EL 71.5 while blanking the calibration noise diode."
  },
  dialogConfirm: { zh: "[确认转向 · EXEC]", en: "[EXECUTE SLEW]" },
  tooltipTrigger: { zh: "[P31 磷光说明]", en: "[P31 PHOSPHOR]" },
  tooltipContent: {
    zh: "复刻经典示波器 528nm 峰值绿光余晖与低反光走纸电传格",
    en: "528nm P31 oscilloscope phosphor paired with greenbar plotter paper"
  },
  calendarMonth: { zh: "2026-12 · 冷湖阵地联测窗口星历", en: "2026-12 · EPHEMERIS OBSERVING LOG" },
  accordionItems: [
    {
      title: {
        zh: "[Q1] 为什么终端风格严禁给正文小字添加重度霓虹外发光？",
        en: "[Q1] Why omit heavy neon text-shadow bloom on body characters?"
      },
      body: {
        zh: "真实实验室高分辨率单色监视器追求锐利点阵边缘；过度光晕会让密集等宽参数表糊成一片。",
        en: "Precision monochrome monitors prized crisp character strokes; blurry glow haloes ruin dense tabular legibility."
      }
    },
    {
      title: {
        zh: "[Q2] 浅色模式下的「淡绿走纸电传」还原了什么真实工程媒介？",
        en: "[Q2] What physical medium inspires the light-mode palette?"
      },
      body: {
        zh: "源自二十世纪天文台与大型机房使用的绿白相间穿孔连续打印纸，在明亮日光灯下核对数千行星历最护眼。",
        en: "Modeled after tractor-fed greenbar fanfold paper used in observatory teletypes to track rows without eye strain."
      }
    },
    {
      title: {
        zh: "[Q3] 扫描线纹理应该控制在什么透明度以内？",
        en: "[Q3] What opacity ceiling keeps CRT scanlines usable?"
      },
      body: {
        zh: "全局栅格线严格压制在 3.5% 透明度以下，仅在近看时提供阴极射线质感而不干扰代码阅读。",
        en: "Capping scanline alpha below 3.5% preserves tactile CRT texture without interfering with fine punctuation."
      }
    }
  ]
};
