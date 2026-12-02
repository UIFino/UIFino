import { VIDEO_CARDS } from "./cards.generated";
import type { VideoCardData } from "./types";

/** Slim, client-safe projection of the library (no SPEC / PROMPT text), same order as the library. */
export const VIDEO_CARD_ITEMS: readonly VideoCardData[] = VIDEO_CARDS;
