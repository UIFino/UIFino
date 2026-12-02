"use client";

import { CtaClosing } from "../cta-closing";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const copy = {
    en: { title: "Like this post? Build the deck", description: "Turn what you just read into slides your team can open in one click." },
    zh: { title: "喜欢这篇文章？直接做成演示", description: "把刚读到的内容做成幻灯片，团队一键打开。" }
  }[lang];
  return <CtaClosing {...content[lang]} {...copy} variant="compact" />;
}
