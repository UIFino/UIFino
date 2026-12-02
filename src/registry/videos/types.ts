/**
 * Types of the video reference library. They mirror `content/videos/entry.schema.json`;
 * the data itself lives in `library.generated.ts` (written by `vindex.mjs`, never by hand).
 */

export type VideoLayer = "film" | "shot" | "motion";

export type VideoPurpose =
  | "launch"
  | "feature"
  | "changelog"
  | "tutorial"
  | "brand"
  | "social-ad"
  | "any";

export type VideoPlatform =
  | "bilibili"
  | "douyin"
  | "xiaohongshu"
  | "wechat-channels"
  | "youtube"
  | "x"
  | "linkedin"
  | "producthunt"
  | "website"
  | "any";

export interface I18nText {
  readonly zh: string;
  readonly en: string;
}

export interface I18nList {
  readonly zh: readonly string[];
  readonly en: readonly string[];
}

export interface VideoBeat {
  readonly id: string;
  /** Seconds from the start of the film. */
  readonly start: number;
  readonly duration: number;
  readonly purpose: I18nText;
  readonly visual: I18nText;
  readonly camera?: string;
  readonly transition?: string;
  readonly copy?: I18nText;
  readonly uses?: readonly string[];
  /** Public path of the key frame JPG of this beat. */
  readonly frame: string;
}

export interface VideoParam {
  readonly id: string;
  readonly label: I18nText;
  readonly default: number | string | boolean;
  readonly min?: number;
  readonly max?: number;
  readonly unit?: string;
  readonly role?: "motion" | "timing" | "look" | "content";
}

export interface VideoSource {
  readonly kind: "hyperframes-catalog" | "inspiration" | "asset" | "font";
  readonly name?: string;
  readonly title?: string;
  readonly url?: string;
  readonly license?: string;
  readonly modified?: boolean;
}

export interface VideoCanvas {
  readonly width: number;
  readonly height: number;
  readonly fps: number;
  /** Seconds. */
  readonly duration: number;
}

export interface VideoRhythm {
  readonly bpm: number;
  readonly cutOnBeat: boolean;
  readonly music?: I18nText;
}

export interface VideoMedia {
  /** Web preview MP4 (H.264, faststart). */
  readonly video: string;
  readonly poster: string;
  /** Whole project as a zip, Apache-2.0 LICENSE inside. */
  readonly zip: string;
  /** Folder holding the text source files, each at `<source>/<path>`. */
  readonly source: string;
}

export interface VideoSourceFile {
  /** Relative to the entry folder, e.g. `project/index.html` or `SPEC.md`. */
  readonly path: string;
  readonly size: number;
}

/** What a card, the search palette and menus need from an entry. */
export interface VideoCardData {
  readonly id: string;
  readonly layer: VideoLayer;
  readonly title: I18nText;
  readonly summary: I18nText;
  readonly purposes: readonly VideoPurpose[];
  readonly platforms: readonly VideoPlatform[];
  readonly tags: readonly string[];
  /** Seconds. */
  readonly duration: number;
  readonly width: number;
  readonly height: number;
  readonly poster: string;
  readonly video: string;
}

export interface VideoLibraryEntry {
  readonly id: string;
  readonly layer: VideoLayer;
  readonly status: "published";
  readonly title: I18nText;
  readonly summary: I18nText;
  readonly purposes: readonly VideoPurpose[];
  readonly platforms: readonly VideoPlatform[];
  readonly fit: I18nList;
  readonly notFit: I18nList;
  readonly tags: readonly string[];
  readonly canvas: VideoCanvas;
  readonly rhythm?: VideoRhythm | null;
  readonly beats: readonly VideoBeat[];
  readonly params: readonly VideoParam[];
  readonly uses: readonly string[];
  readonly variables: readonly string[];
  readonly sources: readonly VideoSource[];
  /** Seconds into the film used for the cover frame. */
  readonly poster: number;
  readonly license: "Apache-2.0";
  /** Raw text of SPEC.md and PROMPT.md. */
  readonly spec: string;
  readonly prompt: string;
  readonly media: VideoMedia;
  readonly files: readonly VideoSourceFile[];
  readonly publishedAt: string;
}
