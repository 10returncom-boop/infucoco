# -*- coding: utf-8 -*-
"""
把站內以「/」開頭的絕對路徑改成相對路徑，讓純靜態（file:// 雙擊）也能正常顯示。
- 依每個檔案所在深度自動補 ../
- 目錄結尾的連結（/ai-prompt-atlas/）改指 index.html
- 不碰 https:// 與 // 開頭的外部網址、不碰 meta 內的 canonical / og:url
執行：python convert_paths.py [--check]
"""
import os, re, sys, io

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SKIP_DIRS = {"_backup", "_存檔", "_shots", ".git", "node_modules", ".wrangler"}

ATTR = re.compile(r'\b(href|src|poster|data-src|data-bg|action|srcset|data-srcset)="/(?!/)([^"]*)"')
CSSURL = re.compile(r"url\((['\"]?)/(?!/)([^'\")]+)\1\)")


def dir_pages():
    for base, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for fn in files:
            if fn.lower().endswith((".html", ".htm")):
                yield os.path.join(base, fn)


def rel_fix(val, prefix):
    # 目錄 → index.html
    if val == "":
        return prefix + "index.html"
    if val.endswith("/"):
        return prefix + val + "index.html"
    return prefix + val


def convert(text, prefix):
    out = ATTR.sub(lambda m: '%s="%s"' % (m.group(1), rel_fix(m.group(2), prefix)), text)
    out = CSSURL.sub(lambda m: "url(%s%s%s)" % (m.group(1), prefix + m.group(2), m.group(1)), out)
    return out


BARE = re.compile(r'\bhref="([^"]+)"')


def fix_bare(text, base_dir):
    """把依賴伺服器省略副檔名的相對連結，補成 xxx.html 或 dir/index.html"""
    def repl(m):
        val = m.group(1)
        if not val or val.startswith(("#", "/", "mailto:", "tel:", "http", "//", "javascript:", "data:")):
            return m.group(0)
        if "'+" in val or "${" in val or "%" in val and not val.startswith("%"):
            pass
        m2 = re.match(r'^([^?#]*)([?#].*)?$', val)
        path, tail = m2.group(1), m2.group(2) or ""
        if not path or "'+" in path or "${" in path:
            return m.group(0)
        if path.endswith("/"):
            if os.path.isfile(os.path.join(base_dir, path, "index.html")):
                return 'href="%sindex.html%s"' % (path, tail)
            return m.group(0)
        last = path.split("/")[-1]
        if "." in last:                      # 已有副檔名
            return m.group(0)
        if os.path.isfile(os.path.join(base_dir, path + ".html")):
            return 'href="%s.html%s"' % (path, tail)
        if os.path.isfile(os.path.join(base_dir, path, "index.html")):
            return 'href="%s/index.html%s"' % (path, tail)
        return m.group(0)
    return BARE.sub(repl, text)


if __name__ == "__main__":
    check = "--check" in sys.argv
    changed = 0
    scanned = 0
    for path in dir_pages():
        rel = os.path.relpath(path, ROOT)
        depth = len(os.path.dirname(rel).split(os.sep)) if os.path.dirname(rel) else 0
        prefix = "../" * depth
        with io.open(path, "r", encoding="utf-8", errors="ignore") as f:
            text = f.read()
        scanned += 1
        new = convert(text, prefix)
        new = fix_bare(new, os.path.dirname(path))
        if new != text:
            changed += 1
            if not check:
                with io.open(path, "w", encoding="utf-8", newline="") as f:
                    f.write(new)
    print("%s：掃描 %d 個 HTML，%s %d 個" % ("檢查" if check else "轉換", scanned, "需轉換" if check else "已轉換", changed))

