import { PricingCalculator } from "../../components/pricing-calculator";
import { ObsidianShell } from "../../components/shell";

export function ObsidianPricingView({
  mode,
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  return (
    <ObsidianShell activePath="/pricing" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <PricingCalculator isZh={isZh} onSelectPlan={onNavigate} />
    </ObsidianShell>
  );
}

export default function PricingPage() {
  return <ObsidianPricingView />;
}
