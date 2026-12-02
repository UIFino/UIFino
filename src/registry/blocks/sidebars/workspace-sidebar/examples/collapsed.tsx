"use client";

import { WorkspaceSidebar } from "../workspace-sidebar";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  return <WorkspaceSidebar {...content[lang]} defaultOpen={false} />;
}
