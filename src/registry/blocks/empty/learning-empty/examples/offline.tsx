"use client";

import { useState } from "react";
import { LearningEmpty } from "../learning-empty";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const view = content[lang]["offline"];
  const [pending, setPending] = useState(false);

  function retry() {
    setPending(true);
    window.setTimeout(() => setPending(false), 1600);
  }

  return (
    <div className="bg-background">
      <LearningEmpty variant="offline" {...view} pending={pending} onPrimary={retry} />
    </div>
  );
}
