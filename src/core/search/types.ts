export type CmdkFilterGroup =
  | "all"
  | "catalog"
  | "styles"
  | "section"
  | "block"
  | "motion"
  | "templates"
  | "videos"
  | "tools";

export interface VideoSummaryEntry {
  readonly id: string;
  readonly layer: string;
  readonly title: { readonly zh: string; readonly en: string };
  readonly tags: readonly string[];
  readonly duration: number;
}

/** What site search needs to know about a component block. */
export interface FlattenedComponentEntry {
  readonly id: string;
  readonly name: string;
  readonly nameZh?: string;
  readonly tags: readonly string[];
  readonly categoryId: string;
  readonly categoryName: string;
  readonly categoryNameZh: string;
  readonly assetType: "section" | "block" | "motion";
}

export interface StyleSummaryEntry {
  readonly slug: string;
  readonly name: string;
  readonly nameZh: string;
  readonly defaultRadius: number;
}

export interface TemplateSummaryEntry {
  readonly id: string;
  readonly name: string;
  readonly nameZh: string;
  readonly stack: string;
}

export interface SearchableItem {
  readonly id: string;
  readonly group: Exclude<CmdkFilterGroup, "all">;
  readonly badge: string;
  readonly label: string;
  readonly keywords?: string;
  readonly meta: string;
  readonly href: string;
}
