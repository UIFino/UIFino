export const DEFAULT_ORIGIN = "https://uifino.com";

export function resolveOrigin(flags, env = process.env) {
  const raw = flags.url ?? env.UIFINO_URL ?? DEFAULT_ORIGIN;
  return raw.replace(/\/+$/, "");
}
