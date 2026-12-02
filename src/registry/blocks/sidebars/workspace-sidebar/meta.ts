import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "workspace-sidebar",
  category: "sidebars",
  title: { en: "Workspace sidebar", zh: "工作区侧边栏" },
  description: {
    en: "Document-first app sidebar for a notes workspace: workspace switcher, search, favorites, a collapsible page tree and a user menu, with an icon-rail mode and a document header.",
    zh: "文档型应用的侧边栏：工作区切换、搜索、收藏、可展开收起的页面树和用户菜单，支持收成图标栏，主区带面包屑文档头。"
  },
  tags: ["sidebar", "navigation", "wiki", "notes", "workspace", "collapsible"],
  reference: {
    url: "https://www.notion.com",
    note: "Borrowed the sidebar sections (workspace, search, favorites, page tree, user) and the indentation rhythm of the nested page tree. The document pane, copy and icons are original."
  },
  defaultSkin: "notion",
  defaultMode: "light"
};
