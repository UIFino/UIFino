import type { LocalizedText } from "@/core/styles";

export type CurrencyCode = "USD" | "EUR" | "HKD" | "JPY";

export interface TreasuryVaultAccount {
  readonly code: CurrencyCode;
  readonly label: LocalizedText;
  readonly bankRail: LocalizedText;
  readonly accountTail: string;
  readonly balanceFormatted: string;
  readonly cnyEquivalent: string;
  readonly usdEquivalent: string;
  readonly yieldRate: string;
  readonly monthlyInflow: string;
  readonly monthlyOutflow: string;
}

export const TREASURY_ACCOUNTS: readonly TreasuryVaultAccount[] = [
  {
    code: "USD",
    label: { zh: "美元主清算户", en: "USD Operating Vault" },
    bankRail: {
      zh: "Fedwire · ACH 同日清算 · 纽约托管行",
      en: "Fedwire · Same-Day ACH · New York Custody"
    },
    accountTail: "US-8840-4912",
    balanceFormatted: "$4,286,500.00",
    cnyEquivalent: "折合 ¥30,948,530",
    usdEquivalent: "Primary Reserve",
    yieldRate: "4.65%",
    monthlyInflow: "+$1,420,800",
    monthlyOutflow: "-$684,210"
  },
  {
    code: "EUR",
    label: { zh: "欧元区本地户", en: "EUR SEPA Vault" },
    bankRail: {
      zh: "SEPA Instant · 法兰克福直连清算",
      en: "SEPA Instant · Frankfurt Direct IBAN"
    },
    accountTail: "DE89-3704-1904",
    balanceFormatted: "€1,845,200.00",
    cnyEquivalent: "折合 ¥14,392,560",
    usdEquivalent: "≈ $2,011,268",
    yieldRate: "3.15%",
    monthlyInflow: "+€612,400",
    monthlyOutflow: "-€298,750"
  },
  {
    code: "HKD",
    label: { zh: "港币亚太归集户", en: "HKD APAC Hub" },
    bankRail: {
      zh: "FPS 转数快 · CHATS 实时大额清算",
      en: "FPS Instant · CHATS RTGS Clearing"
    },
    accountTail: "HK-024-773108",
    balanceFormatted: "HK$9,640,000.00",
    cnyEquivalent: "折合 ¥8,965,200",
    usdEquivalent: "≈ $1,239,070",
    yieldRate: "3.85%",
    monthlyInflow: "+HK$3,180,000",
    monthlyOutflow: "-HK$1,450,600"
  },
  {
    code: "JPY",
    label: { zh: "日元供应链专户", en: "JPY Supply Vault" },
    bankRail: {
      zh: "Zengin 全银系统 · 东京瑞穗清算通道",
      en: "Zengin System · Tokyo Direct Clearing"
    },
    accountTail: "JP-0018-30924",
    balanceFormatted: "¥148,500,000",
    cnyEquivalent: "折合 ¥7,128,000",
    usdEquivalent: "≈ $985,400",
    yieldRate: "0.45%",
    monthlyInflow: "+¥52,000,000",
    monthlyOutflow: "-¥31,400,000"
  }
];

export interface FxCorridorSpec {
  readonly target: "EUR" | "HKD" | "JPY" | "GBP";
  readonly symbol: string;
  readonly name: LocalizedText;
  readonly rateFromUsd: number;
  readonly railName: LocalizedText;
  readonly arrivalNote: LocalizedText;
}

export const FX_CORRIDORS: readonly FxCorridorSpec[] = [
  {
    target: "EUR",
    symbol: "€",
    name: { zh: "EUR · 欧元区供应商货款", en: "EUR · Eurozone Supplier Wire" },
    rateFromUsd: 0.9174,
    railName: { zh: "SEPA Instant 实时通道", en: "SEPA Instant Rail" },
    arrivalNote: { zh: "预计 18 秒内入账", en: "Est. arrival < 20 sec" }
  },
  {
    target: "HKD",
    symbol: "HK$",
    name: { zh: "HKD · 香港子公司资金调拨", en: "HKD · Hong Kong Subsidiary Sweep" },
    rateFromUsd: 7.7802,
    railName: { zh: "CHATS 港币即时清算", en: "CHATS RTGS Rail" },
    arrivalNote: { zh: "预计 3 分钟内入账", en: "Est. arrival ~3 min" }
  },
  {
    target: "JPY",
    symbol: "¥",
    name: { zh: "JPY · 东京精密零部件采购", en: "JPY · Tokyo Component Settlement" },
    rateFromUsd: 150.68,
    railName: { zh: "Zengin 全银本地通道", en: "Zengin Domestic Rail" },
    arrivalNote: { zh: "当日 T+0 全额入账", en: "Same-day T+0 full credit" }
  },
  {
    target: "GBP",
    symbol: "£",
    name: { zh: "GBP · 伦敦欧洲业务分部", en: "GBP · London Operations Hub" },
    rateFromUsd: 0.7865,
    railName: { zh: "Faster Payments 实时通道", en: "UK Faster Payments" },
    arrivalNote: { zh: "预计 15 秒内入账", en: "Est. arrival < 15 sec" }
  }
];

export type PayoutApprovalStatus = "pending" | "reconciled";

export interface LedgerPayoutItem {
  readonly id: string;
  readonly voucherNo: string;
  readonly beneficiary: LocalizedText;
  readonly purpose: LocalizedText;
  readonly rail: string;
  readonly amountZh: string;
  readonly amountEn: string;
  readonly initialStatus: PayoutApprovalStatus;
}

export const INITIAL_PAYOUT_LEDGER: readonly LedgerPayoutItem[] = [
  {
    id: "pay-1",
    voucherNo: "VL-2026-0914",
    beneficiary: { zh: "慕尼黑精工光学有限公司", en: "Optik Werk München GmbH" },
    purpose: { zh: "Q4 镀膜晶圆批次尾款", en: "Q4 Coated Wafer Batch Balance" },
    rail: "SEPA Instant",
    amountZh: "€84,500.00",
    amountEn: "€84,500.00",
    initialStatus: "pending"
  },
  {
    id: "pay-2",
    voucherNo: "VL-2026-0911",
    beneficiary: { zh: "九龙环球航运仓储集团", en: "Kowloon Global Freight Ltd." },
    purpose: { zh: "亚太保税仓月度清关结算", en: "APAC Bonded Logistics Clearing" },
    rail: "HK FPS",
    amountZh: "HK$326,000.00",
    amountEn: "HK$326,000.00",
    initialStatus: "pending"
  },
  {
    id: "pay-3",
    voucherNo: "VL-2026-0908",
    beneficiary: { zh: "Stripe 商业结算收单归集", en: "Stripe Merchant Acquiring Sweep" },
    purpose: { zh: "北美订阅收入自动归集入账", en: "North America Subscription Inflow" },
    rail: "Fedwire",
    amountZh: "+$412,890.00",
    amountEn: "+$412,890.00",
    initialStatus: "reconciled"
  },
  {
    id: "pay-4",
    voucherNo: "VL-2026-0903",
    beneficiary: { zh: "东京信越精密材料株式会社", en: "Shin-Etsu Precision Tokyo K.K." },
    purpose: { zh: "年度框架原材料定金", en: "Annual Raw Material Retainer" },
    rail: "Zengin",
    amountZh: "¥18,400,000",
    amountEn: "¥18,400,000",
    initialStatus: "reconciled"
  }
];

export interface CorporateCardProgram {
  readonly id: string;
  readonly holderDept: LocalizedText;
  readonly cardTail: string;
  readonly cardType: LocalizedText;
  readonly spentZh: string;
  readonly limitZh: string;
  readonly spentEn: string;
  readonly limitEn: string;
  readonly utilizationPct: number;
}

export const CORPORATE_CARD_PROGRAMS: readonly CorporateCardProgram[] = [
  {
    id: "card-growth",
    holderDept: { zh: "全球云基础设施与检索采购卡", en: "Cloud & Infrastructure Metal Card" },
    cardTail: "•••• 5019",
    cardType: { zh: "实体钛金卡 · 免货币转换费", en: "Physical Titanium · 0% FX Markup" },
    spentZh: "¥186,400",
    limitZh: "¥300,000",
    spentEn: "$26,200",
    limitEn: "$42,000",
    utilizationPct: 62
  },
  {
    id: "card-travel",
    holderDept: { zh: "国际商务航司与展会虚拟卡", en: "Executive Air & Expo Virtual Card" },
    cardTail: "•••• 8374",
    cardType: { zh: "部门专属虚拟卡 · 发票自动核销", en: "Department Virtual · Auto-Receipt OCR" },
    spentZh: "¥74,200",
    limitZh: "¥150,000",
    spentEn: "$10,450",
    limitEn: "$21,000",
    utilizationPct: 49
  }
];
