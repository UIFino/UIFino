"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { RollingNumber } from "../rolling-number";
import { regions } from "./content";

const STEP = 1250;
const START = 4999;

const formats = Object.fromEntries(
  ["USD", "EUR", "JPY", "INR", "EGP"].map((currency) => [currency, { style: "currency", currency }])
) as Record<string, Intl.NumberFormatOptions>;

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = regions[lang];
  const [amount, setAmount] = useState(START);

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-16">
      <Card className="@container w-full max-w-xl rounded-xl">
        <CardHeader>
          <CardTitle className="flex flex-wrap items-center justify-between gap-3">
            <span>{t.title}</span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setAmount(START)} disabled={amount === START}>
                {t.reset}
              </Button>
              <Button size="sm" onClick={() => setAmount((n) => n + STEP)}>
                {t.add}
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col divide-y divide-border">
            {t.items.map((item) => (
              <li key={item.id} className="flex items-baseline justify-between gap-3 py-3">
                <span className="truncate text-sm text-muted-foreground">{item.label}</span>
                <RollingNumber
                  value={amount}
                  locale={item.locale}
                  format={formats[item.currency]}
                  className="text-2xl font-medium"
                />
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
