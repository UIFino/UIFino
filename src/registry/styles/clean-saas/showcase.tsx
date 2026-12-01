"use client";

import { useRef, useState, type CSSProperties } from "react";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Check,
  CreditCard,
  KeyRound,
  Lock,
  ShieldCheck
} from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import {
  CORPORATE_CARD_PROGRAMS,
  FX_CORRIDORS,
  INITIAL_PAYOUT_LEDGER,
  TREASURY_ACCOUNTS,
  type CurrencyCode
} from "./data";

type LedgerFilter = "all" | "pending" | "reconciled";
type UsdLotPreset = 25000 | 100000 | 250000;

export function CleanSaasShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  // 1. Multi-currency operating vault state
  const [activeCurrency, setActiveCurrency] = useState<CurrencyCode>("USD");
  const [autoSweepEnabled, setAutoSweepEnabled] = useState<boolean>(true);

  // 2. Cross-border FX calculator state
  const [usdAmount, setUsdAmount] = useState<UsdLotPreset>(100000);
  const [corridorIdx, setCorridorIdx] = useState<number>(0);
  const [rateLocked, setRateLocked] = useState<boolean>(false);

  // 3. Payables dual-sign approval ledger state
  const [ledgerFilter, setLedgerFilter] = useState<LedgerFilter>("all");
  const [approvedIds, setApprovedIds] = useState<readonly string[]>([]);

  // 4. Corporate card freeze control state
  const [frozenCardIds, setFrozenCardIds] = useState<readonly string[]>([]);

  const accountsRef = useRef<HTMLElement | null>(null);
  const settlementsRef = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<HTMLElement | null>(null);
  const pricingRef = useRef<HTMLElement | null>(null);

  const activeAccount =
    TREASURY_ACCOUNTS.find((acc) => acc.code === activeCurrency) ??
    TREASURY_ACCOUNTS[0]!;

  const activeCorridor = FX_CORRIDORS[corridorIdx] ?? FX_CORRIDORS[0]!;
  const clearingFeeUsd = Math.round(usdAmount * 0.0012);
  const netConvertUsd = usdAmount - clearingFeeUsd;
  const targetAmount = netConvertUsd * activeCorridor.rateFromUsd;
  const bankWireSavingsUsd = Math.round(usdAmount * (0.0185 - 0.0012));

  const formatTargetAmount = (val: number, currency: string) => {
    if (currency === "JPY") {
      return `¥${Math.round(val).toLocaleString("en-US")}`;
    }
    const prefix =
      currency === "EUR" ? "€" : currency === "HKD" ? "HK$" : "£";
    return `${prefix}${val.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  };

  const computedLedger = INITIAL_PAYOUT_LEDGER.map((row) => ({
    ...row,
    effectiveStatus: approvedIds.includes(row.id)
      ? ("reconciled" as const)
      : row.initialStatus
  }));

  const pendingCount = computedLedger.filter(
    (r) => r.effectiveStatus === "pending"
  ).length;

  const visibleLedger = computedLedger.filter((row) => {
    if (ledgerFilter === "all") return true;
    return row.effectiveStatus === ledgerFilter;
  });

  const handleApprovePayout = (id: string) => {
    setApprovedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const toggleCardFreeze = (cardId: string) => {
    setFrozenCardIds((prev) =>
      prev.includes(cardId)
        ? prev.filter((item) => item !== cardId)
        : [...prev, cardId]
    );
  };

  // Accessible semantic status tones tailored for light slate & dark obsidian cards
  const positiveText = isDark ? "#34D399" : "#047857";
  const positiveBg = isDark
    ? "rgba(16, 185, 129, 0.14)"
    : "rgba(16, 185, 129, 0.10)";
  const positiveBorder = isDark
    ? "rgba(52, 211, 153, 0.28)"
    : "rgba(4, 120, 87, 0.20)";

  const pendingText = isDark ? "#FBBF24" : "#B45309";
  const pendingBg = isDark
    ? "rgba(245, 158, 11, 0.14)"
    : "rgba(245, 158, 11, 0.11)";
  const pendingBorder = isDark
    ? "rgba(251, 191, 36, 0.28)"
    : "rgba(180, 83, 9, 0.22)";

  const cardSurfaceStyle: CSSProperties = {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: `${p.cardRadiusPx}px`,
    boxShadow: p.cardShadow
  };

  const insetPanelStyle: CSSProperties = {
    backgroundColor: palette.elevated,
    borderColor: palette.border,
    borderRadius: `${p.ctrlRadiusPx}px`
  };

  const primaryBtnStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: p.buttonShadow
  };

  const secondaryBtnStyle: CSSProperties = {
    backgroundColor: palette.surface,
    color: palette.ink,
    borderColor: palette.border,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: isDark ? "none" : "0 1px 2px rgba(15, 23, 42, 0.04)"
  };

  const hardwareVisualSrc = isDark
    ? "/styles/clean-saas/treasury-card-dark.png"
    : "/styles/clean-saas/treasury-card-light.png";

  return (
    <div
      className="relative flex min-h-full w-full shrink-0 flex-1 flex-col transition-colors duration-200"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      {/* Sticky Institutional SaaS Top Bar — Pure Top-Level Site Navigation */}
      <header
        className="sticky top-0 z-20 border-b backdrop-blur-md"
        style={{
          borderColor: palette.border,
          backgroundColor: isDark
            ? "rgba(11, 15, 25, 0.88)"
            : "rgba(248, 250, 252, 0.90)"
        }}
      >
        <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-4 px-5 py-3.5 @3xl:px-8">
          {/* Clean Brand Mark */}
          <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-xs font-bold tracking-tight"
              style={{
                backgroundColor: p.signalBg,
                color: p.signalFg,
                borderRadius: `${p.ctrlRadiusPx}px`,
                boxShadow: p.buttonShadow
              }}
            >
              V
            </span>
            <span
              className="text-[15px] font-semibold tracking-tight"
              style={{ fontFamily: p.fontDisplayCss }}
            >
              Vale
            </span>
            <span
              className="hidden text-xs font-medium @4xl:inline"
              style={{ color: palette.muted }}
            >
              {isZh ? "维尔全球企业司库" : "Global Treasury"}
            </span>
          </div>

          {/* Pure Top-Level Site Sections */}
          <nav
            aria-label={isZh ? "司库主导航" : "Primary navigation"}
            className="hidden items-center gap-6 text-[13px] font-medium whitespace-nowrap @2xl:flex @4xl:gap-8"
            style={{ color: palette.muted }}
          >
            <button
              type="button"
              onClick={() =>
                accountsRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="cursor-pointer transition-colors hover:opacity-100"
              style={{ color: palette.ink }}
            >
              {isZh ? "司库账户" : "Accounts"}
            </button>
            <button
              type="button"
              onClick={() =>
                settlementsRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="cursor-pointer transition-colors hover:opacity-80"
            >
              {isZh ? "跨境结算" : "Settlements"}
            </button>
            <button
              type="button"
              onClick={() =>
                cardsRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="cursor-pointer transition-colors hover:opacity-80"
            >
              {isZh ? "企业卡" : "Cards"}
            </button>
            <button
              type="button"
              onClick={() =>
                pricingRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="cursor-pointer transition-colors hover:opacity-80"
            >
              {isZh ? "费率方案" : "Pricing"}
            </button>
          </nav>

          {/* Calm Right Actions */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                settlementsRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="hidden cursor-pointer border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-opacity hover:opacity-85 @xl:inline-flex"
              style={secondaryBtnStyle}
            >
              {isZh ? "汇率试算" : "FX Desk"}
            </button>
            <button
              type="button"
              onClick={() =>
                pricingRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
              style={primaryBtnStyle}
            >
              {isZh ? "开通企业户" : "Open Account"}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <div className="mx-auto flex w-full max-w-[1220px] flex-1 flex-col gap-8 px-5 py-7 @3xl:gap-10 @3xl:px-8 @3xl:py-9">
        {/* Section 1: Hero & Live Multi-Currency Operating Vault */}
        <section
          ref={accountsRef}
          className="grid grid-cols-1 items-stretch gap-6 @3xl:grid-cols-12 @4xl:gap-8"
        >
          {/* Left 6 Columns: Crisp Executive Proposition & Consolidated KPIs */}
          <div className="flex flex-col justify-between gap-6 @3xl:col-span-6">
            <div className="flex flex-col items-start gap-4">
              <div
                className="inline-flex items-center gap-2 border px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: p.accentSoft,
                  borderColor: p.accentBorder,
                  color: p.accentText,
                  borderRadius: `${p.badgeRadiusPx}px`
                }}
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {isZh
                    ? "直连 38 国本地清算网络 · T+0 批发汇率"
                    : "38 Local Clearing Rails · T+0 Interbank FX"}
                </span>
              </div>

              <h1
                className="text-2xl leading-[1.16] font-semibold tracking-tight @2xl:text-3xl @4xl:text-[40px]"
                style={{
                  fontFamily: p.fontDisplayCss,
                  letterSpacing: p.letterSpacing
                }}
              >
                {isZh
                  ? "全球企业资金归集与多币种实时清结算。"
                  : "Global corporate treasury and instant multi-currency clearing."}
              </h1>

              <p
                className="max-w-[52ch] text-sm leading-relaxed @4xl:text-[15px]"
                style={{ color: palette.muted }}
              >
                {isZh
                  ? "在一套清透账本内统管美元、欧元、港币与日元同名托管专户，支持即期锁汇付款、硬件密钥双签审批与多币种企业卡费控。"
                  : "Manage named USD, EUR, HKD, and JPY custody vaults in one calm ledger—with wholesale FX locks, hardware dual-sign approvals, and native-currency corporate cards."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    settlementsRef.current?.scrollIntoView({
                      behavior: "smooth"
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90 @4xl:text-[13px]"
                  style={primaryBtnStyle}
                >
                  {isZh ? "发起跨境锁汇试算" : "Try Live FX Desk"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    cardsRef.current?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 border px-4 py-2.5 text-xs font-medium whitespace-nowrap transition-opacity hover:opacity-85 @4xl:text-[13px]"
                  style={secondaryBtnStyle}
                >
                  {isZh ? "企业钛金卡费控" : "Corporate Cards"}
                </button>
              </div>
            </div>

            {/* Consolidated Liquidity Strip — Elevated White Cards on Cool Slate Canvas */}
            <div className="grid grid-cols-3 gap-2.5 @4xl:gap-3">
              <div
                className="flex flex-col gap-1 border p-3 @4xl:p-3.5"
                style={cardSurfaceStyle}
              >
                <span
                  className="text-[11px] font-medium whitespace-nowrap"
                  style={{ color: palette.muted }}
                >
                  {isZh ? "集团综合头寸" : "Total Cash"}
                </span>
                <span className="font-mono text-[15px] font-semibold tracking-tight whitespace-nowrap tabular-nums @4xl:text-lg">
                  {isZh ? "¥6,143万" : "$8.52M"}
                </span>
                <span
                  className="text-[11px] font-medium whitespace-nowrap tabular-nums"
                  style={{ color: positiveText }}
                >
                  {isZh ? "四币种归集" : "4 Vaults Live"}
                </span>
              </div>

              <div
                className="flex flex-col gap-1 border p-3 @4xl:p-3.5"
                style={cardSurfaceStyle}
              >
                <span
                  className="text-[11px] font-medium whitespace-nowrap"
                  style={{ color: palette.muted }}
                >
                  {isZh ? "美元隔夜收益" : "Sweep APY"}
                </span>
                <span className="font-mono text-[15px] font-semibold tracking-tight whitespace-nowrap tabular-nums @4xl:text-lg">
                  4.65%
                </span>
                <span
                  className="text-[11px] font-medium whitespace-nowrap"
                  style={{ color: palette.muted }}
                >
                  {isZh ? "按日计息托管" : "Daily T-Bill"}
                </span>
              </div>

              <div
                className="flex flex-col gap-1 border p-3 @4xl:p-3.5"
                style={cardSurfaceStyle}
              >
                <span
                  className="text-[11px] font-medium whitespace-nowrap"
                  style={{ color: palette.muted }}
                >
                  {isZh ? "即期换汇点差" : "FX Spread"}
                </span>
                <span className="font-mono text-[15px] font-semibold tracking-tight whitespace-nowrap tabular-nums @4xl:text-lg">
                  0.12%
                </span>
                <span
                  className="text-[11px] font-medium whitespace-nowrap"
                  style={{ color: p.accentText }}
                >
                  {isZh ? "银行间中间价" : "Mid-Market"}
                </span>
              </div>
            </div>
          </div>

          {/* Right 6 Columns: Elevated White Multi-Currency Operating Card + Studio Hardware Preview */}
          <div
            className="flex flex-col justify-between gap-4 overflow-hidden border p-5 @3xl:col-span-6 @4xl:p-6"
            style={cardSurfaceStyle}
          >
            {/* Top Currency Switcher Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                {TREASURY_ACCOUNTS.map((acc) => {
                  const selected = acc.code === activeAccount.code;
                  return (
                    <button
                      key={acc.code}
                      type="button"
                      onClick={() => setActiveCurrency(acc.code)}
                      className="cursor-pointer border px-2.5 py-1 font-mono text-xs font-semibold transition-all"
                      style={{
                        backgroundColor: selected
                          ? p.actionBg
                          : palette.elevated,
                        color: selected ? p.actionFg : palette.ink,
                        borderColor: selected ? p.actionBg : palette.border,
                        borderRadius: `${p.ctrlRadiusPx}px`,
                        boxShadow: selected ? p.buttonShadow : "none"
                      }}
                    >
                      {acc.code}
                    </button>
                  );
                })}
              </div>

              <span
                className="inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-medium"
                style={{
                  backgroundColor: positiveBg,
                  borderColor: positiveBorder,
                  color: positiveText,
                  borderRadius: `${p.badgeRadiusPx}px`
                }}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: positiveText }}
                />
                {isZh ? "托管直连已就绪" : "Direct Custody Live"}
              </span>
            </div>

            {/* Selected Vault Balance & Routing Info */}
            <div
              className="flex flex-col gap-3 border p-4"
              style={insetPanelStyle}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold">
                    {isZh ? activeAccount.label.zh : activeAccount.label.en}
                  </div>
                  <div
                    className="mt-0.5 text-[11px]"
                    style={{ color: palette.muted }}
                  >
                    {isZh
                      ? activeAccount.bankRail.zh
                      : activeAccount.bankRail.en}
                  </div>
                </div>
                <span
                  className="font-mono text-[11px] tabular-nums"
                  style={{ color: palette.muted }}
                >
                  {activeAccount.accountTail}
                </span>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-3 border-t pt-3" style={{ borderColor: palette.border }}>
                <div>
                  <div
                    className="text-[11px] font-medium"
                    style={{ color: palette.muted }}
                  >
                    {isZh ? "当前可用结算余额" : "Available Clearing Balance"}
                  </div>
                  <div className="mt-0.5 font-mono text-2xl font-semibold tracking-tight tabular-nums @4xl:text-[28px]">
                    {activeAccount.balanceFormatted}
                  </div>
                  <div
                    className="mt-0.5 font-mono text-[11px] tabular-nums"
                    style={{ color: palette.muted }}
                  >
                    {isZh
                      ? activeAccount.cnyEquivalent
                      : activeAccount.usdEquivalent}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-right font-mono text-xs tabular-nums">
                  <div>
                    <div
                      className="font-sans text-[11px]"
                      style={{ color: palette.muted }}
                    >
                      {isZh ? "本月流入" : "30d Inflow"}
                    </div>
                    <div className="font-semibold" style={{ color: positiveText }}>
                      {activeAccount.monthlyInflow}
                    </div>
                  </div>
                  <div>
                    <div
                      className="font-sans text-[11px]"
                      style={{ color: palette.muted }}
                    >
                      {isZh ? "本月划出" : "30d Outflow"}
                    </div>
                    <div className="font-semibold">
                      {activeAccount.monthlyOutflow}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Studio Hardware Card Strip + Overnight Auto-Sweep Switch */}
            <div className="grid grid-cols-1 items-center gap-3.5 @xl:grid-cols-12">
              <div
                className="relative h-32 overflow-hidden border @xl:col-span-6"
                style={{
                  borderColor: palette.border,
                  borderRadius: `${p.ctrlRadiusPx}px`,
                  backgroundColor: palette.elevated
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={hardwareVisualSrc}
                  alt={
                    isZh
                      ? "维尔司库阳极氧化金属企业结算卡与硬件签名密钥"
                      : "Vale anodized titanium corporate settlement cards and security token"
                  }
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div
                className="flex h-full flex-col justify-between gap-2.5 border p-3.5 @xl:col-span-6"
                style={insetPanelStyle}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold">
                      {isZh ? "日终闲置自动生息" : "Overnight Sweep"}
                    </div>
                    <p
                      className="mt-0.5 text-[11px] leading-snug"
                      style={{ color: palette.muted }}
                    >
                      {isZh
                        ? `超额现金转入托管池（${activeAccount.yieldRate} 年化）`
                        : `Sweeps excess liquidity at ${activeAccount.yieldRate} APY`}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={autoSweepEnabled}
                    onClick={() => setAutoSweepEnabled((v) => !v)}
                    className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors"
                    style={{
                      backgroundColor: autoSweepEnabled
                        ? p.actionBg
                        : palette.border
                    }}
                  >
                    <span
                      className="h-4 w-4 rounded-full transition-transform"
                      style={{
                        backgroundColor: autoSweepEnabled
                          ? p.actionFg
                          : palette.surface,
                        transform: autoSweepEnabled
                          ? "translateX(16px)"
                          : "translateX(0px)"
                      }}
                    />
                  </button>
                </div>

                <div
                  className="flex items-center justify-between gap-2 border-t pt-2 text-[11px] whitespace-nowrap"
                  style={{ borderColor: palette.border }}
                >
                  <span style={{ color: palette.muted }}>
                    {isZh ? "FIDO2 双签" : "FIDO2 Guard"}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 font-medium"
                    style={{ color: p.accentText }}
                  >
                    <KeyRound className="h-3 w-3 shrink-0" />
                    {autoSweepEnabled
                      ? isZh
                        ? "自动归集"
                        : "Active"
                      : isZh
                        ? "已暂停"
                        : "Paused"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Cross-Border FX & Instant Clearing Desk */}
        <section
          ref={settlementsRef}
          className="overflow-hidden border p-5 @3xl:p-6"
          style={cardSurfaceStyle}
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-4" style={{ borderColor: palette.border }}>
            <div>
              <h2
                className="text-lg font-semibold tracking-tight @3xl:text-xl"
                style={{ fontFamily: p.fontDisplayCss }}
              >
                {isZh
                  ? "跨境即期锁汇与实时清算试算台"
                  : "Instant Cross-Border FX & Clearing Desk"}
              </h2>
              <p className="mt-1 text-xs" style={{ color: palette.muted }}>
                {isZh
                  ? "直连银行间批发外汇报价，固定 0.12% 透明清分点差，所见金额即为供应商足额实收。"
                  : "Live interbank mid-market FX with a flat 0.12% clearing fee—beneficiaries receive exact full principal."}
              </p>
            </div>

            <div
              className="inline-flex items-center gap-1.5 border px-3 py-1 font-mono text-xs tabular-nums"
              style={{
                backgroundColor: palette.elevated,
                borderColor: palette.border,
                borderRadius: `${p.badgeRadiusPx}px`
              }}
            >
              <ArrowLeftRight className="h-3.5 w-3.5" style={{ color: p.accentText }} />
              <span>
                1 USD = {activeCorridor.rateFromUsd} {activeCorridor.target}
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 @3xl:grid-cols-12">
            {/* Left Controls: Amount Presets + Destination Corridor */}
            <div className="flex flex-col gap-4 @3xl:col-span-7">
              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-medium">
                  <span>
                    {isZh
                      ? "选择美元扣款金额（USD 主清算户）"
                      : "Select USD Debit Principal (USD Operating Vault)"}
                  </span>
                  <span
                    className="font-mono tabular-nums"
                    style={{ color: palette.muted }}
                  >
                    {isZh ? "可用 $4,286,500" : "Avail. $4,286,500"}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {([25000, 100000, 250000] as const).map((lot) => {
                    const active = usdAmount === lot;
                    return (
                      <button
                        key={lot}
                        type="button"
                        onClick={() => {
                          setUsdAmount(lot);
                          setRateLocked(false);
                        }}
                        className="cursor-pointer border px-3 py-2.5 text-left font-mono text-xs font-semibold tabular-nums transition-all @3xl:text-sm"
                        style={{
                          backgroundColor: active
                            ? p.accentSoft
                            : palette.elevated,
                          borderColor: active ? p.actionBg : palette.border,
                          color: active ? p.accentText : palette.ink,
                          borderRadius: `${p.ctrlRadiusPx}px`
                        }}
                      >
                        ${lot.toLocaleString("en-US")}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-2 text-xs font-medium">
                  {isZh
                    ? "收款币种与直连清算通道"
                    : "Destination Currency & Local Clearing Rail"}
                </div>
                <div className="grid grid-cols-1 gap-2 @xl:grid-cols-2">
                  {FX_CORRIDORS.map((item, idx) => {
                    const active = idx === corridorIdx;
                    return (
                      <button
                        key={item.target}
                        type="button"
                        onClick={() => {
                          setCorridorIdx(idx);
                          setRateLocked(false);
                        }}
                        className="flex cursor-pointer items-center justify-between gap-2 border px-3.5 py-2.5 text-left transition-all"
                        style={{
                          backgroundColor: active
                            ? palette.surface
                            : palette.elevated,
                          borderColor: active ? p.actionBg : palette.border,
                          borderRadius: `${p.ctrlRadiusPx}px`,
                          boxShadow: active ? p.buttonShadow : "none"
                        }}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold">
                            {isZh ? item.name.zh : item.name.en}
                          </div>
                          <div
                            className="mt-0.5 truncate text-[11px]"
                            style={{ color: palette.muted }}
                          >
                            {isZh ? item.arrivalNote.zh : item.arrivalNote.en}
                          </div>
                        </div>
                        <span
                          className="shrink-0 font-mono text-xs font-semibold tabular-nums"
                          style={{ color: active ? p.accentText : palette.muted }}
                        >
                          {item.rateFromUsd}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Settlement Breakdown & Lock Action */}
            <div
              className="flex flex-col justify-between gap-4 border p-4 @3xl:col-span-5"
              style={insetPanelStyle}
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: palette.muted }}>
                    {isZh ? "供应商实收外币金额" : "Beneficiary Full Credit"}
                  </span>
                  <span
                    className="font-mono text-[11px]"
                    style={{ color: p.accentText }}
                  >
                    {isZh
                      ? activeCorridor.railName.zh
                      : activeCorridor.railName.en}
                  </span>
                </div>

                <div className="font-mono text-2xl font-semibold tracking-tight tabular-nums @4xl:text-3xl">
                  {formatTargetAmount(targetAmount, activeCorridor.target)}
                </div>

                <div
                  className="mt-1 flex flex-col gap-1.5 border-t pt-3 text-xs"
                  style={{ borderColor: palette.border }}
                >
                  <div className="flex items-center justify-between">
                    <span style={{ color: palette.muted }}>
                      {isZh ? "透明清分服务费（0.12%）" : "Clearing Fee (0.12%)"}
                    </span>
                    <span className="font-mono font-medium tabular-nums">
                      ${clearingFeeUsd.toLocaleString("en-US")}.00
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span style={{ color: palette.muted }}>
                      {isZh ? "中转行全额扣费" : "Correspondent Deduction"}
                    </span>
                    <span className="font-mono font-medium tabular-nums">
                      $0.00
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span style={{ color: palette.muted }}>
                      {isZh ? "较传统电汇节省成本" : "Saved vs. Traditional Wire"}
                    </span>
                    <span
                      className="font-mono font-semibold tabular-nums"
                      style={{ color: positiveText }}
                    >
                      +${bankWireSavingsUsd.toLocaleString("en-US")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setRateLocked((v) => !v)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90"
                  style={primaryBtnStyle}
                >
                  {rateLocked ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      {isZh
                        ? "已锁汇 · 合约号 FX-2026-9042"
                        : "Rate Locked · Contract FX-2026-9042"}
                    </>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5" />
                      {isZh
                        ? "锁定即期汇率并生成付款单"
                        : "Lock Spot Rate & Stage Payout"}
                    </>
                  )}
                </button>
                <div
                  className="text-center text-[11px]"
                  style={{ color: palette.muted }}
                >
                  {rateLocked
                    ? isZh
                      ? "汇率已锁定 30 分钟有效，已转入下方双签审批台"
                      : "Spot rate guaranteed for 30 minutes and queued for dual sign-off"
                    : isZh
                      ? "锁汇后 30 分钟内免受市场汇率波动影响"
                      : "Holds live interbank quote firm for 30 minutes"}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Payables Dual-Sign Approval & Reconciliation Ledger */}
        <section
          className="overflow-hidden border p-5 @3xl:p-6"
          style={cardSurfaceStyle}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: palette.border }}>
            <div>
              <div className="flex items-center gap-2.5">
                <h2
                  className="text-lg font-semibold tracking-tight @3xl:text-xl"
                  style={{ fontFamily: p.fontDisplayCss }}
                >
                  {isZh
                    ? "应付账款双签审批与自动核销账本"
                    : "Payables Dual-Sign & Reconciliation Ledger"}
                </h2>
                <span
                  className="border px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums"
                  style={{
                    backgroundColor:
                      pendingCount > 0 ? pendingBg : positiveBg,
                    borderColor:
                      pendingCount > 0 ? pendingBorder : positiveBorder,
                    color: pendingCount > 0 ? pendingText : positiveText,
                    borderRadius: `${p.badgeRadiusPx}px`
                  }}
                >
                  {pendingCount > 0
                    ? isZh
                      ? `${pendingCount} 笔待复签`
                      : `${pendingCount} Pending`
                    : isZh
                      ? "全部已核销"
                      : "All Reconciled"}
                </span>
              </div>
              <p className="mt-1 text-xs" style={{ color: palette.muted }}>
                {isZh
                  ? "支持财务初审与总监硬件密钥双签放款，汇出后自动匹配合同发票并回写总账凭证。"
                  : "Enforce two-person hardware key sign-off and automatically sync settled SWIFT/SEPA receipts to ERP."}
              </p>
            </div>

            {/* Filter Chips */}
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: "all", zh: "全部流水", en: "All" },
                  { id: "pending", zh: "待双签", en: "Pending Sign" },
                  { id: "reconciled", zh: "已核销", en: "Reconciled" }
                ] as const
              ).map((tab) => {
                const active = ledgerFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setLedgerFilter(tab.id)}
                    className="cursor-pointer border px-3 py-1.5 text-xs font-medium transition-all"
                    style={{
                      backgroundColor: active ? p.actionBg : palette.elevated,
                      color: active ? p.actionFg : palette.ink,
                      borderColor: active ? p.actionBg : palette.border,
                      borderRadius: `${p.ctrlRadiusPx}px`
                    }}
                  >
                    {isZh ? tab.zh : tab.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Tabular Financial Table */}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs">
              <thead>
                <tr
                  className="border-b text-[11px] font-medium"
                  style={{
                    borderColor: palette.border,
                    color: palette.muted
                  }}
                >
                  <th className="py-2.5 pr-3 font-medium">
                    {isZh ? "凭证编号" : "Voucher"}
                  </th>
                  <th className="px-3 py-2.5 font-medium">
                    {isZh ? "交易对手与结算用途" : "Counterparty & Purpose"}
                  </th>
                  <th className="px-3 py-2.5 font-medium">
                    {isZh ? "清算通道" : "Clearing Rail"}
                  </th>
                  <th className="px-3 py-2.5 font-medium">
                    {isZh ? "状态" : "Status"}
                  </th>
                  <th className="px-3 py-2.5 text-right font-medium">
                    {isZh ? "原币结算金额" : "Amount"}
                  </th>
                  <th className="py-2.5 pl-3 text-right font-medium">
                    {isZh ? "审批操作" : "Action"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleLedger.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-8 text-center text-xs"
                      style={{ color: palette.muted }}
                    >
                      {isZh
                        ? "当前筛选条件下暂无待处理单据。"
                        : "No vouchers match the selected status filter."}
                    </td>
                  </tr>
                ) : (
                  visibleLedger.map((row) => {
                    const isPending = row.effectiveStatus === "pending";
                    return (
                      <tr
                        key={row.id}
                        className="border-b last:border-b-0"
                        style={{ borderColor: palette.border }}
                      >
                        <td className="py-3.5 pr-3 font-mono text-xs font-medium whitespace-nowrap tabular-nums">
                          {row.voucherNo}
                        </td>
                        <td className="px-3 py-3.5">
                          <div className="font-semibold">
                            {isZh ? row.beneficiary.zh : row.beneficiary.en}
                          </div>
                          <div
                            className="mt-0.5 text-[11px]"
                            style={{ color: palette.muted }}
                          >
                            {isZh ? row.purpose.zh : row.purpose.en}
                          </div>
                        </td>
                        <td className="px-3 py-3.5 whitespace-nowrap">
                          <span
                            className="inline-block border px-2 py-0.5 font-mono text-[11px]"
                            style={{
                              backgroundColor: palette.elevated,
                              borderColor: palette.border,
                              borderRadius: `${p.badgeRadiusPx}px`
                            }}
                          >
                            {row.rail}
                          </span>
                        </td>
                        <td className="px-3 py-3.5 whitespace-nowrap">
                          <span
                            className="inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-medium"
                            style={{
                              backgroundColor: isPending
                                ? pendingBg
                                : positiveBg,
                              borderColor: isPending
                                ? pendingBorder
                                : positiveBorder,
                              color: isPending ? pendingText : positiveText,
                              borderRadius: `${p.badgeRadiusPx}px`
                            }}
                          >
                            {isPending
                              ? isZh
                                ? "待双签复核"
                                : "Pending Sign"
                              : isZh
                                ? "已核销归档"
                                : "Reconciled"}
                          </span>
                        </td>
                        <td className="px-3 py-3.5 text-right font-mono text-xs font-semibold whitespace-nowrap tabular-nums">
                          {isZh ? row.amountZh : row.amountEn}
                        </td>
                        <td className="py-3.5 pl-3 text-right whitespace-nowrap">
                          {isPending ? (
                            <button
                              type="button"
                              onClick={() => handleApprovePayout(row.id)}
                              className="inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 text-[11px] font-semibold transition-opacity hover:opacity-90"
                              style={primaryBtnStyle}
                            >
                              {isZh ? "复签放款" : "Sign & Send"}
                            </button>
                          ) : (
                            <span
                              className="inline-flex items-center gap-1 text-[11px] font-medium"
                              style={{ color: palette.muted }}
                            >
                              <Check className="h-3.5 w-3.5" style={{ color: positiveText }} />
                              {isZh ? "水单已归档" : "Advice Filed"}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: Corporate Card Spend Controls & Transparent Institutional Pricing */}
        <div className="grid grid-cols-1 gap-6 @3xl:grid-cols-12">
          {/* Left 7 Columns: Corporate Cards & Budget Controls */}
          <section
            ref={cardsRef}
            className="flex flex-col justify-between gap-4 overflow-hidden border p-5 @3xl:col-span-7 @3xl:p-6"
            style={cardSurfaceStyle}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  className="text-lg font-semibold tracking-tight"
                  style={{ fontFamily: p.fontDisplayCss }}
                >
                  {isZh
                    ? "多币种企业钛金卡与部门额度管控"
                    : "Multi-Currency Corporate Cards & Spend Caps"}
                </h2>
                <p className="mt-1 text-xs" style={{ color: palette.muted }}>
                  {isZh
                    ? "消费直接从对应原币种司库账户扣款，免收 1.5% 跨境转换费，超额自动拦截。"
                    : "Settle SaaS, cloud, and travel spend directly from native currency vaults with 0% FX markup."}
                </p>
              </div>
              <CreditCard
                className="h-5 w-5 shrink-0"
                style={{ color: p.accentText }}
              />
            </div>

            <div className="flex flex-col gap-3">
              {CORPORATE_CARD_PROGRAMS.map((card) => {
                const isFrozen = frozenCardIds.includes(card.id);
                return (
                  <div
                    key={card.id}
                    className="flex flex-col gap-3 border p-4"
                    style={insetPanelStyle}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold">
                            {isZh ? card.holderDept.zh : card.holderDept.en}
                          </span>
                          <span
                            className="font-mono text-[11px]"
                            style={{ color: palette.muted }}
                          >
                            {card.cardTail}
                          </span>
                        </div>
                        <div
                          className="mt-0.5 text-[11px]"
                          style={{ color: palette.muted }}
                        >
                          {isZh ? card.cardType.zh : card.cardType.en}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleCardFreeze(card.id)}
                        className="cursor-pointer border px-2.5 py-1 text-[11px] font-medium transition-opacity hover:opacity-85"
                        style={{
                          backgroundColor: isFrozen
                            ? pendingBg
                            : palette.surface,
                          borderColor: isFrozen
                            ? pendingBorder
                            : palette.border,
                          color: isFrozen ? pendingText : palette.ink,
                          borderRadius: `${p.ctrlRadiusPx}px`
                        }}
                      >
                        {isFrozen
                          ? isZh
                            ? "已冻结 · 点击解冻"
                            : "Frozen · Unfreeze"
                          : isZh
                            ? "临时冻结卡片"
                            : "Freeze Card"}
                      </button>
                    </div>

                    {/* Monthly Cap Progress Bar */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                        <span style={{ color: palette.muted }}>
                          {isZh ? "本月已用额度" : "Monthly Spend"}:{" "}
                          <strong style={{ color: palette.ink }}>
                            {isZh ? card.spentZh : card.spentEn}
                          </strong>{" "}
                          / {isZh ? card.limitZh : card.limitEn}
                        </span>
                        <span style={{ color: isFrozen ? pendingText : p.accentText }}>
                          {isFrozen
                            ? isZh
                              ? "暂停授权"
                              : "Paused"
                            : `${card.utilizationPct}%`}
                        </span>
                      </div>
                      <div
                        className="h-2 w-full overflow-hidden rounded-full"
                        style={{ backgroundColor: palette.border }}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${card.utilizationPct}%`,
                            backgroundColor: isFrozen
                              ? pendingText
                              : p.actionBg
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Right 5 Columns: Transparent Institutional Pricing */}
          <section
            ref={pricingRef}
            className="flex flex-col justify-between gap-4 overflow-hidden border p-5 @3xl:col-span-5 @3xl:p-6"
            style={cardSurfaceStyle}
          >
            <div>
              <h2
                className="text-lg font-semibold tracking-tight"
                style={{ fontFamily: p.fontDisplayCss }}
              >
                {isZh ? "透明企业账户费率" : "Transparent Treasury Pricing"}
              </h2>
              <p className="mt-1 text-xs" style={{ color: palette.muted }}>
                {isZh
                  ? "无开户费、无最低存款门槛，按实际换汇金额公开计费。"
                  : "Zero setup fees or minimum balance traps—pay only wholesale FX spreads."}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div
                className="flex flex-col gap-2 border p-4"
                style={insetPanelStyle}
              >
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold">
                    {isZh ? "标准出海企业版" : "Growth Treasury"}
                  </span>
                  <span className="font-mono text-base font-semibold tabular-nums">
                    {isZh ? "¥0 / 月" : "$0 / mo"}
                  </span>
                </div>
                <ul
                  className="flex flex-col gap-1.5 text-xs"
                  style={{ color: palette.muted }}
                >
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0" style={{ color: positiveText }} />
                    {isZh
                      ? "免费开通美、欧、英、港四地同名账户"
                      : "Named USD, EUR, GBP & HKD local vaults"}
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0" style={{ color: positiveText }} />
                    {isZh
                      ? "无限签发部门虚拟卡与 5 张实体钛金卡"
                      : "Unlimited virtual cards + 5 physical titanium cards"}
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0" style={{ color: positiveText }} />
                    {isZh
                      ? "即期换汇统一点差 0.12%，本地清算免费"
                      : "0.12% flat FX spread · $0 SEPA/ACH/FPS wires"}
                  </li>
                </ul>
              </div>

              <div
                className="flex flex-col gap-2 border p-4"
                style={{
                  backgroundColor: p.accentSoft,
                  borderColor: p.accentBorder,
                  borderRadius: `${p.ctrlRadiusPx}px`
                }}
              >
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold">
                    {isZh ? "跨国集团司库直连版" : "Enterprise ERP Suite"}
                  </span>
                  <span
                    className="font-mono text-xs font-semibold"
                    style={{ color: p.accentText }}
                  >
                    {isZh ? "阶梯锁汇点差 0.06%" : "0.06% Volume FX"}
                  </span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: palette.muted }}>
                  {isZh
                    ? "支持多法人实体集团资金池、90 天远期外汇套保及 SAP / NetSuite 银企直连专线。"
                    : "Multi-entity cash pooling, 90-day forward FX hedging, and dedicated SAP / NetSuite webhooks."}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Clean Minimal Institutional Footer */}
        <footer
          className="flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-xs"
          style={{ borderColor: palette.border, color: palette.muted }}
        >
          <span>
            {isZh
              ? "© 2026 Vale Treasury Inc. · 客户备付金全额存放于一级清算托管银行专户"
              : "© 2026 Vale Treasury Inc. · Client funds safeguarded in Tier-1 custody vaults"}
          </span>
          <span className="font-mono text-[11px]">
            SOC 2 Type II · ISO 27001 · PCI-DSS Level 1
          </span>
        </footer>
      </div>
    </div>
  );
}
