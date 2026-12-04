import type { StyleSpecimenUniverse } from "@/core/styles";

export const carbonModularSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "GOTTHARD RAIL SYS",
  wallSubtitle: {
    zh: "圣哥达机车维保总控 · 16 列零圆角碳素栅格工程组件墙",
    en: "Gotthard Rail MES · 16-Column Zero-Radius Carbon System Kit"
  },
  heroImgLight: "/styles/carbon-modular/hero-gotthard-trainset.png",
  heroImgDark: "/styles/carbon-modular/hero-gotthard-trainset-dark.png",
  heroCardTitle: {
    zh: "RABe 501-11 高速动车组受电弓与转向架预防性定检单",
    en: "RABe 501-11 High-Speed Trainset Pantograph & Bogie Overhaul"
  },
  heroCardMeta: {
    zh: "EN-15380 铁路系统编码 · 苏黎世检修段 07 道 · 批量派工就绪",
    en: "EN-15380 Rail Classification · Zurich Bay 07 · Batch-ready"
  },
  heroCardValue: { zh: "99.4% 准点", en: "99.4% OTP" },
  displayHeadline: {
    zh: "十六列零圆角灰阶模块配钴蓝主操作，承载高可靠工业调度。",
    en: "Sharp 0px neutral gray layers and cobalt actions built for industrial scale."
  },
  bodySample: {
    zh: "圣哥达维保总控严格遵循 2x 模数十六列栅格与四级灰阶表面层级，通过等高表头、复选批量操作条与等宽传感器读数消除重度后台视觉杂讯。",
    en: "Gotthard Rail MES enforces a strict 2x 16-column grid, stepped neutral gray surfaces, and batch-selectable data tables for mission-critical fleets."
  },
  quoteSample: {
    zh: "工业级软件的美感来自绝对可预期的对齐线——所有标签、输入框与表格列严守同一栅格边缘。",
    en: "Industrial clarity comes from relentless column discipline—every label, input, and table cell snaps to the same sharp grid."
  },
  kpis: [
    { label: { zh: "在途投运动车组", en: "Active Trainsets" }, value: { zh: "29 列", en: "29 units" } },
    { label: { zh: "干线运行准点率", en: "Fleet Punctuality" }, value: { zh: "99.4%", en: "99.4%" } },
    { label: { zh: "待闭环一级工单", en: "Open P1 Orders" }, value: { zh: "3 单", en: "3 orders" } }
  ],
  primaryCta: { zh: "批量派发检修工单", en: "Dispatch Work Orders" },
  secondaryCta: { zh: "导出镟轮排程表", en: "Export Lathe Schedule" },
  dangerCta: { zh: "封锁当前检修股道", en: "Lock Depot Track" },
  searchPlaceholder: {
    zh: "按车组编号（RABe）、工单号、EN-15380 子系统码或车库筛选…",
    en: "Filter by trainset ID, work order, EN-15380 code, or depot…"
  },
  textareaPlaceholder: {
    zh: "填写当班机械师超声波探伤复核结论与备件领用批次号…",
    en: "Enter ultrasonic axle inspection sign-off and spare-part lot number…"
  },
  inputLabel: { zh: "检修股道隔离开关钥匙编码", en: "Catenary Earthing Key Token" },
  inputDefaultValue: "SBB-ZRH-BAY07-LOCKED",
  inputValidText: { zh: "接地互锁已确认 · 接触网已断电可登顶作业", en: "Earthing interlock verified · Roof access safe" },
  inputInvalidText: { zh: "未识别联锁编码（格式如 SBB-ZRH-BAY07-LOCKED）", en: "Invalid interlock token (e.g. SBB-ZRH-BAY07-LOCKED)" },
  selectLabel: { zh: "目标整备车库与作业线别", en: "Assigned Maintenance Depot Bay" },
  selectOptions: [
    { zh: "苏黎世赫尔登段 · 07 号车顶受电弓平台", en: "Zurich Herdern · Bay 07 Roof Pantograph Platform" },
    { zh: "贝林佐纳总厂 · 03 号动力转向架举升线", en: "Bellinzona Works · Bay 03 Bogie Lifting Jack" },
    { zh: "伊韦尔东基地 · 02 号地下数控不落轮镟床", en: "Yverdon Base · Pit 02 Underfloor Wheel Lathe" }
  ],
  sliderLabel: { zh: "受电弓静态接触抬升压力设定", en: "Pantograph Static Contact Force" },
  sliderUnit: { zh: " 牛", en: " N" },
  stepperLabel: { zh: "本班次抽检动力轴箱数量", en: "Inspected Axle Boxes" },
  switches: [
    { zh: "在数据大表中开启奇偶斑马纹高密度行高模式", en: "Enable compact zebra-striped data table density" },
    { zh: "轴箱温升超 55°C 时自动生成一级预防工单", en: "Auto-create P1 work order when axle bearing exceeds 55°C" }
  ],
  checkboxes: [
    { zh: "同步锁定车库接触网 15kV 断路器电子挂牌", en: "Apply digital lockout-tagout on 15kV overhead breaker" },
    { zh: "向备件立库预留浸金属碳滑板总成两副", en: "Reserve two metallized carbon contact strips in warehouse" }
  ],
  radioOptions: [
    {
      title: { zh: "夜间天窗期不解编整列快检", en: "Overnight Coupled Consist Inspection" },
      meta: { zh: "00:30 至 04:30 窗口 · 不影响早高峰投运", en: "00:30–04:30 window · Ready for morning peak" }
    },
    {
      title: { zh: "百万公里级落轮大修排程", en: "1M-Kilometer Bogie Drop Overhaul" },
      meta: { zh: "贝林佐纳重修线 · 周期五个工作日", en: "Bellinzona heavy bay · 5-day turnaround" }
    }
  ],
  tabs: [
    {
      label: { zh: "栅格纪律", en: "2x Grid Spec" },
      summary: {
        zh: "全页严格对齐 8px 基准模数与 16 列栅格，零圆角直边模块间以 1px 中性灰框线形成清晰工程拼缝。",
        en: "Built on an 8px base unit and 16-column grid where 0px tiles meet along crisp 1px structural borders."
      }
    },
    {
      label: { zh: "灰阶层叠", en: "Layer Tokens" },
      summary: {
        zh: "通过 #F4F4F4 画布底、#FFFFFF 一级容器与 #E8E8E8 控件槽三层无色相灰阶，让钴蓝主按钮一眼锁定。",
        en: "Achromatic Gray-10 canvas, White tiles, and Gray-20 inputs ensure #0F62FE cobalt actions command instant focus."
      }
    },
    {
      label: { zh: "批量表格", en: "Batch Tables" },
      summary: {
        zh: "表头与数据行严守统一行高，勾选多行立即浮现钴蓝批量操作栏，适配高频企业后台批量审批与派单。",
        en: "Matching header and row heights pair with instant cobalt batch-action bars for high-throughput operations."
      }
    }
  ],
  breadcrumbs: [
    { zh: "圣哥达总控", en: "Gotthard MES" },
    { zh: "转向架与车顶", en: "Rolling Stock" },
    { zh: "工单队列", en: "Work Orders" }
  ],
  commandItems: [
    { label: { zh: "筛选未来 12 小时内到期的全部一级必检工单", en: "Filter P1 Work Orders Due Within 12h" }, shortcut: "⌘1" },
    { label: { zh: "导出当前车组 EN-15380 部件履历 CSV 报表", en: "Export EN-15380 Component Ledger CSV" }, shortcut: "⌘E" },
    { label: { zh: "切换表格行高密度（紧凑 32px / 标准 48px）", en: "Toggle Table Row Density (Compact / Tall)" }, shortcut: "⌘D" }
  ],
  alerts: {
    info: {
      zh: "圣哥达基线隧道北口轨旁红外测温阵已完成每日自校准，全部 29 列在途车组数据流正常。",
      en: "Gotthard North portal wayside infrared axle scanners calibrated; all 29 trainsets reporting."
    },
    success: {
      zh: "工单 WO-8412 已下发至苏黎世检修段 07 道夜班组，碳滑板备件已出库。",
      en: "Work order WO-8412 dispatched to Zurich Bay 07 night shift; carbon strip issued."
    },
    warning: {
      zh: "RABe 501-11 二号车受电弓碳滑板残余厚度 9.1mm，须在今日运营结束后入库换新。",
      en: "RABe 501-11 Car-2 pantograph strip at 9.1 mm; schedule replacement tonight."
    },
    error: {
      zh: "07 道接触网接地锁尚未闭锁，系统已硬性拦截车顶登高作业许可签发。",
      en: "Bay 07 catenary earthing switch open—roof work-permit issuance blocked by interlock."
    }
  },
  toastTitle: { zh: "批量派工指令已回执", en: "Batch Dispatch Confirmed" },
  toastDesc: {
    zh: "2 项预防性维保工单已同步至现场机械师手持终端。",
    en: "2 preventive work orders synced to depot technician tablets."
  },
  progressLabel: { zh: "车队冬季防寒定检计划完成率", en: "Winter Fleet Preventive Overhaul Completion" },
  progressValue: 89,
  filterChips: [
    { zh: "受电弓总成", en: "Pantograph" },
    { zh: "动力转向架", en: "Traction Bogie" },
    { zh: "轮对探伤", en: "Wheelset Scan" },
    { zh: "主变流器", en: "Converter" }
  ],
  statusTags: [
    { zh: "干线投运", en: "IN SERVICE" },
    { zh: "待换备件", en: "PARTS READY" },
    { zh: "联锁保护", en: "INTERLOCKED" }
  ],
  avatars: ["MW", "FB", "KR", "TS"],
  tableHeaders: {
    code: { zh: "工单号", en: "Order ID" },
    item: { zh: "子系统与维保内容", en: "Subsystem Task" },
    group: { zh: "车组 / 车库", en: "Unit & Depot" },
    status: { zh: "优先级", en: "Priority" },
    metric: { zh: "剩余窗口", en: "SLA Window" }
  },
  tableRows: [
    {
      code: "WO-8412",
      name: { zh: "二号车受电弓碳滑板低限更换", en: "Car-2 Pantograph Strip Swap" },
      category: { zh: "501-11 · 苏黎世段", en: "501-11 · Zurich" },
      status: "warning",
      statusLabel: { zh: "一级必检", en: "PRIORITY 1" },
      metric: { zh: "6 小时", en: "06 h" }
    },
    {
      code: "WO-8419",
      name: { zh: "三号转向架一系液压减振器复测", en: "Bogie-3 Primary Damper Test" },
      category: { zh: "501-04 · 贝林佐纳", en: "501-04 · Bellinzona" },
      status: "active",
      statusLabel: { zh: "已排班组", en: "ASSIGNED" },
      metric: { zh: "18 小时", en: "18 h" }
    },
    {
      code: "WO-8425",
      name: { zh: "全列轮对踏面激光圆度扫描", en: "Wheel-Profile Laser Metrology" },
      category: { zh: "501-19 · 伊韦尔东", en: "501-19 · Yverdon" },
      status: "active",
      statusLabel: { zh: "在轨作业", en: "IN PROGRESS" },
      metric: { zh: "24 小时", en: "24 h" }
    },
    {
      code: "WO-8431",
      name: { zh: "15kV 牵引变流器冷却回路核验", en: "15kV Converter Coolant Audit" },
      category: { zh: "501-04 · 贝林佐纳", en: "501-04 · Bellinzona" },
      status: "pending",
      statusLabel: { zh: "待领备件", en: "QUEUED" },
      metric: { zh: "36 小时", en: "36 h" }
    }
  ],
  dialogTitle: { zh: "确认向苏黎世检修段下发批量派工单？", en: "Dispatch Selected Work Orders to Zurich Depot?" },
  dialogBody: {
    zh: "下发后将自动锁定 07 号检修股道夜间天窗，并向备件库冻结对应碳滑板与密封圈批次。",
    en: "Allocates overnight track window Bay 07 and reserves serialized replacement parts in inventory."
  },
  dialogConfirm: { zh: "确认下发工单", en: "Confirm Dispatch" },
  tooltipTrigger: { zh: "零圆角栅格说明", en: "0px Modular Seam" },
  tooltipContent: {
    zh: "0px 直角边缘让相邻数据瓷砖与表格工具栏严丝合缝对齐，不浪费像素",
    en: "0px sharp corners let adjacent tiles, toolbars, and table headers align with zero dead gutter"
  },
  calendarMonth: { zh: "2026 年 12 月 · 全车队冬季镟轮与受电弓定检排程", en: "December 2026 · Fleet Overhaul & Lathe Roster" },
  accordionItems: [
    {
      title: {
        zh: "为什么重度工业与企业工程后台普遍采用 0px 零圆角与中性灰阶？",
        en: "Why do industrial enterprise consoles favor 0px corners and neutral gray scales?"
      },
      body: {
        zh: "零圆角让多列指标卡、筛选栏与数据表格拼合时形成笔直连续的视觉基准线，无色相灰阶则保证红黄蓝运行状态灯绝不与底色混淆。",
        en: "Sharp 0px seams create unbroken alignment lines across dense tables while neutral grays keep status colors unambiguous."
      }
    },
    {
      title: {
        zh: "表格多选后浮现的钴蓝批量操作栏解决了什么工程痛点？",
        en: "How does the contextual cobalt batch-action bar speed up operations?"
      },
      body: {
        zh: "调度员无需逐行点开弹窗审批，勾选数十条同类检修单即可在同一视线高度一键完成派发或导出。",
        en: "Operators triage dozens of work orders in place without repetitive modal round-trips."
      }
    },
    {
      title: {
        zh: "暗色模式下的碳素栅格如何避免多层深灰容器糊成一片？",
        en: "How does Carbon dark mode keep nested containers distinct without drop shadows?"
      },
      body: {
        zh: "依靠严格的明度阶梯（#161616 画布 → #262626 瓷砖 → #333333 控件）配合 1px #474747 描边清晰切分边界。",
        en: "Stepped luminance tokens (#161616 → #262626 → #333333) and 1px subtle borders separate layers cleanly without shadows."
      }
    }
  ]
};
