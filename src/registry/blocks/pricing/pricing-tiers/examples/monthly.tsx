"use client";

import { PricingTiers } from "../pricing-tiers";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  return <PricingTiers {...content[lang]} defaultBilling="monthly" />;
}
