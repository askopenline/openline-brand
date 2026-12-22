"""Writes public/review/index.html (visual sign-off page) from public/app-v5/delivery.json."""
import json
from pathlib import Path
root = Path(__file__).resolve().parents[1]
D = json.load(open(root/'public/app-v5/delivery.json'))
V = '?v=5-4-1'
HUB = 'https://openline-anims.fly.dev/delivery/'
def slim(f, key): return {'k': key + '/' + f['name'], 't': f.get('title') or f['name'], 'src': '/' + f['file'] + V, 'th': '/' + f['thumb'] + V, 'w': f['width'], 'h': f['height']}
def pick(store, i): return D[store]['shotsets'][i]
sets = []
def add(sid, label, store, i, source):
    s = pick(store, i)
    sets.append({'id': sid, 'label': label, 'spec': f"{s['files'][0]['width']} x {s['files'][0]['height']}, {len(s['files'])} images", 'source': HUB + source, 'files': [slim(f, sid) for f in s['files']]})
add('iphone69', 'iPhone 6.9', 'apple', 0, 'glass-app')
add('iphone63', 'iPhone 6.3', 'apple', 1, 'glass-app')
add('duo-open', 'Duo open', 'apple', 2, 'glass-app/tablet')
add('duo-closed', 'Duo closed', 'apple', 3, 'glass-app')
add('ipad-land', 'iPad landscape', 'apple', 4, 'glass-app/tablet')
add('ipad-port', 'iPad portrait', 'apple', 5, 'glass-app/tablet')
add('android', 'Android phone', 'google', 0, 'android-app')
add('android-tab', 'Android tablet', 'google', 1, 'android-app/tablet')
g = []
for store in ('apple', 'google'):
    for a in D[store]['graphics']:
        for f in a['files']:
            if not f['alternate'] and 'icon' not in f['name']:
                x = slim(f, 'graphics'); x['t'] = ('App Store: ' if store == 'apple' else 'Google Play: ') + a['title']; g.append(x)
sets.append({'id': 'graphics', 'label': 'Graphics', 'spec': f'{len(g)} images', 'source': None, 'files': g})
page = (root/'scripts/review.template.html').read_text().replace('__SETS__', json.dumps(sets)).replace('__V__', V)
(root/'public/review/index.html').write_text(page)
print(sum(len(s['files']) for s in sets), 'images')
