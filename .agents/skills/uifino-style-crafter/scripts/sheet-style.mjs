#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const slugs = process.argv.slice(2).filter((a) => !a.startsWith("-"));
if (slugs.length === 0) {
  console.error("Usage: node sheet-style.mjs <slug> [slug2 ...]");
  process.exit(1);
}

const pyCode = `
import os, sys
from PIL import Image, ImageDraw, ImageOps

slugs = sys.argv[1:]
for slug in slugs:
    in_dir = os.path.abspath(os.path.join(".tmp", "style-review", slug))
    if not os.path.isdir(in_dir):
        print(f"[SKIP] Missing {in_dir}", file=sys.stderr)
        continue

    def build_grid(out_name, items, cols, cell_w, cell_h):
        rows = (len(items) + cols - 1) // cols
        pad = 24
        label_h = 34
        W = pad + cols * (cell_w + pad)
        H = pad + rows * (cell_h + label_h + pad)
        canvas = Image.new("RGB", (W, H), (15, 17, 21))
        draw = ImageDraw.Draw(canvas)
        for idx, (title, fname) in enumerate(items):
            r, c = divmod(idx, cols)
            x = pad + c * (cell_w + pad)
            y = pad + r * (cell_h + label_h + pad)
            draw.text((x + 4, y + 6), f"{slug}  |  {title}", fill=(226, 232, 240))
            fp = os.path.join(in_dir, fname)
            if os.path.exists(fp):
                im = Image.open(fp).convert("RGB")
                im = ImageOps.contain(im, (cell_w, cell_h))
                canvas.paste(im, (x + (cell_w - im.width) // 2, y + label_h + (cell_h - im.height) // 2))
        out_path = os.path.join(in_dir, out_name)
        canvas.save(out_path, quality=90)
        print(f"[SHEET] {out_path}")

    build_grid(
        "sheet-showcase.jpg",
        [
            ("01 Dark 3-Col", "01-dark-3col.png"),
            ("02 Light 3-Col", "02-light-3col.png"),
            ("03 Dark Full-Width", "03-dark-focus.png"),
            ("04 Light Full-Width", "04-light-focus.png"),
            ("05 Showcase Lower", "05-showcase-lower.png"),
            ("09 EN + Radius 16px", "09-en-radius16.png"),
        ],
        cols=2,
        cell_w=960,
        cell_h=640,
    )
    build_grid(
        "sheet-specimen.jpg",
        [
            ("06 Specimen Light Top", "06-specimen-light-top.png"),
            ("07 Specimen Light Bottom", "07-specimen-light-bottom.png"),
            ("08 Specimen Dark Bottom", "08-specimen-dark-bottom.png"),
            ("10 /zh/styles Card Wall", "10-styles-list.png"),
        ],
        cols=2,
        cell_w=960,
        cell_h=720,
    )
`;

execFileSync("python3", ["-c", pyCode, ...slugs], { stdio: "inherit" });
