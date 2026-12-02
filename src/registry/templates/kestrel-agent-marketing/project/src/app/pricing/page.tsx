"use client";

import { motion } from "motion/react";
import { KestrelShell } from "../../components/shell";
import { PricingSection, FaqSection } from "../../components/pricing-faq";

export interface KestrelPricingViewProps {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}

export function KestrelPricingView({
  mode,
  isZh = false,
  onNavigate
}: KestrelPricingViewProps) {
  return (
    <KestrelShell
      activePath="/pricing"
      mode={mode}
      isZh={isZh}
      onNavigate={onNavigate}
    >
      {/* Centered Pricing Hero matching 16-subpage-pricing.png */}
      <section className="mx-auto max-w-[1200px] px-6 pt-16 pb-6 text-center @md:pt-24 @md:pb-10">
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-sm font-medium text-[var(--tpl-muted)]">
            {isZh ? "定价方案" : "Pricing"}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-[-0.035em] leading-[1.08] text-[var(--tpl-ink)] @md:text-[56px]">
            {isZh ? "简单、透明的企业级定价" : "Simple, transparent pricing"}
          </h1>
          <p className="mx-auto mt-4 max-w-[520px] text-[15px] leading-relaxed text-[var(--tpl-muted)] @md:text-base">
            {isZh
              ? "按团队当前规模选择合适方案，所有方案均包含 14 天完整功能试用，无需预绑信用卡。"
              : "Choose the plan that works best for your team. All plans include a 14-day free trial with no credit card required."}
          </p>
        </motion.div>
      </section>

      <PricingSection isZh={isZh} onNavigate={onNavigate} />
      <FaqSection isZh={isZh} />
    </KestrelShell>
  );
}

export default function PricingPage() {
  return <KestrelPricingView />;
}
