"use client";

import { LearningEmpty } from "../learning-empty";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const view = content[lang]["first-run"];
  return (
    <div className="bg-background">
      <LearningEmpty variant="first-run" {...view} />
    </div>
  );
}
