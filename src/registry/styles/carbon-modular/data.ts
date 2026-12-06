export interface TrainsetUnit {
  readonly id: "rabe04" | "rabe11" | "rabe19";
  readonly unitCode: string;
  readonly corridor: { readonly zh: string; readonly en: string };
  readonly speedKmh: string;
  readonly pantographMm: string;
  readonly bogieTempC: string;
  readonly depotBay: { readonly zh: string; readonly en: string };
  readonly state: "nominal" | "inspect" | "scheduled";
  readonly stateLabel: { readonly zh: string; readonly en: string };
}

export const TRAINSET_UNITS: readonly TrainsetUnit[] = [
  {
    id: "rabe04",
    unitCode: "RABe 501-04",
    corridor: { zh: "苏黎世 — 圣哥达基线隧道 — 米兰", en: "Zurich — Gotthard Base Tunnel — Milan" },
    speedKmh: "249 km/h",
    pantographMm: "14.8 mm",
    bogieTempC: "41.2°C",
    depotBay: { zh: "贝林佐纳一库 03 道", en: "Bellinzona Hall B-03" },
    state: "nominal",
    stateLabel: { zh: "干线正常投运", en: "IN REVENUE SERVICE" }
  },
  {
    id: "rabe11",
    unitCode: "RABe 501-11",
    corridor: { zh: "巴塞尔 — 卢塞恩 — 卢加诺", en: "Basel — Lucerne — Lugano" },
    speedKmh: "200 km/h",
    pantographMm: "9.1 mm",
    bogieTempC: "56.8°C",
    depotBay: { zh: "苏黎世检修段 07 道", en: "Zurich Herdern Bay 07" },
    state: "inspect",
    stateLabel: { zh: "碳滑板待换新", en: "CARBON STRIP WEAR" }
  },
  {
    id: "rabe19",
    unitCode: "RABe 501-19",
    corridor: { zh: "日内瓦 — 伯尔尼 — 圣加仑", en: "Geneva — Bern — St. Gallen" },
    speedKmh: "0 km/h",
    pantographMm: "16.2 mm",
    bogieTempC: "22.4°C",
    depotBay: { zh: "伊韦尔东镟轮线 02 道", en: "Yverdon Wheel Lathe 02" },
    state: "scheduled",
    stateLabel: { zh: "夜间定检封锁", en: "NIGHTLY OVERHAUL" }
  }
];

export interface MaintenanceWorkOrder {
  readonly woId: string;
  readonly subsystem: "bogie" | "pantograph" | "traction";
  readonly title: { readonly zh: string; readonly en: string };
  readonly unit: string;
  readonly depot: { readonly zh: string; readonly en: string };
  readonly dueHours: string;
  readonly priority: "high" | "medium" | "routine";
  readonly priorityLabel: { readonly zh: string; readonly en: string };
}

export const WORK_ORDERS: readonly MaintenanceWorkOrder[] = [
  {
    woId: "WO-8412",
    subsystem: "pantograph",
    title: { zh: "二号受电弓浸金属碳滑板厚度低于 9.5mm 更换", en: "Replace Car-2 Pantograph Metallized Carbon Strip" },
    unit: "RABe 501-11",
    depot: { zh: "苏黎世检修段", en: "Zurich Depot" },
    dueHours: "06 h",
    priority: "high",
    priorityLabel: { zh: "一级必检", en: "PRIORITY 1" }
  },
  {
    woId: "WO-8419",
    subsystem: "bogie",
    title: { zh: "三号动力转向架一系液压减振器阻尼台架复测", en: "Recalibrate Bogie-3 Primary Hydraulic Damper" },
    unit: "RABe 501-04",
    depot: { zh: "贝林佐纳整备库", en: "Bellinzona Shop" },
    dueHours: "18 h",
    priority: "medium",
    priorityLabel: { zh: "二级排程", en: "SCHEDULED" }
  },
  {
    woId: "WO-8425",
    subsystem: "bogie",
    title: { zh: "全列轮对踏面激光圆度扫描与超声探伤", en: "Ultrasonic Axle & Wheel-Profile Laser Scan" },
    unit: "RABe 501-19",
    depot: { zh: "伊韦尔东镟轮场", en: "Yverdon Lathe" },
    dueHours: "24 h",
    priority: "routine",
    priorityLabel: { zh: "例行定检", en: "ROUTINE" }
  },
  {
    woId: "WO-8431",
    subsystem: "traction",
    title: { zh: "15 kV 16.7 Hz 牵引变流器冷却油路压差核验", en: "15kV Traction Converter Coolant Loop Check" },
    unit: "RABe 501-04",
    depot: { zh: "贝林佐纳整备库", en: "Bellinzona Shop" },
    dueHours: "36 h",
    priority: "routine",
    priorityLabel: { zh: "例行定检", en: "ROUTINE" }
  }
];
