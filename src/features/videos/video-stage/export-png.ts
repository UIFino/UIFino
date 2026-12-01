import type { ThemeMode } from "@/core/tokens";
import { buildVideoCssVarsRecord, type ResolvedVideoSkin } from "@/core/video-delivery";
import { getVideoGeometry, type VideoAspectRatio } from "@/core/video-engine";

export interface ExportFramePngOptions {
  readonly element: HTMLElement | null;
  readonly aspect: VideoAspectRatio;
  readonly skin: ResolvedVideoSkin;
  readonly mode: ThemeMode;
  readonly filename: string;
  readonly fallbackTitle: string;
  readonly fallbackSubtitle: string;
}

function triggerDownload(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function drawFallbackPoster(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  skin: ResolvedVideoSkin,
  mode: ThemeMode,
  title: string,
  subtitle: string
) {
  const pal = mode === "light" ? skin.light : skin.dark;
  ctx.fillStyle = pal.canvas;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural frame
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 2;
  const pad = Math.round(Math.min(width, height) * 0.08);
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);

  ctx.fillStyle = pal.accent;
  ctx.fillRect(pad, pad, 160, 6);

  ctx.fillStyle = pal.ink;
  ctx.font = `700 ${Math.round(Math.min(width, height) * 0.065)}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(title, width / 2, height / 2 - 24, width - pad * 3);

  ctx.fillStyle = pal.muted;
  ctx.font = `500 ${Math.round(Math.min(width, height) * 0.028)}px monospace`;
  ctx.fillText(subtitle, width / 2, height / 2 + 44, width - pad * 3);
}

/**
 * Pure client-side PNG snapshot export of the currently displayed deterministic video frame.
 * Zero backend cost; falls back gracefully to a styled canvas snapshot if browser CORS taints SVG.
 */
export async function exportVideoFramePng({
  element,
  aspect,
  skin,
  mode,
  filename,
  fallbackTitle,
  fallbackSubtitle
}: ExportFramePngOptions): Promise<boolean> {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  const { width, height } = getVideoGeometry(aspect);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  const pal = mode === "light" ? skin.light : skin.dark;
  const cssVars = buildVideoCssVarsRecord(pal, mode, skin);
  const varDecls = Object.entries(cssVars)
    .map(([k, v]) => `${k}:${v}`)
    .join(";");

  if (element) {
    try {
      const clone = element.cloneNode(true) as HTMLElement;
      clone.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
      clone.style.cssText = `${clone.style.cssText};${varDecls};box-sizing:border-box;width:${width}px;height:${height}px;transform:none;margin:0;`;

      const serialized = new XMLSerializer().serializeToString(clone);
      const resetStyle = `<style xmlns="http://www.w3.org/1999/xhtml">*,*::before,*::after{box-sizing:border-box;}</style>`;
      const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><foreignObject width="100%" height="100%">${resetStyle}${serialized}</foreignObject></svg>`;
      const svgBlob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
      const blobUrl = URL.createObjectURL(svgBlob);

      try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const el = new Image();
          el.onload = () => resolve(el);
          el.onerror = (err) => reject(err);
          el.src = blobUrl;
        });
        ctx.fillStyle = pal.canvas;
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const pngUrl = canvas.toDataURL("image/png");
        triggerDownload(pngUrl, filename);
        return true;
      } finally {
        URL.revokeObjectURL(blobUrl);
      }
    } catch {
      // Fall through cleanly to native canvas fallback
    }
  }

  drawFallbackPoster(ctx, width, height, skin, mode, fallbackTitle, fallbackSubtitle);
  triggerDownload(canvas.toDataURL("image/png"), filename);
  return true;
}
