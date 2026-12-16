#!/usr/bin/env python3
"""Poster + pixel stats for the aesthetic batch browser check.
Usage: python3 tools/aesthetic-picks/posters.py <check-dir> <thumbnails-dir>
Writes <thumbnails-dir>/aesthetic--<slug>.webp (680x440, from the first screenshot) and prints JSON stats per entry."""
import json, sys, os
from PIL import Image, ImageChops, ImageStat
check, thumbs = sys.argv[1], sys.argv[2]
res = json.load(open(os.path.join(check, 'results.json')))
out = {}
for x in res:
    slug = x['id'].replace(':', '-')
    a = Image.open(os.path.join(check, slug + '-a.png')).convert('RGB')
    b = Image.open(os.path.join(check, slug + '-b.png')).convert('RGB')
    if a.size != (680, 440):
        a = a.resize((680, 440))
    name = 'aesthetic--' + slug + '.webp'
    a.save(os.path.join(thumbs, name), 'WEBP', quality=82, method=6)
    out[x['id']] = {
        'poster': 'thumbnails/' + name,
        'posterStddev': round(sum(ImageStat.Stat(a).stddev) / 3, 2),
        'interactionPixelDiff': round(sum(ImageStat.Stat(ImageChops.difference(a, b.resize(a.size))).mean) / 3, 2),
    }
print(json.dumps(out))
