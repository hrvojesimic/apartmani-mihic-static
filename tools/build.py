"""Lokalne provjere i priprema ZIP-a statičkog weba za pregled."""

import argparse
import csv
import sys
from pathlib import Path
from tempfile import NamedTemporaryFile
from zipfile import ZIP_DEFLATED, ZipFile


ROOT = Path(__file__).resolve().parents[1]


def check_inventory(root):
    images = root / "assets/images/original"
    with (root / "docs/inventar-slika.csv").open(encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream))
    expected = {row["Putanja"] for row in rows}
    actual = {file.relative_to(images).as_posix() for file in images.rglob("*") if file.is_file()}
    if not rows or len(expected) != len(rows) or expected != actual:
        raise ValueError("Popis slika i sadržaj arhive se razlikuju.")
    for row in rows:
        file = images / row["Putanja"]
        if file.stat().st_size != int(row["Bajtovi"]):
            raise ValueError(f"Veličina odstupa od inventara: {file}")
    print(f"Inventar provjeren: {len(rows)} datoteka.")


def build(root):
    index = root / "index.html"
    if not index.is_file() or not index.read_text(encoding="utf-8-sig").strip():
        raise ValueError("Za paket je potreban sadržajni index.html.")
    files = [index]
    for name in ("CNAME", "robots.txt", "sitemap.xml", ".nojekyll",
                 "index.hr.html", "index.de.html", "index.sl.html"):
        if (root / name).is_file():
            files.append(root / name)
    files.extend(f for f in (root / "assets/site").rglob("*") if f.is_file())
    output = root / "build"
    output.mkdir(exist_ok=True)
    with NamedTemporaryFile(dir=output, delete=False) as tmp:
        temporary = Path(tmp.name)
    try:
        with ZipFile(temporary, "w", ZIP_DEFLATED) as archive:
            for file in sorted(files):
                archive.write(file, file.relative_to(root))
        target = output / "apartmani-mihic.zip"
        temporary.replace(target)
        print(target)
    finally:
        temporary.unlink(missing_ok=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=("check", "build"))
    args = parser.parse_args()
    try:
        check_inventory(ROOT)
        if args.action == "build":
            build(ROOT)
    except (OSError, ValueError, KeyError) as error:
        sys.exit(str(error))
