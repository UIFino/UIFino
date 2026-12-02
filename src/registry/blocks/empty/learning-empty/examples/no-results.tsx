"use client";

import { LearningEmpty } from "../learning-empty";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const view = content[lang]["no-results"];
  return (
    <div className="bg-background">
      <LearningEmpty variant="no-results" {...view} />
    </div>
  );
}
