#!/usr/bin/env python3
"""Static quality checks for the portfolio site (HTML, local links/assets, XML/SVG)."""

from html.parser import HTMLParser
from pathlib import Path
import sys
import xml.etree.ElementTree as ET


ROOT = Path(__file__).resolve().parents[2]
VOID_ELEMENTS = {
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
}


class SiteHTMLValidator(HTMLParser):
    def __init__(self, path: Path) -> None:
        super().__init__(convert_charrefs=True)
        self.path = path
        self.errors: list[str] = []
        self.ids: dict[str, int] = {}
        self.local_refs: list[str] = []
        self.stack: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = dict(attrs)
        if tag not in VOID_ELEMENTS and tag != "svg" and "svg" not in self.stack:
            self.stack.append(tag)
        elif tag == "svg":
            self.stack.append(tag)

        el_id = attr_map.get("id")
        if el_id:
            self.ids[el_id] = self.ids.get(el_id, 0) + 1

        if tag in ("script", "link", "img", "a"):
            ref = attr_map.get("src") or attr_map.get("href")
            if ref and not ref.startswith(("http://", "https://", "#", "mailto:", "tel:", "data:", "javascript:")):
                clean = ref.split("?", 1)[0].split("#", 1)[0]
                if clean and clean != "./":
                    self.local_refs.append(clean)

    def handle_endtag(self, tag: str) -> None:
        if tag in VOID_ELEMENTS:
            return
        if "svg" in self.stack and tag != "svg":
            return
        if not self.stack:
            self.errors.append(f"{self.path.name}: unexpected closing tag </{tag}>")
            return
        if self.stack[-1] == tag:
            self.stack.pop()
        else:
            self.errors.append(f"{self.path.name}: mismatched closing tag </{tag}> (expected </{self.stack[-1]}>)")


def validate_html_file(path: Path) -> list[str]:
    content = path.read_text(encoding="utf-8")
    validator = SiteHTMLValidator(path)
    validator.feed(content)
    validator.close()

    errors = list(validator.errors)
    if validator.stack:
        errors.append(f"{path.name}: unclosed tags {validator.stack}")

    dupes = sorted(k for k, count in validator.ids.items() if count > 1)
    if dupes:
        errors.append(f"{path.name}: duplicate id(s): {', '.join(dupes)}")

    for ref in validator.local_refs:
        target = (path.parent / ref).resolve()
        if not target.exists():
            errors.append(f"{path.name}: missing local asset/link '{ref}'")

    return errors


def validate_xml_files() -> list[str]:
    errors: list[str] = []
    candidates = list(ROOT.glob("*.xml")) + list((ROOT / "assets").glob("*.svg"))
    for xml_path in candidates:
        try:
            ET.parse(xml_path)
        except ET.ParseError as exc:
            errors.append(f"{xml_path.relative_to(ROOT)}: XML parse error: {exc}")
    return errors


def main() -> int:
    html_files = sorted(ROOT.glob("*.html"))
    if not html_files:
        print("ERROR: no HTML files found at repository root.", file=sys.stderr)
        return 1

    all_errors: list[str] = []
    for html_file in html_files:
        all_errors.extend(validate_html_file(html_file))

    all_errors.extend(validate_xml_files())

    if all_errors:
        for err in all_errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1

    print(f"OK: validated {len(html_files)} HTML file(s), local links/assets, and XML/SVG files.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
