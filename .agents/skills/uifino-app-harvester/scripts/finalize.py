#!/usr/bin/env python3
"""Apply an app's picks.json to its candidates, export final screens and check the result.

Usage: python finalize.py <id> [<id> ...]
Exit code 1 when any app fails its checks.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import TypedDict

import cv2
import numpy as np
from numpy.typing import NDArray
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[4]
WORK = ROOT / ".local" / "app-catalog"
SKILL = Path(__file__).resolve().parents[1]
SCREEN_TYPES: dict[str, dict[str, str]] = json.loads((SKILL / "screen-types.json").read_text(encoding="utf-8"))

MIN_SCREENS = 5
MIN_TYPES = 3
DUPLICATE_DIFF = 3.5
DARK_LUMA = 0.38
SNAP_WINDOW = 0.025
EDGE_STRENGTH = 14.0
EDGE_CONTINUITY = 0.55
DEFAULT_CORNER_PCT = 15.0
VIDEO_PT_WIDTH = 430
MOCKUP_PT_WIDTH = 393

U8 = NDArray[np.uint8]


class Pick(TypedDict, total=False):
    cand: str
    type: str
    titleZh: str
    titleEn: str
    cropPct: list[float]
    raw: bool
    cornerPct: float
    cutBottomPct: float
    cutTopPct: float
    theme: str


def load_rgb(path: Path) -> U8:
    return np.asarray(Image.open(path).convert("RGB"), dtype=np.uint8)


def best_line(grad: NDArray[np.float32], guess: int, lo: int, hi: int, along: slice, axis: int) -> int:
    best, best_score = guess, 0.0
    for pos in range(max(1, lo), min(grad.shape[1 - axis] - 1, hi + 1)):
        line = grad[along, pos] if axis == 0 else grad[pos, along]
        score = float(np.mean(line > EDGE_STRENGTH))
        if score > best_score:
            best, best_score = pos, score
    return best if best_score >= EDGE_CONTINUITY else guess


def snap_box(img: U8, box: tuple[int, int, int, int]) -> tuple[int, int, int, int]:
    gray = cv2.cvtColor(img, cv2.COLOR_RGB2GRAY).astype(np.float32)
    gx = np.abs(cv2.Sobel(gray, cv2.CV_32F, 1, 0, ksize=3))
    gy = np.abs(cv2.Sobel(gray, cv2.CV_32F, 0, 1, ksize=3))
    h, w = gray.shape
    x0, y0, x1, y1 = box
    win = max(4, int(w * SNAP_WINDOW))
    rows = slice(y0 + (y1 - y0) // 6, y1 - (y1 - y0) // 6)
    cols = slice(x0 + (x1 - x0) // 5, x1 - (x1 - x0) // 5)
    nx0 = 0 if x0 <= 1 else best_line(gx, x0, x0 - win, x0 + win, rows, 0)
    nx1 = w if x1 >= w - 1 else best_line(gx, x1, x1 - win, x1 + win, rows, 0)
    ny0 = 0 if y0 <= 1 else best_line(gy, y0, y0 - win, y0 + win, cols, 1)
    ny1 = h if y1 >= h - 1 else best_line(gy, y1, y1 - win, y1 + win, cols, 1)
    return nx0, ny0, nx1, ny1


def fill_corners(img: U8, radius: int, top: bool, bottom: bool) -> U8:
    h, w = img.shape[:2]
    if radius <= 0:
        return img
    keep: U8 = np.zeros((h, w), dtype=np.uint8)
    cv2.rectangle(keep, (radius, 0), (w - radius, h), (255,), -1)
    cv2.rectangle(keep, (0, radius if top else 0), (w, h - radius if bottom else h), (255,), -1)
    for cx, cy, on in ((radius, radius, top), (w - radius, radius, top), (radius, h - radius, bottom), (w - radius, h - radius, bottom)):
        if on:
            cv2.circle(keep, (cx, cy), radius, (255,), -1)
    keep = np.asarray(cv2.erode(keep, np.ones((5, 5), np.uint8)), dtype=np.uint8)
    holes = cv2.bitwise_not(keep)
    if not np.count_nonzero(holes):
        return img
    bgr = cv2.cvtColor(img, cv2.COLOR_RGB2BGR)
    return cv2.cvtColor(cv2.inpaint(bgr, holes, 3, cv2.INPAINT_TELEA), cv2.COLOR_BGR2RGB).astype(np.uint8)


def apply_cuts(img: U8, pick: Pick) -> tuple[U8, bool]:
    h, w = img.shape[:2]
    truncated = False
    if "cropPct" in pick:
        px, py, qx, qy = pick["cropPct"]
        box = (int(w * px / 100), int(h * py / 100), int(w * qx / 100), int(h * qy / 100))
        x0, y0, x1, y1 = snap_box(img, box)
        img = img[y0:y1, x0:x1]
        radius = int((x1 - x0) * pick.get("cornerPct", DEFAULT_CORNER_PCT) / 100)
        img = fill_corners(img, radius, top=y0 > 1, bottom=y1 < h - 1)
        truncated = y0 <= 1 or y1 >= h - 1
    h = img.shape[0]
    top = int(h * pick.get("cutTopPct", 0) / 100)
    bottom = int(h * pick.get("cutBottomPct", 100) / 100)
    if top or bottom < h:
        img = img[top:bottom]
        truncated = True
    return img, truncated


def pt_width(cand: dict[str, object], pick: Pick, width: int) -> int:
    if cand["source"] == "video":
        return VIDEO_PT_WIDTH
    if cand["kind"] == "crop" or "cropPct" in pick:
        return MOCKUP_PT_WIDTH
    return round(width / 3)


def luma(img: U8) -> float:
    small = cv2.resize(img, (60, 130), interpolation=cv2.INTER_AREA).astype(np.float32) / 255.0
    return float(np.mean(small[..., 0] * 0.2126 + small[..., 1] * 0.7152 + small[..., 2] * 0.0722))


def signature(img: U8) -> NDArray[np.float32]:
    gray = cv2.cvtColor(img, cv2.COLOR_RGB2GRAY)
    return cv2.resize(gray, (90, 195), interpolation=cv2.INTER_AREA).astype(np.float32)


def write_sheet(base: Path, screens: list[dict[str, object]], thumb_h: int = 560, cols: int = 6) -> None:
    font: ImageFont.FreeTypeFont | ImageFont.ImageFont
    try:
        font = ImageFont.truetype("arial.ttf", 28)
    except OSError:
        font = ImageFont.load_default()
    thumbs: list[Image.Image] = []
    for n, sc in enumerate(screens, start=1):
        im = Image.open(base / str(sc["file"])).convert("RGB")
        im = im.resize((max(1, int(im.width * thumb_h / im.height)), thumb_h), Image.Resampling.LANCZOS)
        draw = ImageDraw.Draw(im)
        text = f"#{n} {sc['cand']} {sc['type']}"
        _, top, right, bottom = draw.textbbox((0, 0), text, font=font)
        draw.rectangle((0, 0, right + 16, bottom - top + 14), fill=(220, 20, 60))
        draw.text((8, 4 - top), text, fill=(255, 255, 255), font=font)
        thumbs.append(im)
    if not thumbs:
        return
    gap = 14
    rows = [thumbs[i : i + cols] for i in range(0, len(thumbs), cols)]
    width = max(sum(t.width for t in r) + gap * (len(r) - 1) for r in rows)
    sheet = Image.new("RGB", (width, len(rows) * (thumb_h + gap) - gap), (128, 128, 128))
    for r_i, r in enumerate(rows):
        x = 0
        for t in r:
            sheet.paste(t, (x, r_i * (thumb_h + gap)))
            x += t.width + gap
    sheet.save(base / "sheet-final.jpg", quality=85)


def finalize(app_id: str) -> list[str]:
    base = WORK / app_id
    errors: list[str] = []
    picks_path = base / "picks.json"
    if not picks_path.exists():
        return [f"{app_id}: picks.json missing"]
    picks = json.loads(picks_path.read_text(encoding="utf-8"))
    cands = {c["id"]: c for c in json.loads((base / "cands.json").read_text(encoding="utf-8"))}
    out_dir = base / "final"
    out_dir.mkdir(exist_ok=True)
    for old in out_dir.glob("*"):
        old.unlink()

    verdict = picks.get("verdict")
    if verdict not in ("pass", "skip"):
        errors.append("verdict must be pass or skip")
    if verdict == "skip":
        if not picks.get("skipReason"):
            errors.append("skip needs skipReason")
        (out_dir / "manifest.json").write_text(json.dumps({"verdict": "skip", "screens": []}, indent=2) + "\n", encoding="utf-8")
        return [f"{app_id}: {e}" for e in errors]

    screens: list[dict[str, object]] = []
    sigs: list[NDArray[np.float32]] = []
    for n, pick in enumerate(picks.get("screens", []), start=1):
        cid = pick.get("cand", "")
        cand = cands.get(cid)
        if cand is None:
            errors.append(f"#{n}: unknown candidate {cid}")
            continue
        stype = pick.get("type", "")
        if stype not in SCREEN_TYPES:
            errors.append(f"#{n} {cid}: unknown type {stype!r}")
        title_zh = pick.get("titleZh", "")
        title_en = pick.get("titleEn", "")
        if not 2 <= len(title_zh) <= 8:
            errors.append(f"#{n} {cid}: titleZh must be 2-8 chars")
        if not 2 <= len(title_en) <= 24:
            errors.append(f"#{n} {cid}: titleEn must be 2-24 chars")
        source_file = base / cand["file"]
        if pick.get("raw"):
            if cand["source"] != "store":
                errors.append(f"#{n} {cid}: raw only works for store screenshots")
            else:
                source_file = base / "raw" / cand["origin"]
        img, truncated = apply_cuts(load_rgb(source_file), pick)
        inherited = bool(cand["partial"]) and not pick.get("raw")
        sig = signature(img)
        for k, other in enumerate(sigs):
            if other.shape == sig.shape and float(np.mean(np.abs(other - sig))) < DUPLICATE_DIFF:
                errors.append(f"#{n} {cid}: near-duplicate of #{k + 1}")
        sigs.append(sig)
        name = f"{n:02d}-{stype}.jpg"
        Image.fromarray(img).save(out_dir / name, quality=92, subsampling=0)
        h, w = img.shape[:2]
        screens.append(
            {
                "file": f"final/{name}",
                "cand": cid,
                "type": stype,
                "titleZh": title_zh,
                "titleEn": title_en,
                "theme": pick.get("theme") or ("dark" if luma(img) < DARK_LUMA else "light"),
                "source": cand["source"],
                "origin": cand["origin"],
                "partial": inherited or truncated,
                "width": w,
                "height": h,
                "ptWidth": pt_width(cand, pick, w),
            }
        )

    if len(screens) < MIN_SCREENS:
        errors.append(f"only {len(screens)} screens, need {MIN_SCREENS} (or verdict skip)")
    if len({s["type"] for s in screens}) < MIN_TYPES:
        errors.append(f"need at least {MIN_TYPES} distinct screen types")
    cover = picks.get("cover")
    if cover not in {s["cand"] for s in screens}:
        errors.append("cover must be one of the picked candidates")

    write_sheet(base, screens)
    manifest = {"verdict": "pass", "cover": cover, "note": picks.get("note", ""), "screens": screens}
    (out_dir / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return [f"{app_id}: {e}" for e in errors]


def main(argv: list[str]) -> int:
    if len(argv) < 2:
        print(__doc__)
        return 2
    failed = False
    for app_id in argv[1:]:
        errs = finalize(app_id)
        if errs:
            failed = True
            print("\n".join(errs))
        else:
            print(f"{app_id}: ok")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
