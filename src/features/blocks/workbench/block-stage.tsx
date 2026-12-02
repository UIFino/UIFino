"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ViewportSize } from "@/components/patterns/viewport-frame";
import {
  buildShadcnTheme,
  type DensityMode,
  type RadiusStop,
  serializeShadcnThemeCss,
  type ThemeMode
} from "@/core/tokens";
import { cn } from "@/lib/cn";
import type { BlockLang } from "@/registry/blocks";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";
import { blockViewUrl } from "../view-url";

export interface BlockStageProps {
  readonly name: string;
  readonly example: string;
  readonly lang: BlockLang;
  readonly skin: string;
  readonly mode: ThemeMode;
  readonly radius: RadiusStop;
  readonly density: DensityMode;
  readonly viewport: ViewportSize;
}

const VIEWPORT_WIDTH: Record<ViewportSize, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px"
};

const MIN_HEIGHT = 560;

/**
 * The block runs in its own document, so its viewport is the iframe width and its CSS can't
 * leak into the site. Theme changes are pushed in by postMessage; only example or language
 * changes reload the frame.
 */
export function BlockStage({ name, example, lang, skin, mode, radius, density, viewport }: BlockStageProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(MIN_HEIGHT);
  const themeRef = useRef({ skin, mode, radius, density });
  themeRef.current = { skin, mode, radius, density };

  const src = useMemo(
    () => blockViewUrl(name, { example, lang, ...themeRef.current }),
    [name, example, lang]
  );

  const css = useMemo(
    () =>
      serializeShadcnThemeCss(
        buildShadcnTheme({ skin: ALL_WORKBENCH_SKINS.find((s) => s.id === skin), radius, density })
      ),
    [skin, radius, density]
  );

  useEffect(() => {
    frameRef.current?.contentWindow?.postMessage({ type: "uifino:theme", css, mode }, window.location.origin);
  }, [css, mode]);

  useEffect(() => {
    setHeight(MIN_HEIGHT);
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== frameRef.current?.contentWindow) return;
      if (event.data?.type === "uifino:height" && typeof event.data.height === "number") {
        setHeight(Math.max(MIN_HEIGHT, Math.ceil(event.data.height)));
      }
      if (event.data?.type === "uifino:ready") {
        frameRef.current?.contentWindow?.postMessage(
          { type: "uifino:theme", css, mode },
          window.location.origin
        );
      }
    }
    window.addEventListener("message", onMessage);
    frameRef.current?.contentWindow?.postMessage({ type: "uifino:ping" }, window.location.origin);
    return () => window.removeEventListener("message", onMessage);
    // css and mode are re-sent by the effect above; listening must not restart on every change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  return (
    <div className={cn("border-hairline bg-surface overflow-hidden border", viewport !== "desktop" && "py-6")}>
      <iframe
        ref={frameRef}
        key={src}
        src={src}
        title={name}
        className="mx-auto block max-w-full border-0 bg-transparent transition-[width] duration-200"
        style={{ width: VIEWPORT_WIDTH[viewport], height }}
      />
    </div>
  );
}
