import type { ThemeMode } from "@/core/tokens";
import type { StarterTemplateSpec } from "./_taxonomy";

export interface TemplatePreviewFrameProps {
  readonly template: StarterTemplateSpec;
  readonly mode?: ThemeMode;
  readonly isZh?: boolean;
}

export function TemplatePreviewFrame({
  template,
  mode = "dark",
  isZh = true
}: TemplatePreviewFrameProps) {
  const coverSrc = template.covers
    ? isZh
      ? mode === "dark"
        ? template.covers.dark
        : template.covers.light
      : mode === "dark"
        ? (template.covers.enDark ?? template.covers.dark)
        : (template.covers.enLight ?? template.covers.light)
    : undefined;

  const ribbon =
    mode === "light"
      ? ["#FAF9F6", "#FFFFFF", "#F2EFE9", "#E2DFD7", template.accent]
      : [template.canvas, template.surface, "#1A1B20", template.border, template.accent];

  if (coverSrc) {
    return (
      <div
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden select-none"
        style={{ backgroundColor: mode === "light" ? "#FAF9F6" : template.canvas }}
      >
        <div className="relative flex-1 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverSrc}
            alt={isZh ? `${template.nameZh}实拍预览` : `${template.name} live preview`}
            className="block h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.018]"
          />
        </div>
        <div
          aria-hidden="true"
          className="relative z-10 grid h-1.5 w-full shrink-0 grid-cols-5 border-t"
          style={{ borderColor: mode === "light" ? "#E2DFD7" : template.border }}
        >
          {ribbon.map((hex, i) => (
            <span key={`${hex}-${i}`} style={{ backgroundColor: hex }} />
          ))}
        </div>
      </div>
    );
  }

  const CustomThumbnail = template.ThumbnailComponent;
  if (CustomThumbnail) {
    return (
      <div
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden select-none"
        style={{ backgroundColor: mode === "light" ? "#FAF9F6" : template.canvas }}
      >
        <div className="relative flex-1 overflow-hidden">
          <CustomThumbnail mode={mode} />
        </div>
        <div
          aria-hidden="true"
          className="relative z-10 grid h-1.5 w-full shrink-0 grid-cols-5 border-t"
          style={{ borderColor: mode === "light" ? "#E2DFD7" : template.border }}
        >
          {ribbon.map((hex, i) => (
            <span key={`${hex}-${i}`} style={{ backgroundColor: hex }} />
          ))}
        </div>
      </div>
    );
  }

  const secondaryRoute = (template.routes[1] ?? "pricing").toLowerCase().replace(/\s+/g, "-");

  return (
    <div
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden select-none"
      style={{ backgroundColor: template.canvas }}
    >
      <div className="relative flex-1 overflow-hidden px-4 pt-3.5">
        <div
          className="absolute top-4 right-4 bottom-0 w-[54%] border border-b-0 px-[11px] py-[9px] opacity-75"
          style={{ backgroundColor: template.surface, borderColor: template.border }}
        >
          <div className="flex justify-between font-mono text-[9px] text-[#8a8f98]">
            <span>/{secondaryRoute}</span>
            <span style={{ color: template.accent }}>{template.routes.length}P</span>
          </div>
        </div>
        <div
          className="relative z-[2] flex h-full w-[68%] flex-col justify-between border border-b-0 px-[13px] py-[11px]"
          style={{ backgroundColor: template.surface, borderColor: template.border }}
        >
          <div className="text-[12.5px] leading-[1.25] font-semibold text-[#f4f4f6]">
            {isZh ? template.nameZh : template.name}
          </div>
          <div className="grid grid-cols-3 gap-[5px] pb-2.5">
            {template.routes.slice(0, 3).map((route) => (
              <div
                key={route}
                className="truncate border px-[5px] py-1 font-mono text-[8.5px] text-[#a0a0a8]"
                style={{ borderColor: template.border, backgroundColor: template.canvas }}
              >
                {route}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="relative z-10 grid h-1.5 w-full shrink-0 grid-cols-5 border-t"
        style={{ borderColor: template.border }}
      >
        {ribbon.map((hex, i) => (
          <span key={`${hex}-${i}`} style={{ backgroundColor: hex }} />
        ))}
      </div>
    </div>
  );
}

export { TemplatePreviewFrame as TemplateSpecimen };
