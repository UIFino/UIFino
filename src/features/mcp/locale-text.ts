export interface LocalizedValue<T> {
  readonly zh: T;
  readonly en: T;
}

export function pickLocalized<T>(value: LocalizedValue<T>, locale: string): T {
  return locale === "zh" ? value.zh : value.en;
}
