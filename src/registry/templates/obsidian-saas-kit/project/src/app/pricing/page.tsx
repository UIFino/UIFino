import { PricingMatrix } from "../../components/pricing-matrix";
import { ObsidianShell } from "../../components/shell";

const ENTERPRISE_GUARDS = [
  {
    qEn: "Can we self-host the SQLite sync gateway?",
    qZh: "是否支持私有化部署本地同步网关？",
    aEn: "Yes. Enterprise clusters ship as a single static Rust binary or container image with S3/R2 snapshot backups.",
    aZh: "支持。企业版提供单二进制 Rust 网关与容器镜像，并原生对接对象存储快照备份。"
  },
  {
    qEn: "How are active vs guest viewer seats metered?",
    qZh: "活跃座席与只读成员如何计费？",
    aEn: "Unlimited read-only stakeholders and changelog subscribers are free on every workspace plan.",
    aZh: "所有方案下只读成员与外部协作者均不计费，仅按可写研发座席核算费用。"
  }
] as const;

export function ObsidianPricingView({
  mode = "dark",
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  return (
    <ObsidianShell activePath="/pricing" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <PricingMatrix isZh={isZh} onSelectPlan={onNavigate} />

      <section className="mx-auto max-w-[1120px] px-5 pb-14">
        <div className="border border-[var(--obs-border)] bg-[var(--obs-surface)]">
          {ENTERPRISE_GUARDS.map((item, idx) => (
            <div
              key={item.qEn}
              className={`grid gap-1.5 p-5 ${
                idx > 0 ? "border-t border-[var(--obs-border)]" : ""
              }`}
            >
              <h2 className="text-sm font-medium text-[var(--obs-ink)]">
                {isZh ? item.qZh : item.qEn}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--obs-muted)]">
                {isZh ? item.aZh : item.aEn}
              </p>
            </div>
          ))}
        </div>
      </section>
    </ObsidianShell>
  );
}

export default function PricingPage() {
  return <ObsidianPricingView />;
}
