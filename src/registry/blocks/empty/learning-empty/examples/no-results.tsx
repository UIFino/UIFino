"use client";

import { LearningEmpty } from "../learning-empty";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const view = content[lang]["no-results"];
  return (
    <div className="flex min-h-svh items-center justify-center bg-background px-4 py-16">
      <div className="w-full max-w-4xl">
        <LearningEmpty variant="no-results" {...view} />
      </div>
    </div>
  );
}
