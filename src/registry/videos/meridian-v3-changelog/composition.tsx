"use client";

import "./project/src/styles/tokens.css";
import type { VideoCompositionProps } from "../_taxonomy";
import { VideoComposition } from "./project/src/video/composition";

export function MeridianChangelogComposition(props: VideoCompositionProps) {
  return <VideoComposition {...props} />;
}
