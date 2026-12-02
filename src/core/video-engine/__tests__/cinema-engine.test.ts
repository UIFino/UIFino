import { describe, expect, it } from "vitest";
import {
  anticipate,
  cinematicSpring,
  evaluateCameraRig,
  evaluateLightWipe,
  evaluateMatchCutMorph,
  evaluateWhipPan,
  evaluateZoomThrough,
  expoOut,
  isVideoExportFormat,
  power2InOut,
  power3In,
  power4Out,
  type CameraKeyframe
} from "../index";

describe("Cinema Engine v2.0 curves & springs", () => {
  it("satisfies exact [0, 1] boundary conditions for cinema easing curves", () => {
    for (const curve of [expoOut, power4Out, power3In, power2InOut]) {
      expect(curve(0)).toBe(0);
      expect(curve(1)).toBe(1);
      expect(curve(-0.5)).toBe(0);
      expect(curve(1.5)).toBe(1);
    }

    // expoOut & power4Out accelerate aggressively early and land gently
    expect(expoOut(0.25)).toBeGreaterThan(0.75);
    expect(power4Out(0.5)).toBeGreaterThan(0.9);
    // power3In starts slow
    expect(power3In(0.5)).toBeLessThan(0.2);
    // power2InOut is symmetric around 0.5
    expect(power2InOut(0.5)).toBeCloseTo(0.5, 4);
  });

  it("produces reverse pullback (< 0) during anticipate() before landing at 1", () => {
    expect(anticipate(0)).toBe(0);
    expect(anticipate(0.2)).toBeLessThan(0);
    expect(anticipate(1)).toBe(1);
  });

  it("computes deterministic cinema springs that settle cleanly at 1", () => {
    expect(cinematicSpring({ frame: 0, fps: 60 })).toBe(0);
    const mid = cinematicSpring({ frame: 15, fps: 60 });
    expect(mid).toBeGreaterThan(0.4);
    expect(mid).toBeLessThan(1.1);
    const settled = cinematicSpring({ frame: 120, fps: 60 });
    expect(settled).toBeCloseTo(1, 3);
  });

  it("validates all 3 open-source export formats", () => {
    expect(isVideoExportFormat("native")).toBe(true);
    expect(isVideoExportFormat("hyperframes")).toBe(true);
    expect(isVideoExportFormat("remotion")).toBe(true);
    expect(isVideoExportFormat("invalid")).toBe(false);
  });
});

describe("Cinema Engine v2.0 virtual camera rig & velocity-derived motion blur", () => {
  const RIG_KEYFRAMES: readonly CameraKeyframe[] = [
    { frame: 0, x: 0, y: 0, scale: 0.9, rotateX: 12, rotateY: -10, easing: "power4Out" },
    { frame: 60, x: 0, y: 0, scale: 0.9, rotateX: 12, rotateY: -10, easing: "linear" },
    { frame: 100, x: -420, y: -120, scale: 2.0, rotateX: 0, rotateY: 0, easing: "power2InOut" },
    { frame: 160, x: -420, y: -120, scale: 2.0, rotateX: 0, rotateY: 0, easing: "linear" }
  ];

  it("returns exact zero blur on stationary holding frames so text stays razor sharp", () => {
    const heldStart = evaluateCameraRig(30, RIG_KEYFRAMES);
    expect(heldStart.velocity.vx).toBe(0);
    expect(heldStart.velocity.vy).toBe(0);
    expect(heldStart.blur.blurX).toBe(0);
    expect(heldStart.blur.blurY).toBe(0);
    expect(heldStart.blur.radialBlur).toBe(0);
    expect(heldStart.blur.isMovingFast).toBe(false);

    const heldEnd = evaluateCameraRig(135, RIG_KEYFRAMES);
    expect(heldEnd.blur.blurX).toBe(0);
    expect(heldEnd.blur.blurY).toBe(0);
    expect(heldEnd.blur.isMovingFast).toBe(false);
  });

  it("derives directional horizontal/vertical and radial motion blur during fast camera push", () => {
    const midMove = evaluateCameraRig(80, RIG_KEYFRAMES);
    expect(Math.abs(midMove.velocity.vx)).toBeGreaterThan(10);
    expect(midMove.blur.blurX).toBeGreaterThan(2);
    expect(midMove.blur.blurY).toBeGreaterThan(0.5);
    expect(midMove.blur.radialBlur).toBeGreaterThan(1);
    expect(midMove.blur.isMovingFast).toBe(true);
    expect(midMove.transform).toContain("perspective(");
    expect(midMove.transform).toContain("rotateX(");
    expect(midMove.transform).toContain("scale(");
  });
});

describe("Cinema Engine v2.0 transitions (whip-pan, zoom-through, match-cut, light-wipe)", () => {
  it("runs whip-pan through anticipation -> directional blur peak -> crisp 0px settle", () => {
    const start = evaluateWhipPan(0, "left", 32);
    expect(start.blurX).toBe(0);
    expect(start.outgoingOpacity).toBe(1);
    expect(start.incomingOpacity).toBe(0);

    // Reverse anticipation pulls slightly right (+x) before panning left (-x)
    const antic = evaluateWhipPan(0.08, "left", 32);
    expect(antic.phase).toBe("anticipate");
    expect(antic.offsetX).toBeGreaterThan(0);

    // Peak horizontal motion blur mid-whip
    const peak = evaluateWhipPan(0.39, "left", 32);
    expect(peak.phase).toBe("whip");
    expect(peak.blurX).toBeGreaterThan(18);
    expect(peak.blurY).toBe(0);

    // Clean landing at 1.0
    const done = evaluateWhipPan(1, "left", 32);
    expect(done.blurX).toBe(0);
    expect(done.incomingOffsetX).toBe(0);
    expect(done.incomingOpacity).toBe(1);
    expect(done.outgoingOpacity).toBe(0);
  });

  it("evaluates optical zoom-through punch-in without abrupt jumps", () => {
    const start = evaluateZoomThrough(0);
    expect(start.outgoingScale).toBe(1);
    expect(start.outgoingOpacity).toBe(1);
    expect(start.incomingOpacity).toBe(0);

    const mid = evaluateZoomThrough(0.48);
    expect(mid.outgoingScale).toBeGreaterThan(1.3);
    expect(mid.flashOpacity).toBeGreaterThan(0.1);

    const end = evaluateZoomThrough(1);
    expect(end.incomingScale).toBe(1);
    expect(end.incomingOpacity).toBe(1);
    expect(end.incomingBlur).toBe(0);
  });

  it("morphs persistent match-cut container geometry cleanly", () => {
    const from = { x: 400, y: 500, width: 320, height: 64, radius: 999 };
    const to = { x: 120, y: 120, width: 1280, height: 760, radius: 16 };

    const start = evaluateMatchCutMorph(0, from, to);
    expect(start.width).toBe(320);
    expect(start.radius).toBe(999);
    expect(start.contentReveal).toBe(0);

    const mid = evaluateMatchCutMorph(0.5, from, to);
    expect(mid.width).toBeGreaterThan(900);
    expect(mid.shadowElevation).toBeGreaterThan(0.8);

    const end = evaluateMatchCutMorph(1, from, to);
    expect(end.width).toBe(1280);
    expect(end.height).toBe(760);
    expect(end.radius).toBe(16);
    expect(end.contentReveal).toBe(1);
  });

  it("evaluates diagonal light-wipe mask & specular sheen", () => {
    const start = evaluateLightWipe(0);
    expect(start.sheenOpacity).toBe(0);

    const mid = evaluateLightWipe(0.35);
    expect(mid.clipPath).toContain("polygon(");
    expect(mid.sheenOpacity).toBeGreaterThan(0.4);

    const end = evaluateLightWipe(1);
    expect(end.clipPath).toBe("inset(0 0 0 0)");
    expect(end.sheenOpacity).toBe(0);
  });
});
