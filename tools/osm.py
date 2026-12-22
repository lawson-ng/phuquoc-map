#!/usr/bin/env python3
"""Sinh data.js từ OpenStreetMap (© OpenStreetMap contributors, ODbL).
Cập nhật: curl -A phuquoc-map-build --data-urlencode data@tools/osm-query.ql https://overpass-api.de/api/interpreter -o tools/osm-raw.json
          python3 tools/osm.py && node tools/links.js
Chỉ giữ dữ liệu có thật: không sinh giá, điểm đánh giá, số điện thoại hay giờ mở cửa."""
import json, math, os, re
root = os.path.join(os.path.dirname(__file__), '..')
els = json.load(open(os.path.join(root, 'tools/osm-raw.json'), encoding='utf-8'))['elements']
CUR = json.load(open(os.path.join(root, 'tools/curated.json'), encoding='utf-8'))
KINDS = {  # khoá=giá trị OSM -> (danh mục, loại)
 'tourism=hotel': ('hotel', 'hotel'), 'tourism=guest_house': ('hotel', 'guesthouse'), 'tourism=hostel': ('hotel', 'hostel'), 'tourism=motel': ('hotel', 'motel'),
 'tourism=apartment': ('hotel', 'apartment'), 'tourism=chalet': ('hotel', 'bungalow'), 'tourism=camp_site': ('hotel', 'camp'), 'leisure=resort': ('hotel', 'resort'), 'leisure=beach_resort': ('hotel', 'resort'),
 'amenity=restaurant': ('food', 'restaurant'), 'amenity=fast_food': ('food', 'fastfood'), 'amenity=food_court': ('food', 'foodcourt'), 'amenity=marketplace': ('food', 'market'),
 'amenity=cafe': ('cafe', 'cafe'), 'amenity=bar': ('cafe', 'bar'), 'amenity=pub': ('cafe', 'bar'), 'amenity=ice_cream': ('cafe', 'icecream'),
 'tourism=attraction': ('fun', 'sight'), 'tourism=viewpoint': ('fun', 'viewpoint'), 'tourism=museum': ('fun', 'museum'), 'tourism=theme_park': ('fun', 'themepark'), 'tourism=zoo': ('fun', 'zoo'),
 'tourism=aquarium': ('fun', 'aquarium'), 'amenity=place_of_worship': ('fun', 'temple'), 'amenity=nightclub': ('fun', 'nightclub'), 'amenity=cinema': ('fun', 'cinema'),
 'leisure=water_park': ('fun', 'waterpark'), 'leisure=park': ('fun', 'park'), 'leisure=golf_course': ('fun', 'golf'), 'shop=massage': ('fun', 'massage'),
 'natural=beach': ('beach', 'beach'),
 'amenity=car_rental': ('rent', 'carrental'), 'amenity=motorcycle_rental': ('rent', 'motorental'), 'amenity=bicycle_rental': ('rent', 'bikerental'), 'shop=motorcycle_rental': ('rent', 'motorental'), 'shop=rental': ('rent', 'rental'),
 'amenity=hospital': ('util', 'hospital'), 'amenity=clinic': ('util', 'clinic'), 'amenity=pharmacy': ('util', 'pharmacy'), 'amenity=atm': ('util', 'atm'), 'amenity=bank': ('util', 'bank'),
 'amenity=bureau_de_change': ('util', 'exchange'), 'amenity=fuel': ('util', 'fuel'), 'amenity=police': ('util', 'police'), 'amenity=post_office': ('util', 'post'), 'amenity=ferry_terminal': ('util', 'ferry'),
 'amenity=bus_station': ('util', 'bus'), 'shop=supermarket': ('util', 'supermarket'), 'shop=convenience': ('util', 'convenience'), 'shop=mall': ('util', 'mall'), 'shop=travel_agency': ('util', 'travel'), 'aeroway=aerodrome': ('util', 'airport'),
}
def area(la, lo):
    if la < 10.07: return 'An Thới'
    if la > 10.27: return 'Bắc đảo'
    if lo > 104.015 and la > 10.13: return 'Hàm Ninh'
    if 10.195 <= la <= 10.24 and lo < 103.99: return 'Dương Đông'
    if la < 10.195: return 'Bãi Trường'
    return 'Dương Đông'
def pos(e):
    c = e.get('center', e); return round(c['lat'], 5), round(c['lon'], 5)
def dist(a, b): return math.hypot(a[0]-b[0], (a[1]-b[1])*0.985)*111200
def extra(t, p):
    ph = (t.get('phone') or t.get('contact:phone') or '').split(';')[0].strip()
    if re.fullmatch(r'\+?[0-9 ().-]{8,20}', ph): p['phone'] = ph
    hr = t.get('opening_hours', '').strip()
    if hr and len(hr) <= 60: p['hours'] = hr
    web = (t.get('website') or t.get('contact:website') or '').split(';')[0].strip()
    if web and not re.match(r'[a-z]+:', web): web = 'http://' + web
    if re.fullmatch(r'https?://[^\s"<>\']{4,200}', web): p['web'] = web
def street(t):
    return ' '.join(x for x in (t.get('addr:housenumber'), t.get('addr:street')) if x)
byosm = {e['type'][0]+str(e['id']): e for e in els}
out, used, seen = [], set(), []
for c in CUR:
    e = byosm.get(c.pop('osm', None) or '')
    if e:
        c['lat'], c['lon'] = pos(e); used.add(e['type'][0]+str(e['id'])); extra(e['tags'], c)
    c['cur'] = 1; out.append(c); seen.append((c['name'].lower(), (c['lat'], c['lon'])))
for e in els:
    oid = e['type'][0]+str(e['id']); t = e['tags']
    if oid in used: continue
    k = next((x+'='+t[x] for x in ('tourism', 'amenity', 'natural', 'leisure', 'shop', 'aeroway') if x in t and x+'='+t[x] in KINDS), None)
    name = re.sub(r'\s+', ' ', t.get('name', '')).strip()
    if not k or len(name) < 3 or len(name) > 70: continue
    ll = pos(e)
    if any(n == name.lower() and dist(ll, q) < 250 for n, q in seen): continue
    cat, sub = KINDS[k]; a = area(*ll); s = street(t)
    p = {'id': 'o'+oid, 'cat': cat, 'sub': sub, 'name': name, 'addr': (s+', ' if s else '')+a, 'area': a, 'lat': ll[0], 'lon': ll[1]}
    extra(t, p); out.append(p); seen.append((name.lower(), ll))
with open(os.path.join(root, 'data.js'), 'w', encoding='utf-8') as f:
    f.write('/* Sinh bởi tools/osm.py - đừng sửa tay. Địa điểm © OpenStreetMap contributors (ODbL). */\nwindow.PLACES=')
    json.dump(out, f, ensure_ascii=False, separators=(',', ':')); f.write(';\n')
import collections
print(len(out), dict(collections.Counter(p['cat'] for p in out)), 'phone', sum('phone' in p for p in out), 'hours', sum('hours' in p for p in out), 'web', sum('web' in p for p in out))
