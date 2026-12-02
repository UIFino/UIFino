"use client";

import { TestimonialWall } from "../testimonial-wall";
import { storyContent } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const { title, featured } = storyContent[lang];
  return <TestimonialWall title={title} featured={featured} />;
}
