export const content = {
  en: {
    title: "Make the next deck the one people forward",
    description: "Start from a blank slide or a team template. Share one link, and everyone sees the same latest version.",
    actions: { primary: "Start a deck", secondary: "Watch a 2-min tour" },
    share: {
      deckTitle: "Spring launch, v3",
      deckMeta: "12 slides",
      slides: ["Why now", "The shift", "Roadmap", "Pricing"],
      link: "paperplane.app/s/spring",
      copy: "Copy link",
      copied: "Copied",
      failed: "Copy failed",
      access: "Anyone with the link can view",
      viewers: [
        { name: "Maya Okafor", initials: "MO" },
        { name: "Leo Brandt", initials: "LB" },
        { name: "Sana Iqbal", initials: "SI" },
        { name: "Tom Reyes", initials: "TR" }
      ],
      viewing: "4 watching now"
    }
  },
  zh: {
    title: "让下一份演示成为大家转发的那份",
    description: "从空白页或模板开始，链接永远指向最新版。",
    actions: { primary: "开始做演示", secondary: "看 2 分钟导览" },
    share: {
      deckTitle: "春季发布会 v3",
      deckMeta: "共 12 页",
      slides: ["为什么是现在", "趋势转向", "路线图", "定价"],
      link: "paperplane.app/s/spring",
      copy: "复制链接",
      copied: "已复制",
      failed: "复制失败",
      access: "获得链接的人可查看",
      viewers: [
        { name: "林溪", initials: "溪" },
        { name: "周屿", initials: "屿" },
        { name: "陈安", initials: "安" },
        { name: "吴桐", initials: "桐" }
      ],
      viewing: "4 人正在查看"
    }
  }
} as const;

export const compactContent = {
  en: {
    title: "Send this post to your team",
    description: "Copy the link and drop it in your channel. Everyone lands on the same page.",
    actions: { primary: "Start a deck", secondary: "Subscribe" },
    share: {
      ...content.en.share,
      link: "paperplane.app/blog/spring",
      viewers: [],
      viewing: ""
    }
  },
  zh: {
    title: "把这篇文章发给团队",
    description: "复制链接，贴进你们的群里，大家看到的是同一篇。",
    actions: { primary: "开始做演示", secondary: "订阅更新" },
    share: {
      ...content.zh.share,
      link: "paperplane.app/blog/spring",
      viewers: [],
      viewing: ""
    }
  }
} as const;
