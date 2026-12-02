import type { AssetType, ComponentAssetMeta } from "@/core/codegen";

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
  readonly name: string;
  readonly nameZh: string;
  readonly category: string;
  readonly fps: number;
  readonly totalFrames: number;
}

export interface FlattenedComponentEntry extends ComponentAssetMeta {
  readonly categoryId: string;
  readonly categoryName: string;
  readonly categoryNameZh: string;
  readonly assetType: AssetType;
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
