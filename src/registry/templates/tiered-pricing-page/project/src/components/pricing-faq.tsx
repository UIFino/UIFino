"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Mail } from "lucide-react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FAQS = [
  {
    id: "proration",
    qZh: "在计费周期中途升级方案或调整按量附加包时如何折算？",
    qEn: "How are mid-cycle plan upgrades or usage pack adjustments prorated?",
    aZh: "所有升级按当期剩余天数实时折算差价并合并至下期账单；调低档位或减少附加包额度产生的余额会自动结转为账户抵扣金。",
    aEn: "Upgrades are prorated by remaining billing days on your next invoice. Downgrades convert unused balance into automatic account credit."
  },
  {
    id: "overage",
    qZh: "如果某个月实时用量突发超过已购附加包，服务会中断吗？",
    qEn: "Will billing metering stop if monthly events spike above our pack?",
    aZh: "不会中断。系统内置 15% 免费突发缓冲窗口，并在用量达到 80% 与 100% 时通过邮件和 Webhook 自动预警，方便财务按需平滑扩容。",
    aEn: "Never. Every tier includes a 15% burst grace buffer alongside automated email and webhook alerts at 80% and 100% utilization."
  },
  {
    id: "erp-export",
    qZh: "是否支持导出多法人对账明细以对接财务系统？",
    qEn: "Can we export multi-entity reconciliation ledgers for our ERP?",
    aZh: "标准版与成长版均支持一键导出标准化 CSV 与 JSON 对账明细；规模企业版可直接配置每日自动同步凭证至 NetSuite 与 SAP。",
    aEn: "Standard and Growth include structured CSV and JSON ledger exports; Scale supports automated daily journal synchronization with NetSuite and SAP."
  },
  {
    id: "wire-invoice",
    qZh: "年度合同是否支持对公电汇、采购单（PO）与专用发票？",
    qEn: "Do annual contracts support wire transfers, purchase orders, and tax invoices?",
    aZh: "成长版与规模企业版的按年结算合同均支持对公银行转账、采购单编号标注与合规税务发票，无需绑定个人信用卡。",
    aEn: "Annual Growth and Scale plans support ACH/SEPA wire transfers, PO references, and consolidated tax invoices without requiring a card."
  }
] as const;

export function PricingFaq({
  isZh = false,
  highlighted = false
}: {
  readonly isZh?: boolean;
  readonly highlighted?: boolean;
}) {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);
  const [contactEmail, setContactEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleInquirySubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const clean = contactEmail.trim();
    if (!clean) {
      setSubmittedEmail(null);
      setEmailError(isZh ? "请输入企业工作邮箱。" : "Please enter your work email.");
      return;
    }
    if (!EMAIL_PATTERN.test(clean)) {
      setSubmittedEmail(null);
      setEmailError(
        isZh
          ? "邮箱格式有误，请输入完整地址（例如 finance@company.com）。"
          : "Enter a valid work email (for example finance@company.com)."
      );
      return;
    }

    setEmailError(null);
    setSubmittedEmail(clean);
    setContactEmail("");
  };

  return (
    <section
      id="faq"
      className={`mt-10 scroll-mt-16 grid gap-6 rounded-[calc(var(--tpl-radius)+2px)] border bg-[var(--tpl-surface)] p-5 transition-colors @sm:p-6 ${
        highlighted ? "border-[var(--tpl-accent)]" : "border-[var(--tpl-border)]"
      }`}
    >
      <div className="grid gap-1">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--tpl-muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--tpl-accent)]" />
          <span>{isZh ? "采购与计费常见问答" : "Procurement & billing FAQ"}</span>
        </span>
        <h2
          className="text-xl font-semibold tracking-[-0.02em] text-[var(--tpl-ink)] @sm:text-2xl"
          style={{ fontFamily: "var(--tpl-font-display)" }}
        >
          {isZh ? "消除财务与采购评估中的关键疑虑" : "Direct answers for finance and procurement review"}
        </h2>
      </div>

      {/* Collapsible Accordion */}
      <div className="divide-y divide-[var(--tpl-border)] overflow-hidden rounded-[var(--tpl-radius)] border border-[var(--tpl-border)]">
        {FAQS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="bg-[var(--tpl-surface)]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? "" : item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-[var(--tpl-canvas)]"
              >
                <span className="text-xs font-medium text-[var(--tpl-ink)] @sm:text-[13px]">
                  {isZh ? item.qZh : item.qEn}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[var(--tpl-ink)]" : "text-[var(--tpl-muted)]"
                  }`}
                />
              </button>
              {isOpen ? (
                <div className="border-t border-[var(--tpl-border)]/70 bg-[var(--tpl-canvas)]/70 px-4 py-3 text-xs leading-relaxed text-[var(--tpl-muted)]">
                  {isZh ? item.aZh : item.aEn}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Enterprise Custom Quote Inquiry Strip */}
      <div className="grid gap-4 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-elevated)]/70 p-4 @sm:p-5 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,380px)] @2xl:items-center">
        <div className="grid gap-1">
          <h3 className="text-sm font-semibold text-[var(--tpl-ink)]">
            {isZh
              ? "需要多法人定制费率或专享清分方案？"
              : "Need custom multi-entity volumes or ERP migration?"}
          </h3>
          <p className="text-xs leading-relaxed text-[var(--tpl-muted)]">
            {isZh
              ? "留下企业工作邮箱，财务方案工程师将在 1 个工作日内提供结构化测算表。"
              : "Share your work email and a billing engineer will respond within one business day."}
          </p>
        </div>

        <form onSubmit={handleInquirySubmit} noValidate className="grid gap-2">
          <div className="flex flex-wrap gap-2 @sm:flex-nowrap">
            <div
              className={`flex min-w-0 flex-1 items-center rounded-[calc(var(--tpl-radius)-2px)] border bg-[var(--tpl-surface)] px-3 py-2 ${
                emailError
                  ? "border-[var(--tpl-danger)]"
                  : "border-[var(--tpl-border)] focus-within:border-[var(--tpl-accent)]"
              }`}
            >
              <Mail className="mr-2 h-3.5 w-3.5 shrink-0 text-[var(--tpl-muted)]" />
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => {
                  setContactEmail(e.target.value);
                  if (emailError) setEmailError(null);
                }}
                placeholder="finance@company.com"
                aria-label={isZh ? "企业工作邮箱" : "Work email"}
                aria-invalid={Boolean(emailError)}
                className="w-full bg-transparent text-xs text-[var(--tpl-ink)] outline-none placeholder:text-[var(--tpl-muted)]/65"
              />
            </div>

            <button
              type="submit"
              className="shrink-0 cursor-pointer rounded-[calc(var(--tpl-radius)-2px)] bg-[var(--tpl-accent)] px-4 py-2 text-xs font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
            >
              {isZh ? "预约定制报价" : "Request quote"}
            </button>
          </div>

          {emailError ? (
            <div
              role="alert"
              className="flex items-center gap-1.5 text-[11px] text-[var(--tpl-danger)]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{emailError}</span>
            </div>
          ) : null}

          {submittedEmail ? (
            <div
              role="status"
              className="flex items-center gap-1.5 text-[11px] text-[var(--tpl-ok)]"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>
                {isZh
                  ? `已登记 ${submittedEmail}，财务顾问将尽快发送定制测算方案。`
                  : `Registered ${submittedEmail}. Our billing team will reach out shortly.`}
              </span>
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
