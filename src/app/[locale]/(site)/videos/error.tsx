"use client";

import { useTranslations } from "next-intl";
import { ErrorState } from "@/components/patterns/state-views";

export default function VideosError({ reset }: { readonly reset: () => void }) {
  const t = useTranslations("videos");
  return (
    <div className="band-full">
      <div className="shell-wrap">
        <ErrorState title={t("loadFailed")} actionLabel={t("retry")} onRetry={reset} />
      </div>
    </div>
  );
}
