"use client";

import "./project/src/styles/tokens.css";
import type { VideoCompositionProps } from "../_taxonomy";
import { VideoComposition } from "./project/src/video/composition";

export function KestrelLaunchComposition(props: VideoCompositionProps) {
  return <VideoComposition {...props} />;
}
