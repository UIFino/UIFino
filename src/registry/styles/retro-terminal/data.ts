export type PulsarId = "B1937" | "J0437" | "B0531" | "J1713";
export type TeletypeLevel = "ALL" | "LOCK" | "WARN";

export interface PulsarTarget {
  readonly id: PulsarId;
  readonly psrName: string;
  readonly constellationZh: string;
  readonly constellationEn: string;
  readonly periodMs: string;
  readonly freqMhz: string;
  readonly bandCode: string;
  readonly dmValue: string;
  readonly snrDb: string;
  readonly azEl: string;
  readonly statusTag: string;
  readonly noteZh: string;
  readonly noteEn: string;
  readonly svgPath: string;
}

export const PULSAR_TARGETS: readonly PulsarTarget[] = [
  {
    id: "B1937",
    psrName: "PSR B1937+21",
    constellationZh: "狐狸座 · 首颗毫秒脉冲星",
    constellationEn: "Vulpecula · Millisecond Standard",
    periodMs: "1.5578 ms",
    freqMhz: "1420.405 MHz",
    bandCode: "L-BAND H-I",
    dmValue: "71.04 pc/cm³",
    snrDb: "+31.8 dB",
    azEl: "AZ 241.4° / EL 58.2°",
    statusTag: "[PHASE-LOCKED]",
    noteZh:
      "每秒自转 642 圈的高稳定度中子星射电源，氢原子 21 厘米谱线消色散折叠后呈现极锐利双峰。",
    noteEn:
      "Spinning 642 times per second; coherent dedispersion across the 21cm hydrogen line yields a razor-sharp main pulse and interpulse.",
    svgPath:
      "M 0,92 L 65,91 L 88,89 L 102,76 L 114,16 L 126,78 L 142,90 L 185,91 L 202,85 L 214,48 L 226,86 L 250,91 L 320,92"
  },
  {
    id: "J0437",
    psrName: "PSR J0437-4715",
    constellationZh: "绘架座 · 近邻引力波测时阵源",
    constellationEn: "Pictor · PTA Timing Calibrator",
    periodMs: "5.7575 ms",
    freqMhz: "2250.000 MHz",
    bandCode: "S-BAND CRYOGENIC",
    dmValue: "2.64 pc/cm³",
    snrDb: "+38.4 dB",
    azEl: "AZ 176.8° / EL 34.6°",
    statusTag: "[SUB-100NS RMS]",
    noteZh:
      "距离太阳系仅 510 光年的高亮白矮星伴星脉冲双星，长期到达时间残差稳定在百纳秒以内。",
    noteEn:
      "Bright binary millisecond pulsar at 156 parsecs delivering sub-100ns time-of-arrival stability across cryogenic S-band receivers.",
    svgPath:
      "M 0,92 L 78,91 L 106,84 L 128,62 L 148,12 L 168,58 L 188,83 L 220,90 L 320,92"
  },
  {
    id: "B0531",
    psrName: "PSR B0531+21",
    constellationZh: "金牛座 · 蟹状星云巨脉冲源",
    constellationEn: "Taurus · Crab Nebula Giant Pulses",
    periodMs: "33.392 ms",
    freqMhz: "8400.000 MHz",
    bandCode: "X-BAND DEEP-SPACE",
    dmValue: "56.77 pc/cm³",
    snrDb: "+42.1 dB",
    azEl: "AZ 112.0° / EL 71.5°",
    statusTag: "[GIANT-PULSE]",
    noteZh:
      "1054 年超新星遗迹核心年轻中子星，偶发超强纳秒级巨脉冲，用于校准全阵氢原子钟同步零点。",
    noteEn:
      "Young remnant of SN 1054 emitting sporadic nanosecond giant bursts used to synchronize hydrogen-maser clock baselines across all dishes.",
    svgPath:
      "M 0,92 L 52,92 L 84,90 L 95,82 L 104,8 L 112,84 L 138,91 L 210,91 L 222,68 L 232,91 L 320,92"
  },
  {
    id: "J1713",
    psrName: "PSR J1713+0737",
    constellationZh: "武仙座 · 双波段星际色散基准",
    constellationEn: "Hercules · Dual-Band DM Standard",
    periodMs: "4.5701 ms",
    freqMhz: "1420.405 MHz",
    bandCode: "L/S DUAL-BAND",
    dmValue: "15.99 pc/cm³",
    snrDb: "+35.6 dB",
    azEl: "AZ 198.2° / EL 63.4°",
    statusTag: "[DM-CALIBRATED]",
    noteZh:
      "国际脉冲星测时阵核心一级校准源，跨 L 与 S 双波段联测反演太阳风等离子体色散涨落。",
    noteEn:
      "Primary international timing array standard monitored simultaneously across L and S bands to track solar-wind plasma dispersion.",
    svgPath:
      "M 0,92 L 94,91 L 122,87 L 138,54 L 152,18 L 166,56 L 182,88 L 230,91 L 320,92"
  }
];

export interface TeletypeFrame {
  readonly id: string;
  readonly utc: string;
  readonly level: Exclude<TeletypeLevel, "ALL">;
  readonly module: string;
  readonly msgZh: string;
  readonly msgEn: string;
}

export const INITIAL_TELETYPE_FRAMES: readonly TeletypeFrame[] = [
  {
    id: "f-1",
    utc: "14:18:02Z",
    level: "LOCK",
    module: "MASER-CLK",
    msgZh: "主动氢原子钟相位锁定完成，日漂移率 < 2.0e-15",
    msgEn: "Active H-maser reference locked; fractional drift < 2.0e-15"
  },
  {
    id: "f-2",
    utc: "14:18:49Z",
    level: "LOCK",
    module: "CRYO-LNA",
    msgZh: "杜瓦冷头工作温度稳定于 14.2 K，L 波段系统噪声 18 K",
    msgEn: "Cryogenic LNA stage stabilized at 14.2 K; Tsys measured at 18 K"
  },
  {
    id: "f-3",
    utc: "14:19:15Z",
    level: "WARN",
    module: "RFI-NOTCH",
    msgZh: "检测到 1575.4 MHz 导航过境窄带干扰，硬件陷波器已自动旁路抑制",
    msgEn: "Narrowband satellite pass at 1575.4 MHz notched (-36 dB) in FPGA"
  },
  {
    id: "f-4",
    utc: "14:20:04Z",
    level: "LOCK",
    module: "DEDISP-8K",
    msgZh: "PSR B1937+21 完成 4096 周期相干消色散积分，TOA 电报已归档",
    msgEn: "Coherent 4096-fold profile integrated for B1937+21; TOA frame archived"
  }
];
