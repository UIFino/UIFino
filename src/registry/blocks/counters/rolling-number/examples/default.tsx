"use client";

import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { RollingNumber } from "../rolling-number";
import { content } from "./content";

const PRICE_PER_SEAT = 12;
const YEARLY_FACTOR = 0.8;
const MIN_SEATS = 1;
const MAX_SEATS = 250;
const selectedSegment = "data-[state=on]:bg-foreground data-[state=on]:text-background";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = content[lang];
  const [seats, setSeats] = useState(8);
  const [period, setPeriod] = useState<"monthly" | "yearly">("monthly");

  const monthly = seats * PRICE_PER_SEAT * (period === "yearly" ? YEARLY_FACTOR : 1);
  const format = useMemo<Intl.NumberFormatOptions>(
    () => ({ style: "currency", currency: t.currency, minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    [t.currency]
  );
  const yearlyTotal = new Intl.NumberFormat(t.locale, format).format(monthly * 12);

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-16">
      <Card className="@container w-full max-w-md rounded-xl">
        <CardHeader>
          <CardTitle className="flex items-center justify-between gap-3">
            <span className="truncate">{t.plan}</span>
            <ToggleGroup
              type="single"
              variant="outline"
              size="sm"
              value={period}
              aria-label={t.billing}
              onValueChange={(next) => {
                if (next === "monthly" || next === "yearly") setPeriod(next);
              }}
            >
              <ToggleGroupItem value="monthly" className={selectedSegment}>{t.monthly}</ToggleGroupItem>
              <ToggleGroupItem value="yearly" className={selectedSegment}>{t.yearly}</ToggleGroupItem>
            </ToggleGroup>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline gap-2">
              <RollingNumber value={monthly} locale={t.locale} format={format} className="text-5xl font-semibold" />
              <span className="text-sm text-muted-foreground">{t.perMonth}</span>
            </div>
            <p className="truncate text-sm text-muted-foreground">
              {period === "yearly" ? t.billedYearly(yearlyTotal) : t.yearlyNote}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 border-y border-border py-4">
            <div className="flex flex-col">
              <span className="text-sm text-muted-foreground">{t.seats}</span>
              <span className="text-base font-medium tabular-nums">{t.seatUnit(seats)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label={t.decrease}
                disabled={seats <= MIN_SEATS}
                onClick={() => setSeats((n) => Math.max(MIN_SEATS, n - 1))}
              >
                <Minus />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label={t.increase}
                disabled={seats >= MAX_SEATS}
                onClick={() => setSeats((n) => Math.min(MAX_SEATS, n + 1))}
              >
                <Plus />
              </Button>
            </div>
          </div>

          <Button className="w-full">{t.cta}</Button>
        </CardContent>
      </Card>
    </div>
  );
}
