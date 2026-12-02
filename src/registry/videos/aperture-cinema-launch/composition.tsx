"use client";

import type { VideoCompositionProps } from "../_taxonomy";
import { VideoComposition } from "./project/src/video/composition";
import "./project/src/styles/tokens.css";

export function ApertureCinemaLaunchComposition(props: VideoCompositionProps) {
  return <VideoComposition {...props} />;
}
