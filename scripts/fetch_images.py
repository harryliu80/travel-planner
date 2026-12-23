#!/usr/bin/env python3
"""从 Wikipedia PageImages API 抓取目的地与景点缩略图，存入 assets/img/，生成 data/images.json 清单。
图片来自 Wikipedia/Wikimedia Commons（自由版权，CC 协议）。
单线程限速 + 429 退避重试，避免被限流。
"""
import json, os, re, sys, time, urllib.request, urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)
UA = {"User-Agent": "travel-planner-static-site/1.0 (personal static website builder)"}
DELAY = 0.15  # 请求间隔秒

# 词条配图是地图、卫星图等不适合做封面的：改用同目的地的景点图（None 表示不放封面）
HERO_OVERRIDES = {
    "maldives": 1, "greece": 2, "tanzania": 4, "qinghai": 1, "ejina": 4,
    "jilin-ski": 2, "dubai": 4, "cebu": 1, "weizhou": None,
}
# 地图、路牌类景点缩略图，改显示占位
SIGHT_SKIP = {"greece": ["0", "3"], "tanzania": ["0"], "yili": ["2"]}


def apply_overrides(manifest):
    for did, idx in HERO_OVERRIDES.items():
        path = None if idx is None else manifest["sights"].get(did, {}).get(str(idx))
        if path:
            manifest["hero"][did] = path
        else:
            manifest["hero"].pop(did, None)
    for did, keys in SIGHT_SKIP.items():
        for k in keys:
            manifest["sights"].get(did, {}).pop(k, None)

def http_get(url, timeout=30):
    """GET with 429 backoff retry."""
    for attempt in range(5):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 429:
                wait = 5 * (attempt + 1)
                print(f"  429, wait {wait}s …", file=sys.stderr)
                time.sleep(wait)
                continue
            raise
    raise RuntimeError("too many 429s")

def thumb_url(title, size=640):
    """title 形如 'en:Machu Picchu' / 'zh:莫高窟'，返回指定宽度缩略图 URL 或 None"""
    if not title:
        return None
    lang, _, name = title.partition(":")
    api = (f"https://{lang}.wikipedia.org/w/api.php?action=query&format=json"
           f"&prop=pageimages%7Cpageprops&piprop=thumbnail&pithumbsize={size}"
           f"&ppprop=disambiguation&redirects=1&titles={urllib.parse.quote(name)}")
    try:
        j = json.loads(http_get(api, timeout=15))
        pages = j.get("query", {}).get("pages", {})
        for _, p in pages.items():
            if "pageprops" in p and "disambiguation" in p["pageprops"]:
                return None
            t = p.get("thumbnail", {}).get("source")
            if t:
                return t
        return None
    except Exception as e:
        print(f"  miss [{title}]: {e}", file=sys.stderr)
        return None

def ext_of(url):
    m = re.search(r"\.(jpg|jpeg|png|webp)(?:$|\?)", url, re.I)
    return ("." + m.group(1).lower()) if m else ".jpg"

def main():
    sights = json.loads(Path("data/sights.json").read_text(encoding="utf-8"))
    (ROOT / "assets/img/hero").mkdir(parents=True, exist_ok=True)
    (ROOT / "assets/img/sights").mkdir(parents=True, exist_ok=True)

    manifest = {"hero": {}, "sights": {}}
    jobs = []
    for did, entry in sights.items():
        jobs.append(("hero", did, None, entry.get("hero")))
        for i, s in enumerate(entry.get("s", [])):
            if s.get("w"):
                jobs.append(("sight", did, i, s["w"]))

    done = 0
    for kind, did, idx, title in jobs:
        done += 1
        url = thumb_url(title)
        time.sleep(DELAY)
        if not url:
            continue
        if kind == "hero":
            dest = ROOT / f"assets/img/hero/{did}{ext_of(url)}"
        else:
            dest = ROOT / f"assets/img/sights/{did}_{idx}{ext_of(url)}"
        ok = dest.exists()
        if not ok:
            try:
                data = http_get(url)
                if len(data) >= 2000:
                    dest.write_bytes(data)
                    ok = True
                time.sleep(DELAY)
            except Exception as e:
                print(f"  dl fail {dest.name}: {e}", file=sys.stderr)
        if ok:
            if kind == "hero":
                manifest["hero"][did] = str(dest.relative_to(ROOT))
            else:
                manifest["sights"].setdefault(did, {})[str(idx)] = str(dest.relative_to(ROOT))
        if done % 50 == 0:
            print(f"  progress {done}/{len(jobs)}")

    apply_overrides(manifest)
    Path("data/images.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=0), encoding="utf-8")
    n_hero = len(manifest["hero"])
    n_sight = sum(len(v) for v in manifest["sights"].values())
    print(f"done: {n_hero}/{len(sights)} hero images, {n_sight} sight images, {len(jobs)} jobs total")

if __name__ == "__main__":
    main()
