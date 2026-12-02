export interface ProductMediaPreset {
  readonly id: string;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly url: string;
}

export const REAL_PRODUCT_MEDIA_PRESETS: readonly ProductMediaPreset[] = [
  {
    id: "linear",
    labelZh: "Linear",
    labelEn: "Linear",
    url: "/catalog/linear/pages/home-desktop.jpg"
  },
  {
    id: "vercel",
    labelZh: "Vercel",
    labelEn: "Vercel",
    url: "/catalog/vercel/pages/home-desktop.jpg"
  },
  {
    id: "stripe",
    labelZh: "Stripe",
    labelEn: "Stripe",
    url: "/catalog/stripe/pages/home-desktop.jpg"
  },
  {
    id: "claude",
    labelZh: "Claude",
    labelEn: "Claude",
    url: "/catalog/claude/pages/home-desktop.jpg"
  },
  {
    id: "raycast",
    labelZh: "Raycast",
    labelEn: "Raycast",
    url: "/catalog/raycast/pages/home-desktop.jpg"
  }
];

export const DEFAULT_PRODUCT_MEDIA_URL = "/catalog/linear/pages/home-desktop.jpg";

/**
 * Resolves a user-provided image URL, data URI, object URL, or preset ID into a safe renderable image path.
 */
export function resolveProductMediaUrl(
  userMediaUrl?: string,
  fallbackUrl: string = DEFAULT_PRODUCT_MEDIA_URL
): string {
  const raw = userMediaUrl?.trim();
  if (!raw) return fallbackUrl;
  const preset = REAL_PRODUCT_MEDIA_PRESETS.find((p) => p.id === raw.toLowerCase());
  if (preset) return preset.url;
  if (
    raw.startsWith("data:image/") ||
    raw.startsWith("blob:") ||
    raw.startsWith("/") ||
    raw.startsWith("https://") ||
    raw.startsWith("http://")
  ) {
    return raw;
  }
  return fallbackUrl;
}
