"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { KestrelShell } from "../components/shell";
import { TiltedShowcase } from "../components/tilted-showcase";
import { FeaturesTrio } from "../components/features-trio";
import { ScaleBento } from "../components/scale-bento";
import { GovernanceBento } from "../components/governance-bento";
import { PricingSection, FaqSection } from "../components/pricing-faq";

export interface KestrelHomeViewProps {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}

export function KestrelHomeView({
  mode,
  isZh = false,
  onNavigate
}: KestrelHomeViewProps) {
  const handleLink = (path: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <KestrelShell
      activePath="/"
      mode={mode}
      isZh={isZh}
      onNavigate={onNavigate}
    >
      {/* Hero Section */}
      <section className="mx-auto max-w-[1200px] overflow-visible px-6 pt-12 pb-6 @md:pt-20 @md:pb-10">
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[760px]"
        >
          <h1 className="text-[28px] font-bold tracking-[-0.035em] leading-[1.16] text-[var(--tpl-ink)] @md:text-[48px] @md:leading-[1.06] @3xl:text-[60px]">
            {isZh ? (
              <>
                自动推进业务的智能体，
                <br />
                全程可控的审批护栏。
              </>
            ) : (
              <>
                Agents built to execute.
                <br />
                Guardrails built to trust.
              </>
            )}
          </h1>

          <p className="mt-5 max-w-[490px] text-[15px] leading-relaxed text-[var(--tpl-muted)] @md:text-[17px]">
            {isZh
              ? "部署能够自主拆解计划、直接调用业务工具并汇报结果的智能体，全程无缝融入团队现有协作流程。"
              : "Deploy AI agents that plan, act across your tools, and report verified outcomes—without changing how your teams work."}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 overflow-visible">
            <Link
              href="/signup"
              onClick={handleLink("/signup")}
              style={{ boxShadow: "var(--tpl-shadow-brand)" }}
              className="inline-flex items-center justify-center rounded-lg bg-[var(--tpl-accent)] px-5 py-2.5 text-sm font-medium text-[var(--tpl-accent-fg)] transition-opacity hover:opacity-90"
            >
              {isZh ? "开启免费试用" : "Start your free trial"}
            </Link>

            <Link
              href="/pricing"
              onClick={handleLink("/pricing")}
              className="text-sm font-medium text-[var(--tpl-ink)] transition-opacity hover:opacity-70"
            >
              {isZh ? "查看分角色演示" : "View role based demos"}
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 @md:mt-10"
        >
          <TiltedShowcase variant="hero" isZh={isZh} />
        </motion.div>
      </section>

      {/* Brand Bar + 3-Card Feature Trio */}
      <FeaturesTrio isZh={isZh} />

      {/* Built for Speed Showcase + 2-Col Precision Bento + 3-Col Sub-features */}
      <ScaleBento isZh={isZh} />

      {/* Governed AI Showcase + 2x2 Bento (Audit / RBAC Portraits / Approval / Guardrails) */}
      <GovernanceBento isZh={isZh} />

      {/* Asymmetric 2-Col Pricing */}
      <PricingSection isZh={isZh} onNavigate={onNavigate} />

      {/* Hairline Accordion FAQ */}
      <FaqSection isZh={isZh} />
    </KestrelShell>
  );
}

export default function HomePage() {
  return <KestrelHomeView />;
}
