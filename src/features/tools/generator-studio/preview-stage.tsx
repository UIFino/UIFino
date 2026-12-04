import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { SegmentedControl } from "@/components/primitives/segmented";
import { declarationsToStyle } from "@/core/tools/exports";
import type { ToolRender } from "@/core/tools/types";
import { cn } from "@/lib/cn";

const SAMPLE_INK = { light: "#1b1a17", dark: "#ececee" } as const;

interface RenderSurfaceProps {
  readonly render: ToolRender;
  readonly decorative?: boolean;
  readonly className?: string;
  readonly children?: ReactNode;
}

export function RenderSurface({ render, decorative, className, children }: RenderSurfaceProps) {
  return (
    <div
      aria-hidden={decorative}
      className={cn("relative isolate overflow-hidden", className)}
      style={{ backgroundColor: render.backdrop }}
    >
      <div className="absolute inset-0" style={declarationsToStyle(render.stage)} />
      {render.subject && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="max-w-full wrap-anywhere" style={declarationsToStyle(render.subject.declarations)}>
            {render.subject.text}
          </div>
        </div>
      )}
      {children}
    </div>
  );
}

function SampleContent({ tone }: { readonly tone: ToolRender["tone"] }) {
  const t = useTranslations("tools");
  const ink = SAMPLE_INK[tone];
  const inverse = SAMPLE_INK[tone === "light" ? "dark" : "light"];

  return (
    <div className="relative z-10 grid h-full place-items-center overflow-y-auto px-4 py-5">
      <div className="grid w-full max-w-[520px] gap-3 text-center wrap-anywhere" style={{ color: ink }}>
        <h2 className="text-[32px] leading-tight font-semibold">{t("generator.sampleTitle")}</h2>
        <p className="text-[15px]">{t("generator.sampleBody")}</p>
        <div className="flex flex-wrap justify-center gap-2" aria-hidden="true">
          <span className="border px-3 py-2 text-xs font-semibold" style={{ backgroundColor: ink, color: inverse, borderColor: ink }}>
            {t("generator.samplePrimary")}
          </span>
          <span className="border border-current px-3 py-2 text-xs font-semibold">
            {t("generator.sampleSecondary")}
          </span>
        </div>
      </div>
    </div>
  );
}

interface PreviewStageProps {
  readonly render: ToolRender;
  readonly split: boolean;
}

export function PreviewStage({ render, split }: PreviewStageProps) {
  const t = useTranslations("tools");
  const [mode, setMode] = useState<"fill" | "content">("fill");
  const fillLabel = t("generator.stageFill");
  const contentLabel = t("generator.stageContent");

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-surface px-4 py-2 sm:px-6">
        <SegmentedControl<"fill" | "content">
          ariaLabel={`${fillLabel} / ${contentLabel}`}
          options={[{ value: "fill", label: fillLabel }, { value: "content", label: contentLabel }]}
          value={mode}
          onChange={setMode}
        />
      </div>
      <RenderSurface
        render={render}
        className={cn(
          "h-[260px]",
          split
            ? "sm:max-[1240px]:h-[clamp(320px,56vh,620px)] min-[1240px]:h-[clamp(360px,62vh,680px)]"
            : "sm:h-[clamp(320px,56vh,620px)]"
        )}
      >
        {mode === "content" && <SampleContent tone={render.tone} />}
      </RenderSurface>
    </div>
  );
}
