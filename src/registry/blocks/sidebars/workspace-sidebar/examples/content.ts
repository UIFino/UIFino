import type { DocumentBody, PageNode, Workspace, WorkspaceSidebarLabels, WorkspaceUser } from "../types";

interface Copy {
  readonly workspaces: readonly Workspace[];
  readonly pages: readonly PageNode[];
  readonly favoriteIds: readonly string[];
  readonly user: WorkspaceUser;
  readonly document: DocumentBody;
  readonly labels: WorkspaceSidebarLabels;
  readonly activeId: string;
}

export const content: Record<"en" | "zh", Copy> = {
  en: {
    activeId: "logo-rounds",
    favoriteIds: ["harbor-coffee", "weekly-sync", "voice-tone"],
    workspaces: [
      { id: "lantern", name: "Lantern Studio", plan: "Design team" },
      { id: "freelance", name: "Freelance notes", plan: "Personal" }
    ],
    user: { name: "Mina Okafor", email: "mina@lantern.studio", initials: "MO" },
    pages: [
      { id: "home", title: "Studio home", icon: "home" },
      {
        id: "projects",
        title: "Client projects",
        icon: "projects",
        children: [
          {
            id: "harbor-coffee",
            title: "Harbor Coffee rebrand",
            children: [
              { id: "harbor-brief", title: "Brief and scope" },
              { id: "logo-rounds", title: "Logo rounds" },
              { id: "harbor-packaging", title: "Packaging dielines" }
            ]
          },
          { id: "alder-finch", title: "Alder & Finch packaging" },
          { id: "linden-dental", title: "Linden Dental website" }
        ]
      },
      {
        id: "brand",
        title: "Brand guidelines",
        icon: "brand",
        children: [
          { id: "colour-type", title: "Colour and type" },
          { id: "voice-tone", title: "Voice and tone" },
          { id: "logo-usage", title: "Logo usage" }
        ]
      },
      {
        id: "meetings",
        title: "Meeting notes",
        icon: "notes",
        children: [
          { id: "weekly-sync", title: "Weekly studio sync" },
          { id: "harbor-kickoff", title: "Harbor kickoff, 12 Nov" },
          { id: "retro-q3", title: "Q3 retrospective" }
        ]
      },
      {
        id: "hiring",
        title: "Hiring",
        icon: "hiring",
        children: [
          { id: "senior-designer", title: "Senior designer role" },
          { id: "scorecard", title: "Interview scorecard" }
        ]
      },
      { id: "handbook", title: "Studio handbook", icon: "handbook" }
    ],
    document: {
      edited: "Edited by Mina Okafor, 2 hours ago",
      intro:
        "Round two narrowed the wordmark to three directions. The rounded serif keeps the warmth of the original sign, and the stacked version works better on cup sleeves. Feedback from Daniel at Harbor is due Thursday.",
      checklistTitle: "Before the next review",
      checklist: [
        { id: "c1", text: "Export all three directions as one-colour SVG", done: true },
        { id: "c2", text: "Test the stacked mark on the 8 oz sleeve mockup", done: true },
        { id: "c3", text: "Write two sentences on why each direction exists", done: false },
        { id: "c4", text: "Book 30 minutes with Daniel for Thursday", done: false }
      ],
      closing: "Older rounds are kept in the Brief and scope page so the client can see how far the mark has moved."
    },
    labels: {
      search: "Search",
      newPage: "New page",
      pages: "Pages",
      favorites: "Favorites",
      workspaces: "Workspaces",
      addWorkspace: "Add workspace",
      profile: "Profile",
      settings: "Settings",
      signOut: "Sign out",
      untitled: "Untitled",
      noResults: "No pages found"
    }
  },
  zh: {
    activeId: "logo-rounds",
    favoriteIds: ["harbor-coffee", "weekly-sync", "voice-tone"],
    workspaces: [
      { id: "lantern", name: "灯笼设计室", plan: "设计团队" },
      { id: "freelance", name: "个人笔记", plan: "个人" }
    ],
    user: { name: "林敏", email: "min@lantern.studio", initials: "林" },
    pages: [
      { id: "home", title: "工作室首页", icon: "home" },
      {
        id: "projects",
        title: "客户项目",
        icon: "projects",
        children: [
          {
            id: "harbor-coffee",
            title: "海港咖啡品牌重塑",
            children: [
              { id: "harbor-brief", title: "需求与范围" },
              { id: "logo-rounds", title: "标志方案轮次" },
              { id: "harbor-packaging", title: "包装刀版图" }
            ]
          },
          { id: "alder-finch", title: "柏木与雀 包装设计" },
          { id: "linden-dental", title: "椴树牙科官网" }
        ]
      },
      {
        id: "brand",
        title: "品牌规范",
        icon: "brand",
        children: [
          { id: "colour-type", title: "色彩与字体" },
          { id: "voice-tone", title: "语气与口吻" },
          { id: "logo-usage", title: "标志使用" }
        ]
      },
      {
        id: "meetings",
        title: "会议记录",
        icon: "notes",
        children: [
          { id: "weekly-sync", title: "每周例会" },
          { id: "harbor-kickoff", title: "海港项目启动会 11 月 12 日" },
          { id: "retro-q3", title: "第三季度复盘" }
        ]
      },
      {
        id: "hiring",
        title: "招聘",
        icon: "hiring",
        children: [
          { id: "senior-designer", title: "资深设计师岗位" },
          { id: "scorecard", title: "面试评分表" }
        ]
      },
      { id: "handbook", title: "工作室手册", icon: "handbook" }
    ],
    document: {
      edited: "林敏 2 小时前编辑",
      intro:
        "第二轮把字标收窄到三个方向。圆润的衬线体保留了老招牌的温度，竖排版本放在杯套上效果更好。海港那边的反馈周四前到。",
      checklistTitle: "下次评审前",
      checklist: [
        { id: "c1", text: "三个方向各导出一份单色 SVG", done: true },
        { id: "c2", text: "在 8 盎司杯套样机上试竖排标志", done: true },
        { id: "c3", text: "每个方向写两句话说明为什么这样设计", done: false },
        { id: "c4", text: "约周四和陈经理 30 分钟", done: false }
      ],
      closing: "更早的几轮保留在「需求与范围」页里，客户可以看到标志是怎么一步步变过来的。"
    },
    labels: {
      search: "搜索",
      newPage: "新建页面",
      pages: "页面",
      favorites: "收藏",
      workspaces: "工作区",
      addWorkspace: "添加工作区",
      profile: "个人资料",
      settings: "设置",
      signOut: "退出登录",
      untitled: "无标题",
      noResults: "没有找到页面"
    }
  }
};
