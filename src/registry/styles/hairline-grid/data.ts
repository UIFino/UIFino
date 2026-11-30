export interface PartnerInstitute {
  readonly id: string;
  readonly name: string;
  readonly deptZh: string;
  readonly deptEn: string;
  readonly emblem: "ring" | "cross" | "prism" | "truss" | "axis" | "orbit";
}

export const PARTNER_INSTITUTES: readonly PartnerInstitute[] = [
  {
    id: "cern",
    name: "CERN",
    deptZh: "束流准直测量组",
    deptEn: "BEAMLINE SURVEY",
    emblem: "ring"
  },
  {
    id: "eth",
    name: "ETH ZÜRICH",
    deptZh: "精密结构实验室",
    deptEn: "STRUCTURAL LAB",
    emblem: "cross"
  },
  {
    id: "fraunhofer",
    name: "FRAUNHOFER",
    deptZh: "物理测量研究所",
    deptEn: "IPM METROLOGY",
    emblem: "prism"
  },
  {
    id: "arup",
    name: "ARUP",
    deptZh: "大跨度几何工程",
    deptEn: "LONG-SPAN GEOM",
    emblem: "truss"
  },
  {
    id: "snohetta",
    name: "SNØHETTA",
    deptZh: "建筑形变监测组",
    deptEn: "TECTONIC ARCH",
    emblem: "axis"
  },
  {
    id: "jaxa",
    name: "JAXA",
    deptZh: "轨道天线展开部",
    deptEn: "ORBITAL OPTICS",
    emblem: "orbit"
  }
];

export interface ToleranceSpec {
  readonly code: string;
  readonly value: string;
  readonly unitNote: string;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly detailZh: string;
  readonly detailEn: string;
}

export const TOLERANCE_SPECS: readonly ToleranceSpec[] = [
  {
    code: "repeatability",
    value: "±0.4",
    unitNote: "μm",
    labelZh: "轴向干涉重复精度",
    labelEn: "Axial Repeatability",
    detailZh: "50m 殷钢基线双频锁相",
    detailEn: "50m Invar heterodyne lock"
  },
  {
    code: "point-rate",
    value: "2.40",
    unitNote: "M/s",
    labelZh: "相干相位采样吞吐",
    labelEn: "Coherent Point Rate",
    detailZh: "固态双楔形棱镜零畸变",
    detailEn: "Solid-state Risley scan"
  },
  {
    code: "prism-free",
    value: "180",
    unitNote: "m",
    labelZh: "免棱镜直测半径",
    labelEn: "Prism-Free Radius",
    detailZh: "粗糙混凝土与暗色钢构",
    detailEn: "Raw concrete & dark steel"
  },
  {
    code: "tilt-res",
    value: "0.0008",
    unitNote: "deg",
    labelZh: "双轴倾角绝对分辨",
    labelEn: "Dual-Axis Tilt Res",
    detailZh: "石英液体电容重力基准",
    detailEn: "Quartz fluidic gravity ref"
  }
];

export interface StationPoint {
  readonly id: string;
  readonly x: number;
  readonly yPhase: number;
  readonly ySpectral: number;
  readonly deltaUm: number;
  readonly snrDb: number;
  readonly coherence: string;
}

export interface FieldBaselineSpec {
  readonly code: string;
  readonly nameZh: string;
  readonly nameEn: string;
  readonly locZh: string;
  readonly locEn: string;
  readonly spanMeters: number;
  readonly peakDelta: string;
  readonly tempC: number;
  readonly pressureHpa: number;
  readonly refractiveIndex: string;
  readonly cliCmd: string;
  readonly phasePath: string;
  readonly phaseArea: string;
  readonly spectralPath: string;
  readonly spectralArea: string;
  readonly stations: readonly StationPoint[];
}

export const FIELD_BASELINES: readonly FieldBaselineSpec[] = [
  {
    code: "BSL-01",
    nameZh: "同步辐射环形隧道准直",
    nameEn: "Synchrotron Tunnel Alignment",
    locZh: "瑞士巴塞尔 · 地下 38m 花岗岩基床",
    locEn: "Basel CH · -38m Granite Bedrock",
    spanMeters: 240,
    peakDelta: "+0.42 μm",
    tempC: 20.4,
    pressureHpa: 1014.8,
    refractiveIndex: "1.0002684",
    cliCmd: "vernier align --site bsl-01 --heterodyne",
    phasePath:
      "M 48 101 C 84 96, 106 84, 142 86 C 184 88, 212 114, 254 110 C 296 106, 326 74, 366 76 C 406 78, 438 104, 478 98 C 506 94, 522 90, 540 92",
    phaseArea:
      "M 48 101 C 84 96, 106 84, 142 86 C 184 88, 212 114, 254 110 C 296 106, 326 74, 366 76 C 406 78, 438 104, 478 98 C 506 94, 522 90, 540 92 L 540 164 L 48 164 Z",
    spectralPath:
      "M 48 133 C 86 130, 112 118, 142 120 C 180 122, 216 138, 254 132 C 294 126, 330 98, 366 102 C 404 106, 442 128, 478 124 C 506 121, 522 126, 540 128",
    spectralArea:
      "M 48 133 C 86 130, 112 118, 142 120 C 180 122, 216 138, 254 132 C 294 126, 330 98, 366 102 C 404 106, 442 128, 478 124 C 506 121, 522 126, 540 128 L 540 164 L 48 164 Z",
    stations: [
      { id: "S01", x: 62, yPhase: 99, ySpectral: 132, deltaUm: -0.08, snrDb: 48.2, coherence: "99.97%" },
      { id: "S02", x: 126, yPhase: 86, ySpectral: 120, deltaUm: 0.28, snrDb: 49.1, coherence: "99.98%" },
      { id: "S03", x: 192, yPhase: 98, ySpectral: 128, deltaUm: -0.04, snrDb: 48.7, coherence: "99.96%" },
      { id: "S04", x: 258, yPhase: 110, ySpectral: 132, deltaUm: -0.31, snrDb: 47.9, coherence: "99.95%" },
      { id: "S05", x: 326, yPhase: 84, ySpectral: 109, deltaUm: 0.34, snrDb: 49.4, coherence: "99.99%" },
      { id: "S06", x: 392, yPhase: 82, ySpectral: 108, deltaUm: 0.42, snrDb: 49.6, coherence: "99.99%" },
      { id: "S07", x: 458, yPhase: 100, ySpectral: 125, deltaUm: -0.11, snrDb: 48.5, coherence: "99.97%" },
      { id: "S08", x: 524, yPhase: 92, ySpectral: 127, deltaUm: 0.16, snrDb: 48.9, coherence: "99.98%" }
    ]
  },
  {
    code: "OSK-04",
    nameZh: "跨海悬索主塔风振追踪",
    nameEn: "Suspension Pylon Wind Drift",
    locZh: "大阪湾 · 165m 钢箱主塔迎风侧",
    locEn: "Osaka Bay JP · 165m Steel Pylon",
    spanMeters: 165,
    peakDelta: "-1.85 μm",
    tempC: 16.8,
    pressureHpa: 1008.3,
    refractiveIndex: "1.0002719",
    cliCmd: "vernier align --site osk-04 --wind-comp",
    phasePath:
      "M 48 94 C 82 108, 110 128, 142 126 C 182 124, 214 82, 254 78 C 296 74, 328 132, 366 136 C 404 140, 440 94, 478 88 C 506 84, 522 96, 540 104",
    phaseArea:
      "M 48 94 C 82 108, 110 128, 142 126 C 182 124, 214 82, 254 78 C 296 74, 328 132, 366 136 C 404 140, 440 94, 478 88 C 506 84, 522 96, 540 104 L 540 164 L 48 164 Z",
    spectralPath:
      "M 48 122 C 84 126, 112 104, 142 106 C 182 108, 216 132, 254 126 C 294 120, 330 88, 366 90 C 404 92, 442 120, 478 118 C 506 116, 522 122, 540 124",
    spectralArea:
      "M 48 122 C 84 126, 112 104, 142 106 C 182 108, 216 132, 254 126 C 294 120, 330 88, 366 90 C 404 92, 442 120, 478 118 C 506 116, 522 122, 540 124 L 540 164 L 48 164 Z",
    stations: [
      { id: "S01", x: 62, yPhase: 98, ySpectral: 123, deltaUm: 0.12, snrDb: 45.8, coherence: "99.91%" },
      { id: "S02", x: 126, yPhase: 124, ySpectral: 108, deltaUm: -1.24, snrDb: 45.2, coherence: "99.89%" },
      { id: "S03", x: 192, yPhase: 106, ySpectral: 118, deltaUm: -0.38, snrDb: 46.1, coherence: "99.92%" },
      { id: "S04", x: 258, yPhase: 78, ySpectral: 126, deltaUm: 1.14, snrDb: 46.7, coherence: "99.94%" },
      { id: "S05", x: 326, yPhase: 116, ySpectral: 98, deltaUm: -0.92, snrDb: 45.4, coherence: "99.90%" },
      { id: "S06", x: 392, yPhase: 134, ySpectral: 94, deltaUm: -1.85, snrDb: 44.9, coherence: "99.88%" },
      { id: "S07", x: 458, yPhase: 94, ySpectral: 118, deltaUm: 0.36, snrDb: 46.4, coherence: "99.93%" },
      { id: "S08", x: 524, yPhase: 101, ySpectral: 123, deltaUm: -0.09, snrDb: 46.8, coherence: "99.95%" }
    ]
  },
  {
    code: "TPE-09",
    nameZh: "极紫外光刻洁净室微振台",
    nameEn: "EUV Lithography Isolation Slab",
    locZh: "新竹科学园 · 主动气浮隔振华夫板",
    locEn: "Hsinchu TW · Active Air-Spring Slab",
    spanMeters: 42,
    peakDelta: "±0.14 μm",
    tempC: 22.0,
    pressureHpa: 1016.0,
    refractiveIndex: "1.0002661",
    cliCmd: "vernier align --site tpe-09 --sub-nm",
    phasePath:
      "M 48 98 C 84 96, 110 101, 142 99 C 184 97, 214 94, 254 96 C 296 98, 326 102, 366 99 C 406 96, 438 95, 478 98 C 506 99, 522 97, 540 98",
    phaseArea:
      "M 48 98 C 84 96, 110 101, 142 99 C 184 97, 214 94, 254 96 C 296 98, 326 102, 366 99 C 406 96, 438 95, 478 98 C 506 99, 522 97, 540 98 L 540 164 L 48 164 Z",
    spectralPath:
      "M 48 144 C 84 143, 112 140, 142 141 C 182 142, 216 145, 254 143 C 294 141, 330 138, 366 139 C 404 140, 442 143, 478 142 C 506 141, 522 143, 540 144",
    spectralArea:
      "M 48 144 C 84 143, 112 140, 142 141 C 182 142, 216 145, 254 143 C 294 141, 330 138, 366 139 C 404 140, 442 143, 478 142 C 506 141, 522 143, 540 144 L 540 164 L 48 164 Z",
    stations: [
      { id: "S01", x: 62, yPhase: 97, ySpectral: 143, deltaUm: 0.05, snrDb: 51.4, coherence: "99.99%" },
      { id: "S02", x: 126, yPhase: 100, ySpectral: 140, deltaUm: -0.06, snrDb: 51.6, coherence: "99.99%" },
      { id: "S03", x: 192, yPhase: 96, ySpectral: 142, deltaUm: 0.09, snrDb: 51.8, coherence: "99.99%" },
      { id: "S04", x: 258, yPhase: 96, ySpectral: 143, deltaUm: 0.14, snrDb: 52.1, coherence: "99.99%" },
      { id: "S05", x: 326, yPhase: 101, ySpectral: 139, deltaUm: -0.08, snrDb: 51.7, coherence: "99.99%" },
      { id: "S06", x: 392, yPhase: 97, ySpectral: 140, deltaUm: 0.07, snrDb: 51.9, coherence: "99.99%" },
      { id: "S07", x: 458, yPhase: 97, ySpectral: 142, deltaUm: 0.04, snrDb: 51.5, coherence: "99.99%" },
      { id: "S08", x: 524, yPhase: 98, ySpectral: 144, deltaUm: -0.02, snrDb: 51.8, coherence: "99.99%" }
    ]
  }
];

export const CAVITY_SPECS = [
  {
    code: "fused-silica",
    keyZh: "分光镜组材质",
    keyEn: "Beam-Splitter Cube",
    valZh: "康宁超低膨胀熔融石英（无胶光胶键合）",
    valEn: "Zero-expansion fused silica, optical-contact bonded"
  },
  {
    code: "invar-core",
    keyZh: "腔体热膨胀基准",
    keyEn: "Thermal Datum Core",
    valZh: "整块殷钢 Invar-36 五轴同心铣削（CTE < 1.2 ppm/K）",
    valEn: "Monolithic CNC Invar-36 block (CTE < 1.2 ppm/K)"
  },
  {
    code: "c2h2-seed",
    keyZh: "稳频参考光源",
    keyEn: "Frequency Reference",
    valZh: "1550.12 nm 乙炔分子吸收池锁频窄线宽激光",
    valEn: "1550.12 nm C2H2 gas-cell locked narrow-linewidth seed"
  },
  {
    code: "ip67-purge",
    keyZh: "野外密封等级",
    keyEn: "Field Sealing",
    valZh: "IP67 正压高纯干氮密封腔（-25°C 至 +55°C）",
    valEn: "IP67 dry-nitrogen purged housing (-25°C to +55°C)"
  }
] as const;

export const SCHEMATIC_MODULES = [
  {
    fig: "heterodyne-fig",
    kind: "heterodyne" as const,
    titleZh: "双频正交外差锁相",
    titleEn: "Dual-Frequency Heterodyne",
    descZh: "参考光路与测量光路经正交偏振分光，将微米位移转化为兆赫兹级外差拍频相位差，彻底免疫环境杂散光干扰。",
    descEn:
      "Orthogonal reference and target beams beat on balanced InGaAs photodiodes, resolving sub-micron path shifts immune to ambient glare."
  },
  {
    fig: "risley-fig",
    kind: "risley" as const,
    titleZh: "固态双楔形棱镜偏转",
    titleEn: "Solid-State Risley Steering",
    descZh: "以两片反向旋转的超精密石英楔形棱镜替代传统高速旋转多面镜，消除轴承机械磨损与高速点云运动畸变。",
    descEn:
      "Counter-rotating fused-silica wedge prisms steer the beam without spinning gimbal mirrors, eliminating bearing wear and motion skew."
  },
  {
    fig: "geodetic-fig",
    kind: "geodetic" as const,
    titleZh: "多测站大气折射率平差",
    titleEn: "Geodetic Refractive Solver",
    descZh: "多台测绘头自动组网互瞄闭合环，实时反演隧道与海面温压梯度引起的空气群折射率微变并现场解算补偿。",
    descEn:
      "Closed-loop multi-station sightlines invert local temperature-pressure air refractive gradients in real time across long spans."
  }
] as const;
