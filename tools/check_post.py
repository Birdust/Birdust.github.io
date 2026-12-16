#!/usr/bin/env python3
"""글 지침(WRITING_GUIDE.md) 위반을 찾는다.

사용: python3 tools/check_post.py content/posts/a.md [content/posts/b.md ...]

본문에서 찾는 것: 따옴표 / 쉼표 / 가운뎃점 / 천 단위 쉼표 / 다른 편 예고 문장
글이 쓰는 SVG 그림에서 찾는 것: 따옴표 / 쉼표 / 가운뎃점
코드 블록 / 인라인 코드 / 머리말의 문법 부분 / 링크 주소는 건너뛴다.
위반이 있으면 종료 코드 1.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
QUOTES = re.compile(r"[\"“”‘’']")
COMMA = re.compile(r"[,，]")
MIDDOT = re.compile(r"[·・]")
THOUSANDS = re.compile(r"\d,\d{3}")
FORWARD = re.compile(r"\d편에서\s*(다시|직접|자세히)|다음 편에서|뒤에서 다시")
BOLD_BREAK = re.compile(r"[)\]\.!?:]\*\*[가-힣A-Za-z0-9]")  # 굵게를 닫는 ** 앞이 문장부호이고 뒤에 글자가 붙으면 굵게가 안 된다
CTID = re.compile(r"\(\d+,\d+\)")  # 행 위치 표기 (페이지,칸). PostgreSQL ctid 형식이라 쉼표를 그대로 둔다


def strip_inline(line: str) -> str:
    line = CTID.sub("", line)
    line = re.sub(r"`[^`]*`", "", line)
    line = re.sub(r"\]\([^)]*\)", "]", line)
    line = re.sub(r"<[^>]+>", "", line)
    return line


def check_markdown(path: Path):
    issues = []
    lines = path.read_text(encoding="utf-8").split("\n")
    in_fm = in_code = False
    for no, line in enumerate(lines, 1):
        if no == 1 and line.strip() == "---":
            in_fm = True
            continue
        if in_fm:
            if line.strip() == "---":
                in_fm = False
                continue
            m = re.match(r"(title|description):\s*\"(.*)\"\s*$", line)
            if m:
                text = m.group(2)
                for name, rx in (("쉼표", COMMA), ("가운뎃점", MIDDOT)):
                    if rx.search(text):
                        issues.append((no, f"머리말 {m.group(1)}에 {name}", line))
            continue
        if line.lstrip().startswith("```"):
            in_code = not in_code
            continue
        if in_code:
            continue
        text = strip_inline(line)
        for name, rx in (("따옴표", QUOTES), ("쉼표", COMMA), ("가운뎃점", MIDDOT), ("천 단위 쉼표", THOUSANDS)):
            if rx.search(text):
                issues.append((no, name, line))
        if BOLD_BREAK.search(line):
            issues.append((no, "굵게 깨짐 (닫는 ** 앞 문장부호 + 뒤 글자)", line))
        if FORWARD.search(text):
            issues.append((no, "다른 편 예고", line))
    return issues


def svg_paths(md: Path):
    text = md.read_text(encoding="utf-8")
    for src in re.findall(r"!\[[^\]]*\]\(([^)\s]+\.svg)\)", text):
        p = ROOT / "static" / src.lstrip("/") if src.startswith("/") else md.parent / src
        if p.exists():
            yield p


def check_svg(path: Path):
    issues = []
    body = re.sub(r"<metadata>.*?</metadata>", "", path.read_text(encoding="utf-8"), flags=re.S)
    for t in re.findall(r"<text[^>]*>(.*?)</text>", body, flags=re.S):
        t = CTID.sub("", t)
        for name, rx in (("따옴표", QUOTES), ("쉼표", COMMA), ("가운뎃점", MIDDOT)):
            if rx.search(t):
                issues.append((0, f"그림 글자에 {name}", t.strip()))
    return issues


def main(args):
    if not args:
        print(__doc__)
        return 2
    total = 0
    seen_svg = set()
    for a in args:
        md = Path(a)
        found = check_markdown(md)
        for svg in svg_paths(md):
            if svg not in seen_svg:
                seen_svg.add(svg)
                found += [(0, f"{svg.name}: {n}", l) for _, n, l in check_svg(svg)]
        print(f"== {md} : {len(found)}건")
        for no, name, line in found:
            where = f"{no}행" if no else "그림"
            print(f"  [{where}] {name}: {line.strip()[:100]}")
        total += len(found)
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
