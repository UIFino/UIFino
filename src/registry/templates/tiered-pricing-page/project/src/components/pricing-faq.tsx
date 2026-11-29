"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    qEn: "How are mid-cycle plan upgrades and metered overages prorated?",
    qZh: "月度中途升级方案或超额用量如何按比例结算？",
    aEn: "Upgrades apply immediately on a second-level proration ledger; unused days credit straight toward the higher tier.",
    aZh: "方案升级即时生效并按秒精确折算剩余天数抵扣，超出包内的用量自动按对应单价日结汇总。"
  },
  {
    qEn: "Do annual contracts lock our API quota headroom?",
    qZh: "签年付合约后可以随时弹性增购调用额度包吗？",
    aEn: "You can burst above your reserved event add-on at any time without hard rate-limiting on checkout endpoints.",
    aZh: "支付结算等核心链路永不因额度超限直接拒单，业务高峰期可按需叠加附加包或开启自动扩容。"
  },
  {
    qEn: "Can finance teams export reconciled payout statements automatically?",
    qZh: "财务团队能否定时自动拉取对账清算单据？",
    aEn: "Yes, daily CSV and JSON settlement reports sync to S3 buckets or NetSuite webhooks every morning at 04:00 UTC.",
    aZh: "支持每日 04:00 UTC 自动推送平账明细至对象存储或 ERP 接口，确保每一笔交易费率可逐笔回溯。"
  }
] as const;

export function PricingFaq({
  isZh = false,
  highlighted
}: {
  readonly isZh?: boolean;
  readonly highlighted?: boolean;
}) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      id="faq"
      className={`grid gap-4 pt-10 ${
        highlighted ? "ring-1 ring-[var(--stp-accent)]/40 ring-offset-4 ring-offset-[var(--stp-canvas)]" : ""
      }`}
    >
      <h2 className="text-lg font-semibold text-[var(--stp-ink)]">
        {isZh ? "计费与合规常见问答" : "Frequently Asked Questions"}
      </h2>

      <div className="divide-y divide-[var(--stp-border)] border border-[var(--stp-border)] bg-[var(--stp-surface)]">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.qEn}>
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-xs font-medium text-[var(--stp-ink)] transition-colors hover:bg-[var(--stp-elevated)]"
              >
                <span>{isZh ? item.qZh : item.qEn}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--stp-muted)] transition-transform ${
                    isOpen ? "rotate-180 text-[var(--stp-accent)]" : ""
                  }`}
                />
              </button>
              {isOpen ? (
                <div className="border-t border-[var(--stp-border)] bg-[var(--stp-canvas)]/50 px-5 py-3.5 text-xs leading-relaxed text-[var(--stp-muted)]">
                  {isZh ? item.aZh : item.aEn}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
