"use client";

import { TestimonialWall } from "../testimonial-wall";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const { featuredTitle, featured } = content[lang];
  return <TestimonialWall title={featuredTitle} featured={featured} />;
}
