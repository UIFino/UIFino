"use client";

import { useEffect } from "react";

export const VIEW_THEME_STYLE_ID = "uifino-view-theme";

export type ViewBridgeMessage =
  | { readonly type: "uifino:theme"; readonly css?: string; readonly mode?: "light" | "dark" }
  | { readonly type: "uifino:ping" }
  | { readonly type: "uifino:ready" }
  | { readonly type: "uifino:height"; readonly height: number };

/**
 * Lets the workbench restyle an already loaded preview without reloading the iframe,
 * and reports the document height so the host can size the frame. The frame is in the host's
 * server HTML and usually hydrates first, so the host pings once it listens and we answer again.
 */
export function ThemeBridge() {
  useEffect(() => {
    const origin = window.location.origin;
    const post = (message: ViewBridgeMessage) => {
      if (window.parent !== window) window.parent.postMessage(message, origin);
    };

    const reportHeight = () => post({ type: "uifino:height", height: document.documentElement.scrollHeight });

    function onMessage(event: MessageEvent<ViewBridgeMessage>) {
      if (event.origin !== origin) return;
      if (event.data?.type === "uifino:ping") {
        post({ type: "uifino:ready" });
        reportHeight();
        return;
      }
      if (event.data?.type !== "uifino:theme") return;
      const { css, mode } = event.data;
      const style = document.getElementById(VIEW_THEME_STYLE_ID);
      if (style && typeof css === "string") style.textContent = css;
      if (mode) document.documentElement.classList.toggle("dark", mode === "dark");
    }

    window.addEventListener("message", onMessage);
    const observer = new ResizeObserver(reportHeight);
    observer.observe(document.body);
    post({ type: "uifino:ready" });
    return () => {
      window.removeEventListener("message", onMessage);
      observer.disconnect();
    };
  }, []);

  return null;
}
