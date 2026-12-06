"use client";

import { useState } from "react";
import { InvoiceLedgerTable } from "../invoice-ledger-table";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const c = content[lang];
  const [status, setStatus] = useState<"error" | "ready">("error");
  return (
    <div className="@container flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <InvoiceLedgerTable
        ledger={c.error}
        labels={c.labels}
        status={status}
        onRetry={() => setStatus("ready")}
      />
    </div>
  );
}
