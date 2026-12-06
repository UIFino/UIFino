"use client";

import { OtpVerificationCard } from "../otp-verification-card";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const c = content[lang];
  return (
    <div className="@container flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <OtpVerificationCard challenge={c.loading} labels={c.labels} status="loading" />
    </div>
  );
}
