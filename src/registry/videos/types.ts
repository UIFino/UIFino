/**
 * Types of the video reference library. They mirror `content/videos/entry.schema.json`;
 * the data itself lives in `library.generated.ts` (written by `vindex.mjs`, never by hand).
 */

/** Layers that ship a rendered film and a project to copy. */
export type ReferenceLayer = "film" | "shot" | "motion";

/** Every layer on the channel; `breakdown` analyses someone else's film and only links to it. */
export type VideoLayer = ReferenceLayer | "breakdown";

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
  /** Absent on breakdown cards: we never host the analysed film or its frames. */
  readonly poster?: string;
  readonly video?: string;
  readonly breakdown?: BreakdownCardInfo;
}

export interface BreakdownCardInfo {
  readonly brand: string;
  readonly platform: BreakdownPlatform;
  readonly structure: BreakdownStructure;
  /** Beat spans for the mini timeline bar. */
  readonly beats: readonly { readonly start: number; readonly duration: number }[];
}

export interface VideoLibraryEntry {
  readonly id: string;
  readonly layer: ReferenceLayer;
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

export type BreakdownPlatform =
  | "youtube"
  | "bilibili"
  | "douyin"
  | "xiaohongshu"
  | "x"
  | "vimeo"
  | "website"
  | "other";

export type BreakdownStructure =
  | "interface"
  | "context-hook"
  | "result-first"
  | "montage"
  | "talking-head"
  | "tutorial"
  | "other";

export interface BreakdownSource {
  readonly brand: string;
  readonly title: string;
  readonly url: string;
  readonly platform: BreakdownPlatform;
  readonly published: string;
  /** Seconds. */
  readonly duration: number;
  readonly aspect: string;
  readonly views?: string;
}

export interface BreakdownBeat {
  readonly id: string;
  readonly start: number;
  readonly duration: number;
  readonly purpose: I18nText;
  readonly visual: I18nText;
  /** Free text, often "中文 / English" in one string. */
  readonly camera?: string;
  readonly transition?: string;
  readonly copy?: I18nText;
  readonly uses?: readonly string[];
}

export interface BreakdownTechnique {
  readonly name: I18nText;
  /** Seconds into the source film. */
  readonly at: number;
  /** Our entry that teaches this technique. */
  readonly uses?: string;
}

export interface BreakdownEntry {
  readonly id: string;
  readonly layer: "breakdown";
  readonly status: "published";
  readonly title: I18nText;
  readonly summary: I18nText;
  readonly source: BreakdownSource;
  readonly structure: BreakdownStructure;
  readonly purposes: readonly VideoPurpose[];
  readonly platforms: readonly VideoPlatform[];
  readonly beats: readonly BreakdownBeat[];
  readonly techniques: readonly BreakdownTechnique[];
  readonly rhythm?: {
    readonly bpm: number | null;
    readonly cutOnBeat: boolean | null;
    readonly music?: I18nText;
  } | null;
  readonly lessons: I18nList;
  readonly fit: I18nList;
  readonly notFit: I18nList;
  readonly tags: readonly string[];
  readonly accuracy: "frame-sampled" | "official-chapters" | "estimated";
  readonly license: "CC-BY-4.0";
  /** Raw text of BREAKDOWN.md. */
  readonly markdown: string;
}
