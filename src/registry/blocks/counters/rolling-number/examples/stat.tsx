"use client";

import { useEffect, useState } from "react";

import { RollingNumber } from "../rolling-number";
import { stat } from "./content";

const START = 18420;
const TICK_MS = 2000;

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = stat[lang];
  const [orders, setOrders] = useState(START);

  useEffect(() => {
    const timer = setInterval(() => setOrders((n) => n + 1 + Math.floor(Math.random() * 6)), TICK_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="@container flex min-h-svh flex-col items-center justify-center gap-3 bg-background px-4 py-16">
      <p className="text-base text-muted-foreground">{t.title}</p>
      <RollingNumber
        value={orders}
        locale={t.locale}
        duration={0.9}
        stagger={0.08}
        announce={false}
        className="font-heading text-7xl font-medium @3xl:text-9xl"
      />
    </div>
  );
}
