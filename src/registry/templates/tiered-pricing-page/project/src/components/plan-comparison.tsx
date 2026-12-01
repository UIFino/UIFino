"use client";

import { useState } from "react";
import { Check, Minus } from "lucide-react";

type MatrixGroupId = "all" | "metering" | "compliance" | "governance";

interface MatrixRow {
  readonly group: Exclude<MatrixGroupId, "all">;
  readonly featureZh: string;
  readonly featureEn: string;
  readonly standard: boolean | string;
  readonly growth: boolean | string;
  readonly scale: boolean | string;
}

const GROUP_FILTERS: readonly {
  readonly id: MatrixGroupId;
  readonly zh: string;
  readonly en: string;
}[] = [
  { id: "all", zh: "全部", en: "All" },
  { id: "metering", zh: "收单计量", en: "Metering" },
  { id: "compliance", zh: "风控合规", en: "Compliance" },
  { id: "governance", zh: "团队治理", en: "Governance" }
];

const MATRIX_ROWS: readonly MatrixRow[] = [
  {
    group: "metering",
    featureZh: "内置月度实时计量事件额度",
    featureEn: "Included monthly metered events",
    standard: "100k",
    growth: "500k",
    scale: "2M"
  },
  {
    group: "metering",
    featureZh: "多币种价格本与发票本地化",
    featureEn: "Multi-currency price books & localized invoices",
    standard: true,
    growth: true,
    scale: true
  },
  {
    group: "metering",
    featureZh: "失败扣款智能重试与催缴编排",
    featureEn: "Smart failed-payment retries & dunning",
    standard: false,
    growth: true,
    scale: true
  },
  {
    group: "compliance",
    featureZh: "自动税务核算与区域合规报表",
    featureEn: "Automated regional tax calculation & reports",
    standard: false,
    growth: true,
    scale: true
  },
  {
    group: "compliance",
    featureZh: "多法人清分总账与实时对平",
    featureEn: "Multi-entity sub-ledger clearing & reconciliation",
    standard: false,
    growth: false,
    scale: true
  },
  {
    group: "compliance",
    featureZh: "对账流水审计留存期限",
    featureEn: "Ledger audit log retention",
    standard: "90d",
    growth: "365d",
    scale: "7y"
  },
  {
    group: "governance",
    featureZh: "签名 Webhook 与失败事件重放",
    featureEn: "Signed webhooks & failed delivery replay",
    standard: true,
    growth: true,
    scale: true
  },
  {
    group: "governance",
    featureZh: "SAML 2.0 单点登录与 SCIM 目录同步",
    featureEn: "SAML 2.0 SSO & SCIM provisioning",
    standard: false,
    growth: false,
    scale: true
  },
  {
    group: "governance",
    featureZh: "NetSuite / SAP 每日总账凭证同步",
    featureEn: "Daily NetSuite & SAP journal sync",
    standard: false,
    growth: false,
    scale: true
  }
];

function renderCell(val: boolean | string, isZh: boolean) {
  if (val === true) {
    return (
      <span className="inline-flex items-center justify-center" aria-label={isZh ? "包含" : "Included"}>
        <Check className="h-4 w-4 text-[var(--tpl-ok)]" />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="inline-flex items-center justify-center" aria-label={isZh ? "不包含" : "Not included"}>
        <Minus className="h-4 w-4 text-[var(--tpl-muted)]/55" />
      </span>
    );
  }
  return (
    <span
      className="text-xs font-medium tabular-nums text-[var(--tpl-ink)]"
      style={{ fontFamily: "var(--tpl-font-mono)" }}
    >
      {val}
    </span>
  );
}

export function PlanComparison({
  isZh = false,
  highlighted = false
}: {
  readonly isZh?: boolean;
  readonly highlighted?: boolean;
}) {
  const [group, setGroup] = useState<MatrixGroupId>("all");

  const visibleRows =
    group === "all" ? MATRIX_ROWS : MATRIX_ROWS.filter((row) => row.group === group);

  return (
    <section
      id="comparison"
      className={`mt-10 scroll-mt-16 rounded-[calc(var(--tpl-radius)+2px)] border bg-[var(--tpl-surface)] p-5 transition-colors @sm:p-6 ${
        highlighted ? "border-[var(--tpl-accent)]" : "border-[var(--tpl-border)]"
      }`}
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--tpl-border)] pb-5">
        <div className="grid gap-1">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--tpl-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--tpl-accent)]" />
            <span>{isZh ? "能力对照矩阵" : "Feature comparison"}</span>
          </span>
          <h2
            className="text-xl font-semibold tracking-[-0.02em] text-[var(--tpl-ink)] @sm:text-2xl"
            style={{ fontFamily: "var(--tpl-font-display)" }}
          >
            {isZh ? "按业务模块逐项对比三档方案差异" : "Compare capabilities across billing tiers"}
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label={isZh ? "按模块筛选能力对比" : "Filter comparison matrix by group"}
        >
          {GROUP_FILTERS.map((item) => {
            const active = item.id === group;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setGroup(item.id)}
                className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--tpl-accent)] bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)]"
                    : "border-[var(--tpl-border)] bg-[var(--tpl-canvas)] text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"
                }`}
              >
                {isZh ? item.zh : item.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop / Wide Container Table View */}
      <div className="hidden overflow-hidden rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] @2xl:block">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--tpl-border)] bg-[var(--tpl-elevated)]">
              <th className="px-4 py-3 font-medium text-[var(--tpl-ink)]">
                {isZh ? "金融与账务能力" : "Billing & Finance Capability"}
              </th>
              <th className="w-[120px] px-4 py-3 text-center font-medium text-[var(--tpl-ink)]">
                {isZh ? "标准版" : "Standard"}
              </th>
              <th className="w-[120px] px-4 py-3 text-center font-semibold text-[var(--tpl-ink)]">
                {isZh ? "成长版" : "Growth"}
              </th>
              <th className="w-[120px] px-4 py-3 text-center font-medium text-[var(--tpl-ink)]">
                {isZh ? "规模企业版" : "Scale"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--tpl-border)]">
            {visibleRows.map((row) => (
              <tr
                key={row.featureEn}
                className="bg-[var(--tpl-surface)] transition-colors hover:bg-[var(--tpl-canvas)]"
              >
                <td className="px-4 py-3 text-[var(--tpl-ink)]">
                  {isZh ? row.featureZh : row.featureEn}
                </td>
                <td className="px-4 py-3 text-center">{renderCell(row.standard, isZh)}</td>
                <td className="bg-[var(--tpl-elevated)]/45 px-4 py-3 text-center">
                  {renderCell(row.growth, isZh)}
                </td>
                <td className="px-4 py-3 text-center">{renderCell(row.scale, isZh)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Narrow 390px Mobile Card Breakdown (Zero Horizontal Overflow) */}
      <div className="grid gap-2.5 @2xl:hidden">
        {visibleRows.map((row) => (
          <div
            key={row.featureEn}
            className="grid gap-2.5 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-canvas)] p-3.5"
          >
            <div className="text-xs font-medium text-[var(--tpl-ink)]">
              {isZh ? row.featureZh : row.featureEn}
            </div>
            <div className="grid grid-cols-3 gap-2 border-t border-[var(--tpl-border)] pt-2.5 text-center text-[11px]">
              <div className="grid gap-1">
                <span className="text-[var(--tpl-muted)]">{isZh ? "标准版" : "Standard"}</span>
                {renderCell(row.standard, isZh)}
              </div>
              <div className="grid gap-1 rounded bg-[var(--tpl-elevated)] py-1">
                <span className="font-semibold text-[var(--tpl-ink)]">
                  {isZh ? "成长版" : "Growth"}
                </span>
                {renderCell(row.growth, isZh)}
              </div>
              <div className="grid gap-1">
                <span className="text-[var(--tpl-muted)]">{isZh ? "企业版" : "Scale"}</span>
                {renderCell(row.scale, isZh)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
