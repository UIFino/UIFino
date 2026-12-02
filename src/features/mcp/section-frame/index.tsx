import type { ReactNode } from "react";

export const GRID_CLASS = "grid gap-px border-t border-hairline bg-hairline";
export const CELL_CLASS = "min-w-0 bg-canvas px-5 py-5 sm:px-9 sm:py-6";
export const ROW_GRID_CLASS = `${GRID_CLASS} lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]`;
export const ROW_CLASS = "grid min-w-0 gap-2 bg-canvas px-5 py-5 sm:px-9 lg:contents";
export const ROW_CELL_CLASS = "min-w-0 lg:bg-canvas lg:px-9 lg:py-5";

interface SectionFrameProps {
  readonly title: string;
  readonly children: ReactNode;
}

export function SectionFrame({ title, children }: SectionFrameProps) {
  return (
    <div className="band-full">
      <section className="shell-wrap">
        <h2 className="heading-section px-5 py-6 sm:px-9">{title}</h2>
        {children}
      </section>
    </div>
  );
}

export function SectionSpacer() {
  return (
    <div className="wireframe-spacer">
      <div className="wireframe-spacer-inner" />
    </div>
  );
}
