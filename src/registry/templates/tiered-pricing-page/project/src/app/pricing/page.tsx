import { PlanComparison } from "../../components/plan-comparison";
import { PricingFaq } from "../../components/pricing-faq";
import { TierCards } from "../../components/tier-cards";

const ANCHORS = [
  { id: "billing", zh: "计费配置", en: "Billing" },
  { id: "tiers", zh: "套餐方案", en: "Plans" },
  { id: "comparison", zh: "能力对比", en: "Comparison" },
  { id: "faq", zh: "常见问答", en: "FAQ" }
] as const;

export function TieredPricingView({
  mode,
  isZh = false,
  highlightedSection
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly highlightedSection?: string;
}) {
  return (
    <div
      {...(mode ? { "data-tpl-mode": mode } : {})}
      className="@container min-h-full bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] antialiased transition-colors duration-200"
      style={{ fontFamily: "var(--tpl-font-body)" }}
    >
      <div className="mx-auto max-w-[1100px] px-4 py-8 @sm:px-6 @lg:py-10">
        {/* Lightweight In-Page Anchor Jump Strip */}
        <nav
          className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tpl-border)] pb-3 text-xs"
          aria-label={isZh ? "页面区块索引" : "Page sections"}
        >
          <span className="font-semibold tracking-tight text-[var(--tpl-ink)]">
            {isZh ? "Meridian 账务与计费方案" : "Meridian Billing"}
          </span>
          <div className="flex flex-wrap items-center gap-1">
            {ANCHORS.map((item) => {
              const active = highlightedSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)]"
                      : "text-[var(--tpl-muted)] hover:bg-[var(--tpl-elevated)] hover:text-[var(--tpl-ink)]"
                  }`}
                >
                  {isZh ? item.zh : item.en}
                </a>
              );
            })}
          </div>
        </nav>

        <TierCards isZh={isZh} highlightedSection={highlightedSection} />
        <PlanComparison isZh={isZh} highlighted={highlightedSection === "comparison"} />
        <PricingFaq isZh={isZh} highlighted={highlightedSection === "faq"} />
      </div>
    </div>
  );
}

export default function TieredPricingPage() {
  return <TieredPricingView />;
}
