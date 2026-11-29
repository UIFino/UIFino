import { Check, Minus } from "lucide-react";

const GROUPS = [
  {
    groupEn: "CHECKOUT & METERING",
    groupZh: "收单与计量",
    rows: [
      {
        labelEn: "Global payment methods (Apple Pay, SEPA, Pix)",
        labelZh: "全球本地支付通道（Apple Pay / SEPA 等）",
        std: true,
        growth: true,
        scale: true
      },
      {
        labelEn: "Sub-second usage aggregation & overage alerts",
        labelZh: "实时用量聚合与超额阈值告警",
        std: false,
        growth: true,
        scale: true
      },
      {
        labelEn: "Multi-entity consolidated general ledger",
        labelZh: "跨实体合并财务总账导出",
        std: false,
        growth: false,
        scale: true
      }
    ]
  },
  {
    groupEn: "SECURITY & COMPLIANCE",
    groupZh: "风控与合规",
    rows: [
      {
        labelEn: "Adaptive 3DS2 & Radar risk scoring",
        labelZh: "自适应 3DS2 与实时欺诈评分",
        std: true,
        growth: true,
        scale: true
      },
      {
        labelEn: "HMAC signed webhook delivery logs",
        labelZh: "HMAC 签名事件回执与重放审计",
        std: "7d",
        growth: "90d",
        scale: "365d"
      }
    ]
  }
] as const;

function CellValue({ val }: { readonly val: boolean | string }) {
  if (typeof val === "string") {
    return <span className="font-mono text-xs tabular-nums text-[var(--stp-ink)]">{val}</span>;
  }
  return val ? (
    <Check className="mx-auto h-3.5 w-3.5 text-[var(--stp-mint)]" />
  ) : (
    <Minus className="mx-auto h-3.5 w-3.5 text-[var(--stp-muted)]/50" />
  );
}

export function PlanComparison({
  isZh = false,
  highlighted
}: {
  readonly isZh?: boolean;
  readonly highlighted?: boolean;
}) {
  return (
    <section
      id="compare"
      className={`grid gap-4 border-b border-[var(--stp-border)] py-10 ${
        highlighted ? "ring-1 ring-[var(--stp-accent)]/40 ring-offset-4 ring-offset-[var(--stp-canvas)]" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[var(--stp-ink)]">
          {isZh ? "分组功能对比矩阵" : "Capability Comparison"}
        </h2>
        <span className="font-mono text-[11px] text-[var(--stp-muted)]">
          STANDARD · GROWTH · SCALE
        </span>
      </div>

      <div className="overflow-x-auto border border-[var(--stp-border)] bg-[var(--stp-surface)]">
        <table className="w-full min-w-[560px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--stp-border)] bg-[var(--stp-canvas)] font-mono text-[11px] uppercase text-[var(--stp-muted)]">
              <th className="px-4 py-3 font-medium">{isZh ? "核心能力" : "Capability"}</th>
              <th className="w-28 px-3 py-3 text-center font-medium">Standard</th>
              <th className="w-28 px-3 py-3 text-center font-medium text-[var(--stp-mint)]">Growth</th>
              <th className="w-28 px-3 py-3 text-center font-medium">Scale</th>
            </tr>
          </thead>
          <tbody>
            {GROUPS.map((grp) => (
              <tr key={grp.groupEn} className="contents">
                <tr className="border-b border-[var(--stp-border)] bg-[var(--stp-elevated)]/60">
                  <td
                    colSpan={4}
                    className="px-4 py-2 font-mono text-[10.5px] font-semibold tracking-wider text-[var(--stp-muted)]"
                  >
                    {isZh ? grp.groupZh : grp.groupEn}
                  </td>
                </tr>
                {grp.rows.map((row) => (
                  <tr
                    key={row.labelEn}
                    className="border-b border-[var(--stp-border)] last:border-b-0"
                  >
                    <td className="px-4 py-3 text-[var(--stp-ink)]">
                      {isZh ? row.labelZh : row.labelEn}
                    </td>
                    <td className="px-3 py-3 text-center">
                      <CellValue val={row.std} />
                    </td>
                    <td className="px-3 py-3 text-center">
                      <CellValue val={row.growth} />
                    </td>
                    <td className="px-3 py-3 text-center">
                      <CellValue val={row.scale} />
                    </td>
                  </tr>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
