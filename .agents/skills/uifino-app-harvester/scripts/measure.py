#!/usr/bin/env python3
"""Measure palette roles from an app's final screens and draw pt grids for manual sizing.

Usage: python measure.py <id> [<id> ...]
Writes .local/app-catalog/<id>/measure.json and measure/<screen>-grid.jpg
"""

from __future__ import annotations

import json
import sys
from dataclasses import dataclass, field
from pathlib import Path

import cv2
import numpy as np
from numpy.typing import NDArray
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[4]
WORK = ROOT / ".local" / "app-catalog"

SAMPLE_WIDTH = 240
MERGE_DELTA_E = 4.0
MIN_BUCKET_SHARE = 0.0002
PRESENT_SHARE = 0.001
NEUTRAL_CHROMA = 10.0
ACCENT_CHROMA = 28.0
TOP_COLORS = 24
GRID_PT = 8
GRID_LABEL_PT = 40

U8 = NDArray[np.uint8]

ROLE_NAMES: dict[str, tuple[str, str, str]] = {
    "canvas": ("画布底", "Canvas", "--brand-canvas"),
    "surface": ("卡片面", "Surface", "--brand-surface"),
    "elevated": ("浮层面", "Elevated", "--brand-elevated"),
    "border": ("分割线", "Border", "--brand-border"),
    "ink": ("正文字", "Ink", "--brand-ink"),
    "muted": ("次要字", "Muted", "--brand-muted"),
    "accent": ("强调色", "Accent", "--brand-accent"),
}


@dataclass
class Cluster:
    rgb: NDArray[np.float64]
    lab: NDArray[np.float64]
    count: float
    per_screen: list[float] = field(default_factory=list)

    @property
    def chroma(self) -> float:
        return float(np.hypot(self.lab[1], self.lab[2]))

    @property
    def lightness(self) -> float:
        return float(self.lab[0])

    def hex(self) -> str:
        r, g, b = (int(round(v)) for v in self.rgb)
        return f"#{r:02X}{g:02X}{b:02X}"


def to_lab(rgb: NDArray[np.float64]) -> NDArray[np.float64]:
    px = np.asarray(rgb, dtype=np.float32).reshape(1, 1, 3) / 255.0
    return cv2.cvtColor(px, cv2.COLOR_RGB2LAB).reshape(3).astype(np.float64)


def luminance(hex_color: str) -> float:
    def channel(v: int) -> float:
        c = v / 255.0
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    r, g, b = (int(hex_color[i : i + 2], 16) for i in (1, 3, 5))
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)


def contrast(a: str, b: str) -> float:
    la, lb = luminance(a), luminance(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def sample(path: Path) -> U8:
    img = np.asarray(Image.open(path).convert("RGB"), dtype=np.uint8)
    h, w = img.shape[:2]
    small = cv2.resize(img, (SAMPLE_WIDTH, max(1, int(h * SAMPLE_WIDTH / w))), interpolation=cv2.INTER_NEAREST)
    return np.asarray(small, dtype=np.uint8).reshape(-1, 3)


def cluster_screens(paths: list[Path]) -> list[Cluster]:
    buckets: dict[tuple[int, int, int], list[float]] = {}
    totals: list[int] = []
    for idx, path in enumerate(paths):
        px = sample(path)
        totals.append(px.shape[0])
        keys, counts = np.unique(px >> 3, axis=0, return_counts=True)
        for key, count in zip(keys, counts):
            k = (int(key[0]), int(key[1]), int(key[2]))
            buckets.setdefault(k, [0.0] * len(paths))[idx] += float(count)
    grand = float(sum(totals))
    ordered = sorted(buckets.items(), key=lambda kv: -sum(kv[1]))
    clusters: list[Cluster] = []
    for key, per in ordered:
        count = sum(per)
        if count / grand < MIN_BUCKET_SHARE:
            break
        rgb = np.array([key[0] * 8 + 4, key[1] * 8 + 4, key[2] * 8 + 4], dtype=np.float64)
        lab = to_lab(rgb)
        home = next((c for c in clusters if float(np.linalg.norm(c.lab - lab)) < MERGE_DELTA_E), None)
        shares = [per[i] / totals[i] for i in range(len(paths))]
        if home is None:
            clusters.append(Cluster(rgb=rgb, lab=lab, count=count, per_screen=shares))
            continue
        weight = count / (home.count + count)
        home.rgb = home.rgb * (1 - weight) + rgb * weight
        home.lab = to_lab(home.rgb)
        home.count += count
        home.per_screen = [a + b for a, b in zip(home.per_screen, shares)]
    for c in clusters:
        c.count /= grand
    return clusters


def presence(c: Cluster) -> float:
    return sum(1 for s in c.per_screen if s >= PRESENT_SHARE) / max(1, len(c.per_screen))


def pick_roles(clusters: list[Cluster]) -> dict[str, dict[str, object]]:
    if not clusters:
        return {}
    canvas = clusters[0]
    neutrals = [c for c in clusters[1:] if c.chroma < NEUTRAL_CHROMA]
    roles: dict[str, Cluster] = {"canvas": canvas}

    def take(name: str, options: list[Cluster]) -> None:
        free = [c for c in options if all(c is not r for r in roles.values())]
        if free:
            roles[name] = free[0]

    def dl(c: Cluster) -> float:
        return abs(c.lightness - canvas.lightness)

    take("surface", sorted([c for c in neutrals if 1.5 <= dl(c) <= 10 and c.count >= 0.01], key=lambda c: -c.count))
    take("elevated", sorted([c for c in neutrals if 3 <= dl(c) <= 16 and c.count >= 0.004], key=lambda c: -c.count))
    take(
        "ink",
        sorted(
            [c for c in neutrals if c.count >= 0.002 and presence(c) >= 0.5],
            key=lambda c: -contrast(c.hex(), canvas.hex()),
        ),
    )
    take(
        "muted",
        sorted(
            [c for c in neutrals if 3.0 <= contrast(c.hex(), canvas.hex()) <= 7.5 and c.count >= 0.001 and presence(c) >= 0.4],
            key=lambda c: -c.count,
        ),
    )
    take(
        "border",
        sorted([c for c in neutrals if 6 <= dl(c) <= 28 and contrast(c.hex(), canvas.hex()) < 3.0 and presence(c) >= 0.4], key=lambda c: -presence(c)),
    )
    take(
        "accent",
        sorted(
            [c for c in clusters if c.chroma >= ACCENT_CHROMA and presence(c) >= 0.4 and c.count >= 0.0005],
            key=lambda c: -(c.count * presence(c)),
        ),
    )
    out: dict[str, dict[str, object]] = {
        name: {"hex": c.hex(), "share": round(c.count * 100, 1), "presence": round(presence(c), 2)} for name, c in roles.items()
    }
    if "accent" in roles:
        accent = roles["accent"].hex()
        fg = "#FFFFFF" if contrast("#FFFFFF", accent) >= contrast("#0B0B0C", accent) else "#0B0B0C"
        out["accentFg"] = {"hex": fg, "contrast": round(contrast(fg, accent), 2)}
    return out


def draw_grid(path: Path, pt_width: int, out: Path) -> None:
    img = Image.open(path).convert("RGB")
    scale = img.width / pt_width
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    font: ImageFont.FreeTypeFont | ImageFont.ImageFont
    try:
        font = ImageFont.truetype("arial.ttf", max(12, int(scale * 7)))
    except OSError:
        font = ImageFont.load_default()
    for axis_len, vertical in ((img.width, True), (img.height, False)):
        pt = 0
        while pt * scale < axis_len:
            pos = int(pt * scale)
            major = pt % GRID_LABEL_PT == 0
            color = (255, 0, 80, 150) if major else (255, 0, 80, 55)
            line = [(pos, 0), (pos, img.height)] if vertical else [(0, pos), (img.width, pos)]
            draw.line(line, fill=color, width=2 if major else 1)
            if major and pt:
                xy = (pos + 2, 2) if vertical else (2, pos + 2)
                draw.text(xy, str(pt), fill=(255, 0, 80, 255), font=font)
            pt += GRID_PT
    Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB").save(out, quality=88)


def measure(app_id: str) -> dict[str, object]:
    base = WORK / app_id
    manifest = json.loads((base / "final" / "manifest.json").read_text(encoding="utf-8"))
    if manifest.get("verdict") != "pass":
        return {"id": app_id, "skipped": True}
    screens: list[dict[str, object]] = manifest["screens"]
    grid_dir = base / "measure"
    grid_dir.mkdir(exist_ok=True)
    for old in grid_dir.glob("*.jpg"):
        old.unlink()

    themes: dict[str, object] = {}
    for theme in ("light", "dark"):
        group = [s for s in screens if s["theme"] == theme]
        if not group:
            continue
        clusters = cluster_screens([base / str(s["file"]) for s in group])
        themes[theme] = {
            "screens": len(group),
            "roles": pick_roles(clusters),
            "top": [
                {"hex": c.hex(), "share": round(c.count * 100, 2), "presence": round(presence(c), 2), "chroma": round(c.chroma, 1)}
                for c in clusters[:TOP_COLORS]
            ],
        }

    pt_widths: list[int] = []
    for s in screens:
        pt_width = int(str(s.get("ptWidth", 393)))
        pt_widths.append(pt_width)
        name = Path(str(s["file"])).stem
        draw_grid(base / str(s["file"]), pt_width, grid_dir / f"{name}-grid.jpg")

    result = {
        "id": app_id,
        "ptWidth": max(set(pt_widths), key=pt_widths.count),
        "defaultTheme": max(("light", "dark"), key=lambda t: sum(1 for s in screens if s["theme"] == t)),
        "themes": themes,
        "roleNames": {k: {"zh": v[0], "en": v[1], "cssVar": v[2]} for k, v in ROLE_NAMES.items()},
    }
    (base / "measure.json").write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return result


def main(argv: list[str]) -> int:
    if len(argv) < 2:
        print(__doc__)
        return 2
    for app_id in argv[1:]:
        res = measure(app_id)
        if res.get("skipped"):
            print(f"{app_id}: skipped (verdict is not pass)")
            continue
        themes = res["themes"]
        assert isinstance(themes, dict)
        summary = {
            t: {k: v["hex"] for k, v in data["roles"].items()} for t, data in themes.items()
        }
        print(f"{app_id}: ptWidth {res['ptWidth']} default {res['defaultTheme']} {json.dumps(summary)}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
