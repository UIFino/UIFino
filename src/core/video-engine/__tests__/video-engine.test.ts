import { describe, expect, it } from "vitest";
import {
  ALL_VIDEO_ASPECTS,
  buildSynthSfxScript,
  clamp,
  clampFrame,
  computeSafeFrameRect,
  computeStageFitScale,
  Easing,
  findActiveScene,
  formatDurationSeconds,
  formatTimecode,
  getSceneProgress,
  getVideoGeometry,
  interpolate,
  spring
} from "../index";

describe("video-engine motion primitives", () => {
  it("clamps numbers reliably even with inverted bounds", () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-3, 0, 10)).toBe(0);
    expect(clamp(42, 0, 10)).toBe(10);
    expect(clamp(12, 10, 0)).toBe(10);
  });

  it("interpolates multi-segment ranges with clamping, extension, and easing", () => {
    expect(interpolate(50, [0, 100], [0, 1])).toBeCloseTo(0.5, 5);
    expect(interpolate(-20, [0, 100], [10, 20])).toBe(10);
    expect(interpolate(150, [0, 100], [10, 20])).toBe(20);
    expect(
      interpolate(150, [0, 100], [10, 20], { extrapolateRight: "extend" })
    ).toBeCloseTo(25, 5);
    expect(interpolate(50, [0, 50, 100], [0, 1, 0])).toBeCloseTo(1, 5);
    expect(interpolate(75, [0, 50, 100], [0, 1, 0])).toBeCloseTo(0.5, 5);
    expect(
      interpolate(50, [0, 100], [0, 1], { easing: Easing.easeOutCubic })
    ).toBeCloseTo(0.875, 5);
  });

  it("computes deterministic physical springs that converge cleanly to 1", () => {
    expect(spring({ frame: 0, fps: 60 })).toBe(0);
    expect(spring({ frame: 10, fps: 60, delay: 12 })).toBe(0);

    const midA = spring({ frame: 18, fps: 60, config: { damping: 16, stiffness: 180 } });
    const midB = spring({ frame: 18, fps: 60, config: { damping: 16, stiffness: 180 } });
    expect(midA).toBe(midB);
    expect(midA).toBeGreaterThan(0.3);

    const settled = spring({ frame: 180, fps: 60, config: { damping: 16, stiffness: 180 } });
    expect(settled).toBe(1);

    // Overshoot clamping must never exceed 1
    for (let f = 0; f <= 90; f += 3) {
      const v = spring({
        frame: f,
        fps: 60,
        config: { damping: 8, stiffness: 220, overshootClamping: true }
      });
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(1);
    }

    // Duration-scaled spring settles exactly at durationInFrames
    expect(spring({ frame: 30, fps: 60, durationInFrames: 30 })).toBe(1);
  });
});

describe("video-engine geometry & safe zones", () => {
  it("provides canonical dimensions and >= 6% safe margins for all 3 aspect ratios", () => {
    expect(getVideoGeometry("16:9")).toMatchObject({ width: 1920, height: 1080 });
    expect(getVideoGeometry("9:16")).toMatchObject({ width: 1080, height: 1920 });
    expect(getVideoGeometry("1:1")).toMatchObject({ width: 1080, height: 1080 });

    for (const aspect of ALL_VIDEO_ASPECTS) {
      const safe = computeSafeFrameRect(aspect);
      expect(safe.marginPctX).toBeGreaterThanOrEqual(6);
      expect(safe.marginPctY).toBeGreaterThanOrEqual(6);
      expect(safe.width).toBeGreaterThan(0);
      expect(safe.height).toBeGreaterThan(0);
    }
  });

  it("fits stages proportionally without exceeding container bounds", () => {
    const wide = computeStageFitScale(960, 600, "16:9");
    expect(wide.renderedWidth).toBe(960);
    expect(wide.renderedHeight).toBe(540);
    expect(wide.scale).toBeCloseTo(0.5, 5);

    const vertical = computeStageFitScale(960, 600, "9:16");
    expect(vertical.renderedHeight).toBe(600);
    expect(vertical.renderedWidth).toBeLessThanOrEqual(960);
  });
});

describe("video-engine timeline & sfx synthesizer template", () => {
  const scenes = [
    { id: "hook", startFrame: 0, durationInFrames: 180 },
    { id: "reveal", startFrame: 180, durationInFrames: 180 },
    { id: "product", startFrame: 360, durationInFrames: 300 }
  ] as const;

  it("locates active scene, local frame, and clamped progress accurately", () => {
    expect(clampFrame(-5, 660)).toBe(0);
    expect(clampFrame(999, 660)).toBe(659);

    const m0 = findActiveScene(scenes, 0);
    expect(m0?.scene.id).toBe("hook");
    expect(m0?.localFrame).toBe(0);
    expect(m0?.progress).toBe(0);

    const m2 = findActiveScene(scenes, 420);
    expect(m2?.scene.id).toBe("product");
    expect(m2?.index).toBe(2);
    expect(m2?.localFrame).toBe(60);
    expect(getSceneProgress(420, 360, 300)).toBeCloseTo(60 / 299, 4);
  });

  it("formats MM:SS.ff timecodes and duration labels", () => {
    expect(formatTimecode(0, 60)).toBe("00:00.00");
    expect(formatTimecode(65, 60)).toBe("00:01.05");
    expect(formatTimecode(3672, 60)).toBe("01:01.12");
    expect(formatDurationSeconds(1080, 60)).toBe("18s");
    expect(formatDurationSeconds(750, 60)).toBe("12.5s");
  });

  it("emits a self-contained deterministic SFX synthesizer script", () => {
    const src = buildSynthSfxScript(
      [
        { frame: 0, kind: "whoosh" },
        { frame: 180, kind: "tap", freqHz: 900 }
      ],
      60,
      1080
    );
    expect(src).toContain("const FPS = 60;");
    expect(src).toContain("const TOTAL_FRAMES = 1080;");
    expect(src).toContain("encodeWavMono16");
    expect(src).toContain('"whoosh"');
    expect(src).toContain('"tap"');
  });
});
