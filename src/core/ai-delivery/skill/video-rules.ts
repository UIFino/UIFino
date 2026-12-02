const VIDEO_RULES: readonly string[] = [
  "Start from a reference, not from nothing. Search kind \"video\", read its beat sheet, `SPEC.md` and `PROMPT.md`, then copy the beats and parameters. Change only the copy, the accent color and the product screenshots.",
  "Build the video with HyperFrames (HTML plus GSAP). Every animation runs on a paused GSAP timeline: no CSS transitions, `@keyframes`, timers or `Math.random()`.",
  "One main motion per shot, the rest stays still. Arrive with long-tail easing such as `expo.out`, move the camera with `power2.inOut`, leave faster than you arrived.",
  "No fake browser frames: no traffic-light dots, address bars or tabs. Show a web product by full-bleed crop and push-in, a single lifted component, or a real screen recording.",
  "No labels on screen: no numbered eyebrows, step names, timecodes or captions that explain the technique. Only the product's own text, one claim, a short pointer and the end card.",
  "Use real product screenshots. Never invent dashboards, data or avatars.",
  "One radius scale (0, 8, 16 or 24 px, plus circles), at most two font families, at most five neutrals and one accent under 10% of the frame."
];

/** Served at `/md/guides/video-rules.md` and by `get_design_rules` with topic `video`. */
export function buildVideoRulesMarkdown(): string {
  return [
    "# UIFino video rules",
    "",
    "Rules for making a product video from a UIFino reference.",
    "",
    ...VIDEO_RULES.map((rule) => `- ${rule}`),
    ""
  ].join("\n");
}

export function buildVideoRulesList(): string {
  return VIDEO_RULES.map((rule) => `- ${rule}`).join("\n");
}
