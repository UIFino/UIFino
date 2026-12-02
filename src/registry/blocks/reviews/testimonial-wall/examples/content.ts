export const content = {
  en: {
    title: "Small changes, real mornings",
    description: "What people told us after a few weeks with Dozewell.",
    labels: { showMore: "Show more stories", showLess: "Show fewer" },
    featured: {
      highlight: { value: "3 weeks", label: "without the 3pm coffee" },
      quote:
        "I used to lie there doing sums about how little sleep I'd get. Now my wind-down reminder goes off at 9:40, the phone goes in the hallway, and I'm out by 10:15. Three weeks in, I haven't needed my 3pm coffee once.",
      name: "Hannah Brooks",
      role: "Primary school teacher, Leeds"
    },
    items: [
      {
        quote:
          "Night shifts wrecked my sleep for years. Dozewell moved my wind-down to match my shift, so I now sleep at 8am like it is bedtime. I stopped needing two alarms.",
        name: "Priya Raman",
        role: "ICU nurse, Manchester"
      },
      {
        quote:
          "Our daughter is four months old and nobody sleeps in a straight line. The app stopped scoring me and started telling me when to nap. I cried a little the first day it said \"rest now, you've earned it\".",
        name: "Marcus Webb",
        role: "New dad, Portland"
      },
      {
        quote:
          "I swapped my Thursday long run for an easy one after it flagged three short nights in a row. Knee pain gone by the weekend, and I still ran my marathon PB.",
        name: "Elena Moreau",
        role: "Marathon runner, Lyon"
      },
      {
        quote:
          "I stopped checking my phone at 1am. The evening checklist is boring on purpose, and that is exactly why I do it.",
        name: "Tomás Herrera",
        role: "Founder, Austin"
      },
      {
        quote:
          "My husband snores, so I assumed bad nights were just my life. The nudges about room temperature were the first thing that actually changed anything.",
        name: "Margaret Oyelaran",
        role: "Retired librarian, Cork"
      },
      {
        quote:
          "Exam season used to mean all-nighters. Now I study until 11 and stop, and my average sleep went from five hours to seven.",
        highlight: { value: "5 h to 7 h", label: "average sleep" },
        name: "Jin Park",
        role: "Medical student, Toronto"
      },
      {
        quote:
          "I drive long routes, so tired is not an option. A short wind-down in the cab before I park for the night has made my mornings far less foggy.",
        name: "Dale Kowalski",
        role: "Long-haul driver, Ohio"
      },
      {
        quote:
          "I stopped treating weekends as catch-up sleep. Waking at the same time every day was hard for a week, then it was easy.",
        name: "Aisha Rahman",
        role: "Freelance designer, Rotterdam"
      },
      {
        quote:
          "I work a bakery shift that starts at 4am. Going to bed at 7:30 felt silly until the app showed me what it did for my afternoons.",
        highlight: { value: "7:30pm", label: "new lights-out time" },
        name: "Sam Okafor",
        role: "Baker, Bristol"
      }
    ]
  },
  zh: {
    title: "小小的改变，不一样的早晨",
    description: "用了几周之后，他们是这样说的。",
    labels: { showMore: "查看更多评价", showLess: "收起" },
    featured: {
      highlight: { value: "3 周", label: "没再喝过下午那杯咖啡" },
      quote:
        "以前躺在床上总在算今晚还能睡几个小时，越算越睡不着。现在九点四十提醒我放下手机，十点一刻就睡着了。三周了，下午三点那杯咖啡再也没喝过。",
      name: "林晓雯",
      role: "小学老师，杭州"
    },
    items: [
      {
        quote:
          "上夜班好几年，睡眠一直是乱的。它把放松提醒调到我下班之后，早上八点睡觉也像过夜晚一样。现在不用设两个闹钟了。",
        name: "陈佳慧",
        role: "ICU 护士，广州"
      },
      {
        quote:
          "女儿四个月，家里没人能睡整觉。它不再给我打分，只告诉我什么时候该眯一会儿。第一次看到“现在休息吧，你值得”，我差点哭出来。",
        name: "周鹏",
        role: "新手爸爸，成都"
      },
      {
        quote:
          "连续三晚睡得短，它建议我把周四的长距离改成轻松跑。膝盖没再疼，周末的全马还跑出了个人最好成绩。",
        name: "吴雨桐",
        role: "马拉松跑者，上海"
      },
      {
        quote: "我不再半夜一点还刷手机了。睡前清单故意设计得很无聊，我反而每天都做。",
        name: "郑子豪",
        role: "创业者，深圳"
      },
      {
        quote: "老公打呼噜，我一直以为睡不好是命。它提醒我调低卧室温度，这是第一件真正起了作用的事。",
        name: "孙淑芬",
        role: "退休图书管理员，南京"
      },
      {
        quote: "备考时总是通宵。现在学到十一点就停，平均睡眠从五小时涨到了七小时。",
        highlight: { value: "5 到 7 小时", label: "平均睡眠" },
        name: "何思远",
        role: "医学院学生，武汉"
      },
      {
        quote: "跑长途，疲劳驾驶不是小事。晚上停车前在驾驶室做几分钟放松，第二天头脑清醒多了。",
        name: "马建国",
        role: "长途货车司机，郑州"
      },
      {
        quote: "我不再把周末当成补觉的日子。每天同一时间起床，头一个星期很难，之后就变得轻松了。",
        name: "许安然",
        role: "自由设计师，厦门"
      },
      {
        quote: "我在早餐店上班，凌晨四点就得起。晚上七点半睡一开始觉得很可笑，直到发现下午不再犯困了。",
        highlight: { value: "19:30", label: "现在的熄灯时间" },
        name: "刘国强",
        role: "早餐店老板，长沙"
      }
    ]
  }
} as const;

export const storyContent = {
  en: {
    title: "Sleep that travels with you",
    featured: {
      highlight: { value: "4 time zones", label: "and still asleep by 11pm local" },
      quote:
        "I fly Dubai to London to Singapore in one rotation. Dozewell stopped telling me to go to bed at the same time every night and started shifting my wind-down a little each day. By the third landing, I was sleeping like I was home.",
      name: "Dev Malhotra",
      role: "Long-haul first officer, Dubai"
    }
  },
  zh: {
    title: "跟着你出差的好睡眠",
    featured: {
      highlight: { value: "4 个时区", label: "落地当晚照样能睡着" },
      quote:
        "一个排班里我要飞迪拜、伦敦、新加坡。它不再催我每晚同一时间睡觉，而是每天把放松提醒挪一点。到第三次落地，我已经睡得像在家里一样。",
      name: "陆远",
      role: "国际航线副驾驶，上海"
    }
  }
} as const;
