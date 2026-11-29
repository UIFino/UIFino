import { PlanComparison } from "../../components/plan-comparison";
import { PricingFaq } from "../../components/pricing-faq";
import { TierCards } from "../../components/tier-cards";

export function TieredPricingView({
  mode = "dark",
  isZh = false,
  highlightedSection
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly highlightedSection?: string;
}) {
  return (
    <div
      data-stripe-mode={mode}
      className="min-h-full bg-[var(--stp-canvas)] text-[var(--stp-ink)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1080px] px-5 py-12">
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
