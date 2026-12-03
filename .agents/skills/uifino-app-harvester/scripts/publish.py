#!/usr/bin/env python3
"""Publish an app's final screens into the site: resized images under public/ and a generated screens.ts.

Usage: python publish.py <id> [<id> ...]
Entry id on the site is "<id>-app".
"""

from __future__ import annotations

import json
import shutil
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[4]
WORK = ROOT / ".local" / "app-catalog"
SKILL = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public" / "catalog" / "apps"
REGISTRY = ROOT / "src" / "registry" / "catalog" / "apps"

SCREEN_WIDTH = 750
ICON_SIZE = 192
SOURCE_NAMES = {"store": "store-screenshot", "video": "store-preview-video"}


def export_name(entry_id: str) -> str:
    parts = entry_id.split("-")
    return parts[0] + "".join(p[:1].upper() + p[1:] for p in parts[1:]) + "Screens"


def ts_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def publish(app_id: str) -> str:
    base = WORK / app_id
    manifest = json.loads((base / "final" / "manifest.json").read_text(encoding="utf-8"))
    if manifest.get("verdict") != "pass":
        return f"{app_id}: not published (verdict {manifest.get('verdict')})"
    store = json.loads((base / "store.json").read_text(encoding="utf-8"))
    entry_id = f"{app_id}-app"

    out_dir = PUBLIC / entry_id
    screens_dir = out_dir / "screens"
    if out_dir.exists():
        shutil.rmtree(out_dir)
    screens_dir.mkdir(parents=True)

    with Image.open(base / "icon.png") as icon:
        icon.convert("RGB").resize((ICON_SIZE, ICON_SIZE), Image.Resampling.LANCZOS).save(out_dir / "icon.png", optimize=True)

    rows: list[str] = []
    cover_id = ""
    for sc in manifest["screens"]:
        name = Path(sc["file"]).stem
        with Image.open(base / sc["file"]) as im:
            img = im.convert("RGB")
            if img.width > SCREEN_WIDTH:
                img = img.resize((SCREEN_WIDTH, round(img.height * SCREEN_WIDTH / img.width)), Image.Resampling.LANCZOS)
            img.save(screens_dir / f"{name}.jpg", quality=86, subsampling=0, optimize=True)
            width, height = img.size
        if sc["cand"] == manifest["cover"]:
            cover_id = name
        rows.append(
            "    {\n"
            f"      id: {ts_string(name)},\n"
            f"      type: {ts_string(sc['type'])},\n"
            f"      titleZh: {ts_string(sc['titleZh'])},\n"
            f"      titleEn: {ts_string(sc['titleEn'])},\n"
            f"      img: {ts_string(f'/catalog/apps/{entry_id}/screens/{name}.jpg')},\n"
            f"      width: {width},\n"
            f"      height: {height},\n"
            f"      theme: {ts_string(sc['theme'])},\n"
            f"      partial: {'true' if sc['partial'] else 'false'},\n"
            f"      source: {ts_string(SOURCE_NAMES[sc['source']])}\n"
            "    }"
        )

    reg_dir = REGISTRY / entry_id
    reg_dir.mkdir(parents=True, exist_ok=True)
    body = (
        'import type { CatalogAppScreenSet } from "@/core/design-md";\n\n'
        f"export const {export_name(entry_id)}: CatalogAppScreenSet = {{\n"
        f"  capturedAt: {ts_string(store['fetchedAt'][:10])},\n"
        f"  storeUrl: {ts_string(store['storeUrl'])},\n"
        f"  developer: {ts_string(store['seller'])},\n"
        f"  coverScreenId: {ts_string(cover_id)},\n"
        "  screens: [\n" + ",\n".join(rows) + "\n  ]\n"
        "};\n"
    )
    with open(reg_dir / "screens.ts", "w", encoding="utf-8", newline="\n") as fh:
        fh.write(body)
    return f"{app_id}: published {len(rows)} screens as {entry_id} ({export_name(entry_id)})"


def main(argv: list[str]) -> int:
    if len(argv) < 2:
        print(__doc__)
        return 2
    for app_id in argv[1:]:
        print(publish(app_id))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
