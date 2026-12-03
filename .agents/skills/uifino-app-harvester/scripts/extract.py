#!/usr/bin/env python3
"""Turn raw App Store assets into candidate screens plus contact sheets.

Usage: python extract.py <id> [<id> ...]
"""

from __future__ import annotations

import json
import sys
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Literal

import cv2
import numpy as np
from numpy.typing import NDArray
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[4]
WORK = ROOT / ".local" / "app-catalog"

U8 = NDArray[np.uint8]
F32 = NDArray[np.float32]
Partial = Literal["", "top", "bottom"]

DARK_THRESHOLDS = (10, 22, 36, 54, 72)
GROUP_DIFF = 5.0
DUPLICATE_DIFF = 3.5
MIN_EDGE_DENSITY = 0.002
MAX_DOMINANT_SHARE = 0.96
MAX_VIDEO_CANDIDATES = 28
VIDEO_ASSUMED_PT = 430
MOCKUP_ASSUMED_PT = 393


@dataclass(frozen=True)
class ScreenBox:
    x: int
    y: int
    w: int
    h: int
    partial: Partial
    threshold: int
    contour: list[list[int]]


@dataclass(frozen=True)
class Candidate:
    id: str
    file: str
    source: Literal["store", "video"]
    origin: str
    kind: Literal["whole", "crop"]
    bbox: tuple[int, int, int, int] | None
    partial: Partial
    width: int
    height: int
    px_per_pt: float
    px_per_pt_assumed: bool


def read_bgr(path: Path) -> U8:
    data = np.fromfile(str(path), dtype=np.uint8)
    img = cv2.imdecode(data, cv2.IMREAD_COLOR)
    if img is None:
        raise ValueError(f"cannot decode {path}")
    return img.astype(np.uint8)


def write_jpg(path: Path, bgr: U8, quality: int = 93) -> None:
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    Image.fromarray(rgb).save(path, quality=quality, subsampling=0)


def dark_run(row: NDArray[np.bool_], start: int, step: int) -> tuple[int, bool]:
    n = 0
    i = start
    while 0 <= i < row.shape[0] and bool(row[i]):
        n += 1
        i += step
    return n, 0 <= i < row.shape[0]


def has_bezel(dark: NDArray[np.bool_], x: int, y: int, w: int, h: int) -> bool:
    height, width = dark.shape
    max_run = max(4, int(width * 0.09))
    hits = 0
    rows = [y + int(h * f) for f in (0.3, 0.5, 0.7)]
    for r in rows:
        if not 0 <= r < height:
            continue
        left, left_ends = dark_run(dark[r], x - 1, -1)
        right, right_ends = dark_run(dark[r], x + w, 1)
        if 2 <= left <= max_run and left_ends and 2 <= right <= max_run and right_ends:
            hits += 1
    return hits >= 2


def find_screen(bgr: U8) -> ScreenBox | None:
    height, width = bgr.shape[:2]
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    best: ScreenBox | None = None
    for t in DARK_THRESHOLDS:
        dark = gray <= t
        for close in ("", "bottom", "top"):
            mask = dark.astype(np.uint8) * 255
            if close == "bottom":
                mask[height - 1, :] = 255
            elif close == "top":
                mask[0, :] = 255
            contours, hierarchy = cv2.findContours(mask, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)
            if hierarchy is None:
                continue
            for contour, node in zip(contours, hierarchy[0]):
                if node[3] == -1:
                    continue
                x, y, w, h = cv2.boundingRect(contour)
                if w < width * 0.35 or h < height * 0.22:
                    continue
                aspect = w / h
                if not 0.38 <= aspect <= 1.4:
                    continue
                if cv2.contourArea(contour) / float(w * h) < 0.94:
                    continue
                if not has_bezel(dark, x, y, w, h):
                    continue
                partial: Partial = ""
                if close == "bottom" and y + h >= height - 2:
                    partial = "bottom"
                elif close == "top" and y <= 1:
                    partial = "top"
                elif close:
                    continue
                if best is None or w * h > best.w * best.h:
                    pts = [[int(px), int(py)] for px, py in contour.reshape(-1, 2)]
                    best = ScreenBox(x, y, w, h, partial, t, pts)
        if best is not None:
            return best
    return best


def crop_screen(bgr: U8, box: ScreenBox) -> U8:
    inset = 3
    x0, y0 = box.x + inset, box.y + (0 if box.partial == "top" else inset)
    x1 = box.x + box.w - inset
    y1 = box.y + box.h - (0 if box.partial == "bottom" else inset)
    crop = bgr[y0:y1, x0:x1].copy()
    hole = np.zeros(bgr.shape[:2], dtype=np.uint8)
    cv2.fillPoly(hole, [np.array(box.contour, dtype=np.int32)], (255,))
    if box.partial == "bottom":
        hole[box.y + box.h - 4 :, box.x : box.x + box.w] = 255
    if box.partial == "top":
        hole[: box.y + 4, box.x : box.x + box.w] = 255
    hole = np.asarray(cv2.erode(hole, np.ones((5, 5), np.uint8)), dtype=np.uint8)
    corners = cv2.bitwise_not(hole[y0:y1, x0:x1])
    if int(np.count_nonzero(corners)) == 0:
        return crop
    return cv2.inpaint(crop, corners, 3, cv2.INPAINT_TELEA).astype(np.uint8)


def small_gray(bgr: U8, size: tuple[int, int] = (90, 195)) -> F32:
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    return cv2.resize(gray, size, interpolation=cv2.INTER_AREA).astype(np.float32)


def sharpness(bgr: U8) -> float:
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    return float(cv2.Laplacian(gray, cv2.CV_64F).var())


def edge_density(bgr: U8) -> float:
    gray = cv2.cvtColor(cv2.resize(bgr, (222, 480), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
    edges = cv2.Canny(gray, 60, 160)
    return float(np.count_nonzero(edges)) / float(edges.size)


def dominant_share(bgr: U8) -> float:
    small = cv2.resize(bgr, (111, 240), interpolation=cv2.INTER_AREA) // 16
    flat = small.reshape(-1, 3)
    _, counts = np.unique(flat, axis=0, return_counts=True)
    return float(counts.max()) / float(flat.shape[0])


def settled_frames(paths: list[Path]) -> list[Path]:
    smalls = [small_gray(read_bgr(p)) for p in paths]
    n = len(paths)
    if n == 0:
        return []
    diffs = [float(np.mean(np.abs(smalls[i + 1] - smalls[i]))) for i in range(n - 1)]
    motion = [min(diffs[i - 1] if i > 0 else 1e9, diffs[i] if i < n - 1 else 1e9) for i in range(n)]
    groups: list[list[int]] = [[0]]
    for i in range(1, n):
        if diffs[i - 1] < GROUP_DIFF:
            groups[-1].append(i)
        else:
            groups.append([i])
    sharp = {i: sharpness(read_bgr(paths[i])) for g in groups for i in g if len(g) > 1}
    picks = [paths[min(g, key=lambda k: (round(motion[k], 1), -sharp.get(k, 0.0)))] for g in groups]
    picks.sort(key=lambda p: motion[paths.index(p)])
    kept: list[Path] = []
    kept_smalls: list[F32] = []
    for p in picks:
        s = smalls[paths.index(p)]
        if any(float(np.mean(np.abs(s - k))) < DUPLICATE_DIFF for k in kept_smalls):
            continue
        frame = read_bgr(p)
        if edge_density(frame) < MIN_EDGE_DENSITY or dominant_share(frame) > MAX_DOMINANT_SHARE:
            continue
        kept.append(p)
        kept_smalls.append(s)
    kept = kept[:MAX_VIDEO_CANDIDATES]
    kept.sort(key=paths.index)
    return kept


def label_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    try:
        return ImageFont.truetype("arial.ttf", size)
    except OSError:
        return ImageFont.load_default()


def draw_label(img: Image.Image, text: str, size: int = 30) -> None:
    draw = ImageDraw.Draw(img)
    font = label_font(size)
    left, top, right, bottom = draw.textbbox((0, 0), text, font=font)
    draw.rectangle((0, 0, right - left + 16, bottom - top + 14), fill=(220, 20, 60))
    draw.text((8, 4 - top), text, fill=(255, 255, 255), font=font)


def contact_sheet(items: list[tuple[Image.Image, str]], out: Path, thumb_h: int = 520, cols: int = 6) -> None:
    if not items:
        return
    thumbs: list[Image.Image] = []
    for img, label in items:
        t = img.convert("RGB").resize((max(1, int(img.width * thumb_h / img.height)), thumb_h), Image.Resampling.LANCZOS)
        draw_label(t, label)
        thumbs.append(t)
    gap = 14
    rows = [thumbs[i : i + cols] for i in range(0, len(thumbs), cols)]
    width = max(sum(t.width for t in r) + gap * (len(r) - 1) for r in rows)
    sheet = Image.new("RGB", (width, len(rows) * thumb_h + gap * (len(rows) - 1)), (128, 128, 128))
    y = 0
    for r in rows:
        x = 0
        for t in r:
            sheet.paste(t, (x, y))
            x += t.width + gap
        y += thumb_h + gap
    sheet.save(out, quality=85)


def to_pil(bgr: U8) -> Image.Image:
    return Image.fromarray(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB))


def process(app_id: str) -> dict[str, object]:
    base = WORK / app_id
    store = json.loads((base / "store.json").read_text(encoding="utf-8"))
    cand_dir = base / "cands"
    cand_dir.mkdir(exist_ok=True)
    for old in cand_dir.glob("*.jpg"):
        old.unlink()

    candidates: list[Candidate] = []
    store_sheet: list[tuple[Image.Image, str]] = []
    cand_sheet: list[tuple[Image.Image, str]] = []

    def add(img: U8, source: Literal["store", "video"], origin: str, box: ScreenBox | None, whole_pt: float | None) -> str:
        cid = f"C{len(candidates) + 1:02d}"
        out = crop_screen(img, box) if box else img
        h, w = out.shape[:2]
        if box:
            ppt, assumed = w / MOCKUP_ASSUMED_PT, True
        elif whole_pt:
            ppt, assumed = w / whole_pt, source == "video"
        else:
            ppt, assumed = 3.0, False
        write_jpg(cand_dir / f"{cid}.jpg", out)
        candidates.append(
            Candidate(
                id=cid,
                file=f"cands/{cid}.jpg",
                source=source,
                origin=origin,
                kind="crop" if box else "whole",
                bbox=(box.x, box.y, box.w, box.h) if box else None,
                partial=box.partial if box else "",
                width=w,
                height=h,
                px_per_pt=round(ppt, 3),
                px_per_pt_assumed=assumed,
            )
        )
        cand_sheet.append((to_pil(out), cid))
        return cid

    for shot in store["shots"]:
        img = read_bgr(base / "raw" / shot)
        box = find_screen(img)
        cid = add(img, "store", shot, box, img.shape[1] / 3.0)
        preview = to_pil(img)
        if box:
            ImageDraw.Draw(preview).polygon([tuple(p) for p in box.contour], outline=(0, 230, 90), width=8)
        store_sheet.append((preview, f"{shot.removesuffix('.png')} → {cid}{' crop' if box else ''}"))

    for pv in store.get("previews", []):
        if pv.get("status") != "ok":
            continue
        frames = sorted((base / "frames").glob(f"p{pv['index']}-*.jpg"))
        for f in settled_frames(frames):
            img = read_bgr(f)
            seconds = (int(f.stem.split("-")[1]) - 1) / float(pv.get("fps", 2))
            add(img, "video", f"preview-{pv['index']}@{seconds:.1f}s", find_screen(img), VIDEO_ASSUMED_PT)

    contact_sheet(store_sheet, base / "sheet-store.jpg", thumb_h=560, cols=5)
    for n in range(0, len(cand_sheet), 18):
        contact_sheet(cand_sheet[n : n + 18], base / f"sheet-cands-{n // 18 + 1}.jpg")
    (base / "cands.json").write_text(
        json.dumps([asdict(c) for c in candidates], ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    crops = sum(1 for c in candidates if c.source == "store" and c.kind == "crop")
    video = sum(1 for c in candidates if c.source == "video")
    return {"id": app_id, "storeShots": len(store["shots"]), "storeCrops": crops, "videoCandidates": video}


def main(argv: list[str]) -> int:
    ids = argv[1:]
    if not ids:
        print(__doc__)
        return 2
    for app_id in ids:
        try:
            print(json.dumps(process(app_id), ensure_ascii=False))
        except Exception as err:  # noqa: BLE001
            print(json.dumps({"id": app_id, "error": str(err)}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
