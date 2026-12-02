const VIDEO_RULES: readonly string[] = [
  "Read `STORYBOARD.md` and `MOTION.md` before touching timing, camera paths or copy. They are the contract; the code implements them.",
  "Every value on screen is a pure function of `(frame, fps)`. No CSS transitions, `@keyframes`, timers or `Math.random()`: a frame must render the same on every run.",
  "Shots connect. Carry motion across cuts (push-through, whip pan with directional blur, match cut) instead of fading between unrelated slides.",
  "Show the real product. Use actual screenshots or the user's media; never hand-draw placeholder rectangles in place of an interface.",
  "Colors bind to the `--vid-*` tokens. Text on neutral surfaces uses `--vid-accent-text`, never the raw accent.",
  "Text contrast stays at 4.5:1 or better in every supported aspect ratio (`16:9`, `9:16`, `1:1`). Re-check after reflow, because safe areas move.",
  "Copy changes go through the text slots and motion changes through the motion parameters, so the project stays re-skinnable."
];

/** Served at `/md/guides/video-rules.md` and by `get_design_rules` with topic `video`. */
export function buildVideoRulesMarkdown(): string {
  return [
    "# UIFino code-video rules",
    "",
    "Rules for editing a code-video project fetched from UIFino.",
    "",
    ...VIDEO_RULES.map((rule) => `- ${rule}`),
    ""
  ].join("\n");
}

export function buildVideoRulesList(): string {
  return VIDEO_RULES.map((rule) => `- ${rule}`).join("\n");
}
