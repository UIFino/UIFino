#!/usr/bin/env python3
"""
UIFino v3 Retina HD Image Stitcher & 4:4:4 Chroma-Sharp JPEG Encoder

Eliminates:
  - Chromium Skia 16,384px texture wrap-around on tall 2x Retina pages
  - Fractional 0.75x canvas text smearing on 3:4 covers (uses exact 2:1 Lanczos from 2880x3840 -> 1440x1920)
  - 4:2:0 JPEG chroma subsampling blur on colored UI text & 1px hairlines (uses subsampling=0 4:4:4)

Subcommands:
  python stitch-hd.py cover  <in_png> <out_jpg> [--quality 94]
  python stitch-hd.py encode <in_png> <out_jpg> [--quality 93]
  python stitch-hd.py stitch <out_jpg> <tile1.png> [tile2.png ...] [--quality 92] [--target-height <px>]
"""

import json
import sys
from pathlib import Path
from PIL import Image

Image.MAX_IMAGE_PIXELS = 400_000_000


def parse_flag(args: list[str], name: str, default: int) -> int:
    if name in args:
        idx = args.index(name)
        if idx + 1 < len(args):
            return int(args[idx + 1])
    return default


def strip_flags(args: list[str]) -> list[str]:
    out: list[str] = []
    i = 0
    while i < len(args):
        if args[i].startswith("--"):
            i += 2
            continue
        out.append(args[i])
        i += 1
    return out


def save_sharp_jpeg(img: Image.Image, out_path: Path, quality: int) -> dict:
    rgb = img.convert("RGB")
    out_path.parent.mkdir(parents=True, exist_ok=True)
    # JPEG max dimension is 65,500px; cap safely if an extreme page exceeds 48,000px
    if rgb.height > 48000:
        rgb = rgb.crop((0, 0, rgb.width, 48000))
    rgb.save(
        out_path,
        format="JPEG",
        quality=quality,
        subsampling=0,  # 4:4:4 full chroma — zero colored text smearing!
        optimize=True,
        progressive=True,
    )
    return {
        "path": str(out_path),
        "width": rgb.width,
        "height": rgb.height,
        "bytes": out_path.stat().st_size,
    }


def cmd_cover(args: list[str]) -> None:
    quality = parse_flag(args, "--quality", 94)
    pos = strip_flags(args)
    if len(pos) < 2:
        raise SystemExit("Usage: stitch-hd.py cover <in_png> <out_jpg> [--quality 94]")
    src_path, out_path = Path(pos[0]), Path(pos[1])
    with Image.open(src_path) as im:
        # Exact 2:1 supersampled Lanczos downscale from 2880x3840 -> 1440x1920 (exact 3:4)
        resized = im.convert("RGB").resize((1440, 1920), Image.Resampling.LANCZOS)
        meta = save_sharp_jpeg(resized, out_path, quality)
    print(json.dumps(meta))


def cmd_encode(args: list[str]) -> None:
    quality = parse_flag(args, "--quality", 93)
    pos = strip_flags(args)
    if len(pos) < 2:
        raise SystemExit("Usage: stitch-hd.py encode <in_png> <out_jpg> [--quality 93]")
    src_path, out_path = Path(pos[0]), Path(pos[1])
    with Image.open(src_path) as im:
        meta = save_sharp_jpeg(im, out_path, quality)
    print(json.dumps(meta))


def cmd_stitch(args: list[str]) -> None:
    quality = parse_flag(args, "--quality", 92)
    target_height = parse_flag(args, "--target-height", 0)
    pos = strip_flags(args)
    if len(pos) < 2:
        raise SystemExit("Usage: stitch-hd.py stitch <out_jpg> <tile1.png> [tile2.png ...] [--quality 92]")
    out_path = Path(pos[0])
    tile_paths = [Path(p) for p in pos[1:]]

    tiles: list[Image.Image] = []
    try:
        for tp in tile_paths:
            im = Image.open(tp).convert("RGB")
            tiles.append(im)
        width = tiles[0].width
        total_h = sum(t.height for t in tiles)
        if target_height > 0:
            total_h = min(total_h, target_height)
        canvas = Image.new("RGB", (width, total_h))
        y = 0
        for t in tiles:
            if y >= total_h:
                break
            rem = total_h - y
            if t.height > rem:
                canvas.paste(t.crop((0, 0, width, rem)), (0, y))
                y += rem
            else:
                canvas.paste(t, (0, y))
                y += t.height
        meta = save_sharp_jpeg(canvas, out_path, quality)
        print(json.dumps(meta))
    finally:
        for t in tiles:
            t.close()


def main() -> None:
    if len(sys.argv) < 2:
        raise SystemExit("Usage: stitch-hd.py <cover|encode|stitch> ...")
    cmd = sys.argv[1]
    rest = sys.argv[2:]
    if cmd == "cover":
        cmd_cover(rest)
    elif cmd == "encode":
        cmd_encode(rest)
    elif cmd == "stitch":
        cmd_stitch(rest)
    else:
        raise SystemExit(f"Unknown subcommand: {cmd}")


if __name__ == "__main__":
    main()
