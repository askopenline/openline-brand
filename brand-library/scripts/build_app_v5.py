"""Builds public/app-v5 (Openline 2.0 delivery) from a package folder.
usage: python3 scripts/build_app_v5.py <pkg-dir> <listing.json>"""
import json, os, re, shutil, sys
from pathlib import Path
from PIL import Image
pkg, listing = Path(sys.argv[1]), json.load(open(sys.argv[2]))
out = Path(__file__).resolve().parents[1] / 'public/app-v5'
if out.exists(): shutil.rmtree(out)
out.mkdir(parents=True)
def put(src, rel):
    d = out / rel; d.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(src, d)
    im = Image.open(d); w, h = im.size
    t = d.with_suffix('.thumb.webp'); th = im.convert('RGB'); th.thumbnail((640, 640)); th.save(t, 'WEBP', quality=78)
    return {'file': 'app-v5/' + rel, 'thumb': 'app-v5/' + str(Path(rel).with_suffix('.thumb.webp')), 'width': w, 'height': h, 'bytes': d.stat().st_size}
TITLES = {'explore-countries':'Explore countries','choose-plan-type':'Choose a plan type','pick-your-data':'Pick your data','pay-your-way':'Pay your way','activation-timing':'Activation timing','install-esim':'Install your eSIM','track-your-data':'Track your data','support-with-gary':'Support with Gary','home':'Home','explore':'Explore','cart-and-payment':'Cart and payment','after-paying':'After paying','my-esims':'My eSIMs','esim-details':'eSIM details','support':'Support'}
def title(n): return TITLES[re.sub(r'^\d+-', '', n)]
alts = [re.sub(r'^\d+\.\s*|\s*\(\d+\)$', '', l) for l in (pkg/'google/screenshots/screenshot-alt-text.md').read_text().splitlines() if re.match(r'^\d+\. ', l)]
def shots(store, folder, label, spec, kind):
    files = []
    for i, p in enumerate(sorted((pkg/store/'screenshots'/folder).glob('*.png'))):
        e = put(p, f'{store}/screenshots/{folder}/{p.name}'); e['name'] = p.name; e['title'] = title(p.stem)
        e['alt'] = alts[i] if kind == 'phone' and store == 'google' else ('Openline app on a tablet: ' if kind == 'tablet' else 'Openline app: ') + e['title'].lower() + '.'
        files.append(e)
    return {'id': 'screens-' + folder, 'title': label, 'spec': spec, 'dir': folder, 'files': files}
def gfx(store, rel, title_, req, spec, note=None, alt=None):
    f = [put(pkg/store/'graphics'/rel, f'{store}/graphics/{rel}')]
    if alt: f.append(put(pkg/store/'graphics'/alt, f'{store}/graphics/{alt}'))
    for x in f: x['name'] = Path(x['file']).name; x['alternate'] = 'alternates' in x['file']
    return {'id': Path(rel).stem, 'title': title_, 'requirement': req, 'spec': spec, 'note': note, 'files': f}
A, G = listing['apple'], listing['google']
data = {'version': '2.0', 'date': '21 December 2026',
 'apple': {'listing': {'name': A['name'], 'subtitle': A['subtitle'], 'promotional': A['promotional'], 'keywords': A['keywords'], 'description': A['description'], 'whatsNew': A['whatsNew']},
  'graphics': [
   gfx('apple', 'app-icon-1024.png', 'App icon', 'Required', '1024 x 1024 px, PNG, no transparency.'),
   gfx('apple', 'universal.png', 'Product page graphic (Header and Search)', 'Optional', '5244 x 2950 px. One file serves both the Header and Search slots.', 'Header and Search slots both accept 5244 x 2950.', 'alternates/universal-light.png'),
   gfx('apple', 'header.png', 'Header, web and marketing copy', 'Optional', '3840 x 1646 px.', None, 'alternates/header-light.png'),
   gfx('apple', 'search.png', 'Search, web and marketing copy', 'Optional', '3840 x 2560 px.', None, 'alternates/search-light.png'),
   gfx('apple', 'search-1920.png', 'Search, smaller copy', 'Optional', '1920 x 1280 px.', None, 'alternates/search-1920-light.png')],
  'shotsets': [
   shots('apple', 'iphone-6.9in-1320x2868', 'iPhone 6.9-inch', '1320 x 2868 px. Up to 10 per size, 8 delivered.', 'phone'),
   shots('apple', 'iphone-6.3in-1206x2622', 'iPhone 6.3-inch', '1206 x 2622 px. Required. 8 delivered.', 'phone'),
   shots('apple', 'ipad-13in-landscape-2752x2064', 'iPad 13-inch, landscape', '2752 x 2064 px. Required when iPadOS is supported. Use either orientation per slot, not both.', 'tablet'),
   shots('apple', 'ipad-13in-portrait-2064x2752', 'iPad 13-inch, portrait', '2064 x 2752 px. Alternative to landscape for the same 13-inch slot.', 'tablet')]},
 'google': {'listing': {'name': G['name'], 'shortDescription': G['shortDescription'], 'description': G['description'], 'whatsNew': G['whatsNew']},
  'graphics': [
   gfx('google', 'app-icon-512.png', 'App icon', 'Required', '512 x 512 px, 32-bit PNG with alpha.'),
   gfx('google', 'feature-graphic-1024x500.png', 'Feature graphic', 'Required', '1024 x 500 px, PNG or JPEG.', None, 'alternates/feature-graphic-light-1024x500.png')],
  'shotsets': [
   shots('google', 'phone-1080x2340', 'Phone', '1080 x 2340 px. 2 to 8 allowed, 8 delivered.', 'phone'),
   shots('google', 'tablet-7in-and-10in-2560x1440', 'Tablet, 7-inch and 10-inch', '2560 x 1440 px landscape. At least 4 per tablet size. One set serves both slots.', 'tablet')]}}
json.dump(data, open(out/'delivery.json', 'w'), indent=1)
print(sum(f.stat().st_size for f in out.rglob('*') if f.is_file())//1000000, 'MB')
