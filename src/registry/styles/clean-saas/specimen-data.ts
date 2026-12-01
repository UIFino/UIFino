import type { StyleSpecimenUniverse } from "@/core/styles";

export const cleanSaasSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "VALE TREASURY",
  wallSubtitle: {
    zh: "维尔司库 · 多币种企业资金归集与跨境结算组件墙",
    en: "Vale Treasury · Global Corporate Treasury & FX Clearing Kit"
  },
  heroImgLight: "/styles/clean-saas/treasury-card-light.png",
  heroImgDark: "/styles/clean-saas/treasury-card-dark.png",
  heroCardTitle: {
    zh: "Vale 多币种企业司库主账户",
    en: "Vale Multi-Currency Operating Vault"
  },
  heroCardMeta: {
    zh: "直连 38 国本地清算网络 · 即期锁汇点差低至 0.12%",
    en: "38 local clearing rails · T+0 FX lock from 0.12% spread"
  },
  heroCardValue: { zh: "¥3,094.8万", en: "$4.28M" },
  displayHeadline: {
    zh: "全球企业现金流、换汇清算与费控对账，一屏清透掌控。",
    en: "Global corporate liquidity, instant FX clearing, and card spend in one calm ledger."
  },
  bodySample: {
    zh: "维尔司库将多国本地银行专户、实时最优汇率锁汇与部门级企业卡额度整合进统一账本，每笔跨境划拨均自动匹配电子发票与会计分录。",
    en: "Vale unifies local IBAN vaults, instant wholesale FX locks, and programmable corporate cards with automated invoice reconciliation."
  },
  quoteSample: {
    zh: "财务总监需要的是一眼看清全球现金头寸与审批风险的干净账面，绝非花哨喧宾夺主的炫技图表。",
    en: "CFOs trust calm elevation, crisp tabular numerals, and unambiguous approval states over decorative dashboard noise."
  },
  kpis: [
    { label: { zh: "企业综合现金头寸", en: "Total Liquidity" }, value: { zh: "¥6,143万", en: "$8.52M" } },
    { label: { zh: "美元活期归集年化", en: "Treasury Sweep APY" }, value: { zh: "4.65%", en: "4.65%" } },
    { label: { zh: "即期换汇综合点差", en: "Wholesale FX Spread" }, value: { zh: "0.12%", en: "0.12%" } }
  ],
  primaryCta: { zh: "发起跨境划拨", en: "Initiate Wire" },
  secondaryCta: { zh: "导出月度对账单", en: "Export Statement" },
  dangerCta: { zh: "冻结该企业卡", en: "Freeze Card" },
  searchPlaceholder: {
    zh: "搜索收款方名称、IBAN 账号、水单编号或币种…",
    en: "Search beneficiary, IBAN, wire reference, or currency…"
  },
  textareaPlaceholder: {
    zh: "填写跨境付款贸易背景说明或合同编号（供清算行合规自动核验）…",
    en: "Enter invoice reference or trade settlement purpose for clearing compliance…"
  },
  inputLabel: { zh: "收款方国际银行账户（IBAN）", en: "Beneficiary IBAN Account" },
  inputDefaultValue: "DE89 3704 0044 0532 0130 00",
  inputValidText: {
    zh: "法兰克福商业银行核验通过 · 支持 SEPA 秒级入账",
    en: "Commerzbank Frankfurt verified · SEPA Instant eligible"
  },
  inputInvalidText: {
    zh: "IBAN 校验位不匹配，请核对国家代码与银行识别码",
    en: "Invalid IBAN checksum—verify country prefix and BIC digits"
  },
  selectLabel: { zh: "选择扣款主清算账户", en: "Debit Operating Vault" },
  selectOptions: [
    { zh: "USD 美元主清算户 · 可用 $4,286,500", en: "USD Primary Vault · Avail. $4,286,500" },
    { zh: "EUR 欧元区本地户 · 可用 €1,845,200", en: "EUR SEPA Vault · Avail. €1,845,200" },
    { zh: "HKD 港币亚太归集户 · 可用 HK$9,640,000", en: "HKD APAC Vault · Avail. HK$9,640,000" }
  ],
  sliderLabel: { zh: "闲置资金日终自动归集比例", en: "Overnight Treasury Sweep Ratio" },
  sliderUnit: { zh: " %", en: " %" },
  stepperLabel: { zh: "大额付款联合审批签字人数", en: "Required Dual-Sign Approvers" },
  switches: [
    { zh: "启用日终闲置美元自动转入国债收益池", en: "Auto-sweep idle USD into overnight T-Bill vault" },
    { zh: "单笔超十万美元对外付款强制硬件密钥双签", en: "Require hardware security key for wires over $100k" }
  ],
  checkboxes: [
    { zh: "汇出成功后自动向供应商发送双语电子水单", en: "Email bilingual SWIFT/SEPA remittance advice automatically" },
    { zh: "同步写入 NetSuite 与金蝶总账应付已核销科目", en: "Sync reconciled entries to NetSuite ERP ledger" }
  ],
  radioOptions: [
    {
      title: { zh: "本地清算网络优先（SEPA / FPS / ACH）", en: "Local Clearing Rail First (SEPA / FPS / ACH)" },
      meta: { zh: "¥0 通道手续费 · 最快 15 秒全额到账", en: "$0 rail fee · Arrives in 15–60 seconds" }
    },
    {
      title: { zh: "SWIFT GPI 全额到账专递（OUR 模式）", en: "SWIFT GPI Guaranteed Full Credit (OUR)" },
      meta: { zh: "¥85 固定电报费 · 全链路实时追踪节点", en: "$12 flat wire fee · End-to-end tracker" }
    }
  ],
  tabs: [
    {
      label: { zh: "现金归集", en: "Liquidity" },
      summary: {
        zh: "实时汇总美欧亚四大托管专户余额，按中间价折算集团本位币头寸，告别手工拼接多行网银流水。",
        en: "Aggregate USD, EUR, HKD, and JPY custody vaults into one live consolidated balance sheet."
      }
    },
    {
      label: { zh: "即期锁汇", en: "FX Desk" },
      summary: {
        zh: "直连银行间批发外汇流动性池，支持 T+0 即时换汇与最长 90 天远期锁汇，点差透明无隐藏加点。",
        en: "Direct interbank FX pricing with T+0 instant conversion and 90-day forward rate locks."
      }
    },
    {
      label: { zh: "企业卡控", en: "Card Spend" },
      summary: {
        zh: "按项目或供应商一键签发多币种实体钛金卡与虚拟卡，原币种直接扣账免收 1.5% 跨币种转换费。",
        en: "Issue physical titanium and vendor-locked virtual cards settling directly in native currencies."
      }
    }
  ],
  breadcrumbs: [
    { zh: "维尔司库", en: "Vale Treasury" },
    { zh: "跨境结算", en: "Settlements" },
    { zh: "付款审批台", en: "Payout Approvals" }
  ],
  commandItems: [
    { label: { zh: "新建一笔跨境供应商外币付款单", en: "Create New Cross-Border Supplier Wire" }, shortcut: "⌘N" },
    { label: { zh: "锁定当前 USD/EUR 银行间即期汇率", en: "Lock Live USD/EUR Spot FX Rate" }, shortcut: "⌘L" },
    { label: { zh: "下载本月全部账户 MT940 银行对账单", en: "Download Monthly MT940 Bank Statements" }, shortcut: "⌘E" }
  ],
  alerts: {
    info: {
      zh: "欧元区 SEPA Instant 清算通道全天候运行，周末与节假日亦可秒级入账。",
      en: "SEPA Instant clearing operates 24/7/365 with sub-20-second European settlement."
    },
    success: {
      zh: "凭证 VL-2026-0908 已完成发票核销并同步生成总账分录。",
      en: "Voucher VL-2026-0908 matched to invoice and posted to general ledger."
    },
    warning: {
      zh: "慕尼黑精工光学 €84,500 尾款单正在等待财务总监完成第二重硬件签名。",
      en: "€84,500 wire to Optik Werk München awaits CFO secondary hardware key sign-off."
    },
    error: {
      zh: "检测到供应商收款户名与历史白名单存在两字差异，系统已自动拦截复核。",
      en: "Beneficiary legal name differs from allowlist record—payout paused for review."
    }
  },
  toastTitle: { zh: "跨境付款单已通过双签并汇出", en: "Cross-Border Wire Approved & Sent" },
  toastDesc: {
    zh: "已通过法兰克福本地清算通道发出，电子回单已归档。",
    en: "Dispatched via Frankfurt SEPA Instant; official PDF advice archived."
  },
  progressLabel: { zh: "本季度集团应付账款自动化核销率", en: "Q4 Automated AP Invoice Match Rate" },
  progressValue: 94,
  filterChips: [
    { zh: "全部流水", en: "All Entries" },
    { zh: "待双签审批", en: "Pending Sign" },
    { zh: "即时锁汇", en: "FX Locked" },
    { zh: "已核销归档", en: "Reconciled" }
  ],
  statusTags: [
    { zh: "T+0 实时清算", en: "T+0 Instant" },
    { zh: "SOC2 审计合规", en: "SOC2 Type II" },
    { zh: "零隐藏点差", en: "0% Markup" }
  ],
  avatars: ["LW", "JC", "MK", "SR"],
  tableHeaders: {
    code: { zh: "水单编号", en: "VOUCHER" },
    item: { zh: "收款方与结算事项", en: "COUNTERPARTY" },
    group: { zh: "清算网络", en: "RAIL" },
    status: { zh: "审批状态", en: "STATUS" },
    metric: { zh: "结算金额", en: "AMOUNT" }
  },
  tableRows: [
    {
      code: "VL-0914",
      name: { zh: "慕尼黑精工光学 · 晶圆尾款", en: "Optik Werk München · Wafer Batch" },
      category: { zh: "SEPA Instant", en: "SEPA Instant" },
      status: "warning",
      statusLabel: { zh: "待总监复签", en: "Pending CFO" },
      metric: { zh: "¥65.9万", en: "$91,850" }
    },
    {
      code: "VL-0911",
      name: { zh: "九龙环球航运 · 保税仓清关", en: "Kowloon Global Freight · Customs" },
      category: { zh: "HK FPS", en: "HK FPS" },
      status: "pending",
      statusLabel: { zh: "锁汇排队中", en: "FX Queued" },
      metric: { zh: "¥30.3万", en: "$41,900" }
    },
    {
      code: "VL-0908",
      name: { zh: "北美订阅收单资金自动归集", en: "North America Subscription Sweep" },
      category: { zh: "Fedwire", en: "Fedwire" },
      status: "active",
      statusLabel: { zh: "已入账核销", en: "Reconciled" },
      metric: { zh: "+¥297.6万", en: "+$412,890" }
    },
    {
      code: "VL-0903",
      name: { zh: "东京信越精密材料 · 年度定金", en: "Shin-Etsu Precision · Retainer" },
      category: { zh: "Zengin", en: "Zengin" },
      status: "active",
      statusLabel: { zh: "已全额到账", en: "Settled" },
      metric: { zh: "¥88.3万", en: "$122,100" }
    }
  ],
  dialogTitle: { zh: "确认签发 €84,500.00 欧元实时汇款？", en: "Authorize €84,500.00 SEPA Instant wire?" },
  dialogBody: {
    zh: "将从欧元区本地主账户直接扣款，零换汇损耗，预计 18 秒内全额到达慕尼黑精工光学尾号 1904 账户。",
    en: "Debits EUR SEPA Vault directly with zero FX conversion fee; funds arrive at Optik Werk München within 20 seconds."
  },
  dialogConfirm: { zh: "硬件密钥确认签发", en: "Sign & Release Wire" },
  tooltipTrigger: { zh: "批发中间价点差", en: "Interbank Mid-Rate" },
  tooltipContent: {
    zh: "直接取自路透银行间实时买卖中间价，仅收取固定 0.12% 透明技术清分费",
    en: "Quoted directly from live Reuters interbank mid-market feed plus a flat 0.12% clearing fee"
  },
  calendarMonth: { zh: "2026年12月 · 全球发薪与结汇日历", en: "Dec 2026 · Global Payroll & FX Cutoffs" },
  accordionItems: [
    {
      title: {
        zh: "企业开通多币种本地同名账户需要多长审核周期？",
        en: "How fast can our entity open local named IBAN and routing accounts?"
      },
      body: {
        zh: "在线提交营业执照与股权穿透文件完成电子认证后，最快 2 个工作日即可下发美、欧、英、港专属同名收付款账号。",
        en: "Verified corporate entities receive dedicated named USD, EUR, GBP, and HKD account numbers within 48 business hours."
      }
    },
    {
      title: {
        zh: "跨国子公司之间的日常调拨是否收取账户管理费？",
        en: "Are there monthly maintenance fees for inter-subsidiary sweeps?"
      },
      body: {
        zh: "同集团名下各币种专户之间的内部划转与自动归集完全免费，仅在实际发生跨币种换汇时按 0.12% 计收透明点差。",
        en: "Internal sweeps across your own entity accounts carry zero wire fees; only cross-currency FX conversions incur the 0.12% spread."
      }
    },
    {
      title: {
        zh: "如何与公司现有的金蝶、用友或 NetSuite 财务系统打通？",
        en: "How does Vale reconcile transactions with NetSuite or SAP?"
      },
      body: {
        zh: "支持标准银行直连 Webhook 与每日自动推送电子回单及科目映射表，财务月末关账对账时间可缩短 80% 以上。",
        en: "Real-time webhooks and automated MT940/CSV ledger sync map every payout, FX fee, and card receipt directly to GL codes."
      }
    }
  ]
};
