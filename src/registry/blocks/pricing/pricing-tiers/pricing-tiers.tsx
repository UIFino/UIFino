"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export type PricingBilling = "monthly" | "annual";

export interface PricingTier {
  readonly id: string;
  readonly name: string;
  readonly monthlyPrice: number | null;
  readonly customPrice?: string;
  readonly volume: string;
  readonly overage?: string;
  readonly features: readonly string[];
  readonly cta: string;
  readonly highlighted?: boolean;
  readonly badge?: string;
}

export interface PricingTiersProps {
  readonly title: string;
  readonly description?: string;
  readonly tiers: readonly PricingTier[];
  readonly monthlyLabel: string;
  readonly annualLabel: string;
  readonly annualDiscount: number;
  readonly perMonth: string;
  readonly billedAnnually: string;
  readonly billedMonthly: string;
  readonly onSelect?: (tierId: string, billing: PricingBilling) => void;
}

export function annualMonthlyPrice(monthlyPrice: number, discount: number): number {
  return Math.round(monthlyPrice * (1 - discount) * 100) / 100;
}

function formatPrice(value: number): string {
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;
}

export function PricingTiers({
  title,
  description,
  tiers,
  monthlyLabel,
  annualLabel,
  annualDiscount,
  perMonth,
  billedAnnually,
  billedMonthly,
  onSelect
}: PricingTiersProps) {
  const [billing, setBilling] = useState<PricingBilling>("annual");

  return (
    <section className="@container bg-background text-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-16 @3xl:px-8 @3xl:py-24">
        <div className="flex max-w-xl flex-col items-center gap-3 text-center">
          <h2 className="font-heading text-4xl font-semibold tracking-tight text-balance @3xl:text-5xl">{title}</h2>
          {description ? <p className="text-muted-foreground text-balance">{description}</p> : null}
        </div>

        <Tabs value={billing} onValueChange={(value) => setBilling(value as PricingBilling)}>
          <TabsList>
            <TabsTrigger value="monthly" className="px-4">
              {monthlyLabel}
            </TabsTrigger>
            <TabsTrigger value="annual" className="px-4">
              {annualLabel}
              <Badge variant="secondary" className="bg-chart-2/15 text-foreground">
                -{Math.round(annualDiscount * 100)}%
              </Badge>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="grid w-full gap-4 @3xl:grid-cols-2 @6xl:grid-cols-4">
          {tiers.map((tier) => {
            const monthly = tier.monthlyPrice;
            const shown =
              monthly === null ? null : billing === "annual" ? annualMonthlyPrice(monthly, annualDiscount) : monthly;
            const hint =
              monthly === null || monthly === 0
                ? null
                : billing === "annual"
                  ? billedAnnually.replace("{total}", formatPrice(Math.round(annualMonthlyPrice(monthly, annualDiscount) * 12 * 100) / 100))
                  : billedMonthly;

            return (
              <div
                key={tier.id}
                className={cn(
                  "bg-card text-card-foreground flex min-w-0 flex-col gap-6 rounded-xl border p-6",
                  tier.highlighted && "border-primary ring-primary ring-1"
                )}
              >
                <div className="flex h-6 items-center justify-between gap-2">
                  <h3 className="truncate text-base font-medium">{tier.name}</h3>
                  {tier.badge ? <Badge>{tier.badge}</Badge> : null}
                </div>

                <div className="flex flex-col gap-1 @3xl:min-h-20">
                  {shown === null ? (
                    <p className="text-4xl font-semibold tracking-tight">{tier.customPrice}</p>
                  ) : (
                    <p className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-semibold tracking-tight tabular-nums">{formatPrice(shown)}</span>
                      <span className="text-muted-foreground text-sm">{perMonth}</span>
                    </p>
                  )}
                  <p className="text-muted-foreground text-sm">{hint}</p>
                </div>

                <Button
                  variant={tier.highlighted ? "default" : "outline"}
                  className="w-full"
                  onClick={() => onSelect?.(tier.id, billing)}
                >
                  {tier.cta}
                </Button>

                <Separator />

                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium">{tier.volume}</p>
                  {tier.overage ? <p className="text-muted-foreground text-sm">{tier.overage}</p> : null}
                </div>

                <ul className="flex flex-col gap-3 text-sm">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="text-chart-2 mt-0.5 size-4 shrink-0" />
                      <span className="text-muted-foreground min-w-0 break-words">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
