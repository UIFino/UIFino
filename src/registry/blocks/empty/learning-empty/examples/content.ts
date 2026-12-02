import type { LearningEmptyItem, LearningEmptyLabels } from "../learning-empty";

interface VariantContent {
  readonly labels: LearningEmptyLabels;
  readonly items: readonly LearningEmptyItem[];
  readonly query?: string;
}

interface LangContent {
  readonly "first-run": VariantContent;
  readonly "no-results": VariantContent;
  readonly offline: VariantContent;
}

export const content: { readonly en: LangContent; readonly zh: LangContent } = {
  en: {
    "first-run": {
      labels: {
        title: "Your shelf is empty, for now",
        description:
          "Pick a course and it lands here, with your place saved. Not sure where to begin? These three are gentle on first-timers.",
        primaryAction: "Browse all courses",
        listTitle: "Good places to start"
      },
      items: [
        { title: "Watercolor: Your First Wash", meta: ["3 h 20 min", "Beginner"], href: "#" },
        { title: "Hand-Cut Dovetails", meta: ["5 h 45 min", "Beginner"], href: "#" },
        { title: "Sourdough from Scratch", meta: ["4 h 10 min", "Beginner"], href: "#" }
      ]
    },
    "no-results": {
      query: "wet-on-wet clouds",
      labels: {
        title: "Nothing matches that search",
        description:
          "You also have the Beginner and Under 2 hours filters on. Clear them and we will look again, or try these courses that sit just outside them.",
        primaryAction: "Clear filters",
        secondaryAction: "Browse all courses",
        listTitle: "Close matches without the filters"
      },
      items: [
        { title: "Skies and Soft Edges in Watercolor", meta: ["2 h 05 min", "Intermediate"], href: "#" },
        { title: "Watercolor: Your First Wash", meta: ["3 h 20 min", "Beginner"], href: "#" },
        { title: "Loose Landscapes with Three Colors", meta: ["4 h 30 min", "Intermediate"], href: "#" }
      ]
    },
    offline: {
      labels: {
        title: "We could not sync your library",
        description:
          "Your connection dropped, so new courses and progress are on hold. Downloaded lessons still play, and your progress will catch up once you are back online.",
        primaryAction: "Try again",
        secondaryAction: "Go to downloads",
        listTitle: "Ready to play offline"
      },
      items: [
        { title: "Sourdough from Scratch: Shaping", meta: ["Lesson 4", "38 min"], href: "#" },
        { title: "Hand-Cut Dovetails: Marking Out", meta: ["Lesson 2", "26 min"], href: "#" }
      ]
    }
  },
  zh: {
    "first-run": {
      labels: {
        title: "书架还空着，不急",
        description: "选一门课，它就会出现在这里，学到哪儿也会替你记着。不知从哪门开始？这三门对新手最友好。",
        primaryAction: "看看全部课程",
        listTitle: "可以从这几门开始"
      },
      items: [
        { title: "水彩入门：第一遍铺色", meta: ["3 小时 20 分", "入门"], href: "#" },
        { title: "手工燕尾榫", meta: ["5 小时 45 分", "入门"], href: "#" },
        { title: "从零开始做酸面包", meta: ["4 小时 10 分", "入门"], href: "#" }
      ]
    },
    "no-results": {
      query: "湿画法云彩",
      labels: {
        title: "没有找到相关课程",
        description: "你还开着「入门」和「2 小时以内」两个筛选。清掉筛选再找一遍，或者看看刚好在筛选之外的这几门。",
        primaryAction: "清除筛选",
        secondaryAction: "看看全部课程",
        listTitle: "去掉筛选后的相近课程"
      },
      items: [
        { title: "水彩的天空与柔和边缘", meta: ["2 小时 05 分", "进阶"], href: "#" },
        { title: "水彩入门：第一遍铺色", meta: ["3 小时 20 分", "入门"], href: "#" },
        { title: "三种颜色画松弛的风景", meta: ["4 小时 30 分", "进阶"], href: "#" }
      ]
    },
    offline: {
      labels: {
        title: "课程库没能同步",
        description: "网络断了，新课程和学习进度先停在这儿。已下载的课照常能看，联网后进度会自动补上。",
        primaryAction: "重试",
        secondaryAction: "去看已下载的课",
        listTitle: "离线也能看"
      },
      items: [
        { title: "酸面包：整形", meta: ["第 4 课", "38 分钟"], href: "#" },
        { title: "手工燕尾榫：划线", meta: ["第 2 课", "26 分钟"], href: "#" }
      ]
    }
  }
};
