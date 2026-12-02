"use client";

import { TestimonialWall } from "../testimonial-wall";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const { title, description, featured, items, labels } = content[lang];
  return <TestimonialWall title={title} description={description} featured={featured} items={items} labels={labels} />;
}
