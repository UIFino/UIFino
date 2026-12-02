export type PageIcon = "home" | "projects" | "brand" | "notes" | "hiring" | "handbook" | "page";

export interface PageNode {
  readonly id: string;
  readonly title: string;
  readonly icon?: PageIcon;
  readonly children?: readonly PageNode[];
}

export interface Workspace {
  readonly id: string;
  readonly name: string;
  readonly plan: string;
}

export interface WorkspaceUser {
  readonly name: string;
  readonly email: string;
  readonly initials: string;
}

export interface WorkspaceSidebarLabels {
  readonly search: string;
  readonly newPage: string;
  readonly pages: string;
  readonly favorites: string;
  readonly workspaces: string;
  readonly addWorkspace: string;
  readonly profile: string;
  readonly settings: string;
  readonly signOut: string;
  readonly untitled: string;
  readonly noResults: string;
}

export interface DocumentBody {
  readonly edited: string;
  readonly intro: string;
  readonly checklistTitle: string;
  readonly checklist: readonly { readonly id: string; readonly text: string; readonly done: boolean }[];
  readonly closing: string;
}
