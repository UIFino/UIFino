import type { CSSProperties, ReactNode } from "react";

export interface MotionBlurFilterProps {
  readonly id: string;
  readonly blurX: number;
  readonly blurY: number;
  readonly radialBlur?: number;
  readonly children: ReactNode;
  readonly style?: CSSProperties;
  readonly className?: string;
}

/**
 * Deterministic SVG directional motion-blur wrapper.
 * Automatically disables filter (`none`) below 0.15px so static or landed typography
 * stays 100% razor sharp, while high-velocity pans render authentic directional streaking.
 */
export function MotionBlurFilter({
  id,
  blurX,
  blurY,
  radialBlur = 0,
  children,
  style,
  className
}: MotionBlurFilterProps) {
  const safeId = `uifino-mblur-${id.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const sx = Math.max(0, blurX + radialBlur * 0.65);
  const sy = Math.max(0, blurY + radialBlur * 0.65);
  const isActive = sx >= 0.15 || sy >= 0.15;

  return (
    <div
      className={className}
      style={{
        position: "relative",
        ...style,
        filter: isActive ? `url(#${safeId})` : "none"
      }}
    >
      {isActive ? (
        <svg
          aria-hidden="true"
          width="0"
          height="0"
          style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
        >
          <defs>
            <filter id={safeId} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation={`${sx.toFixed(2)} ${sy.toFixed(2)}`}
              />
            </filter>
          </defs>
        </svg>
      ) : null}
      {children}
    </div>
  );
}
