"""扫描 data/*.js 里的汉字，生成 data/pinyin.js（汉字 → 无声调拼音）。

用法：python scripts/gen_pinyin.py
依赖：pip install pypinyin
注意：pinyin.js 是生成物，不要手改；数据里新增汉字后重跑一次。
"""
import glob
import json
import os
import re

from pypinyin import lazy_pinyin

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
CJK = re.compile(r"[\u4e00-\u9fff]")


def main():
    chars = set()
    for path in sorted(glob.glob(os.path.join(DATA, "*.js"))):
        if os.path.basename(path) == "pinyin.js":
            continue
        with open(path, encoding="utf-8") as f:
            chars.update(CJK.findall(f.read()))

    mapping = {}
    for ch in sorted(chars):
        py = lazy_pinyin(ch)
        if py and py[0]:
            mapping[ch] = py[0].lower()

    out = os.path.join(DATA, "pinyin.js")
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write("/* 自动生成：汉字 → 无声调拼音。来源 scripts/gen_pinyin.py，请勿手改；新增汉字后重跑脚本。 */\n")
        f.write("window.PINYIN = ")
        f.write(json.dumps(mapping, ensure_ascii=False, sort_keys=True))
        f.write(";\n")
    print(f"pinyin.js: {len(mapping)} chars")


if __name__ == "__main__":
    main()
