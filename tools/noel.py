#!/usr/bin/env python3
"""Sinh style-noel.css từ style.css (đổi tông cam đất sang đỏ). Chạy lại sau khi sửa style.css."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
css = (root / 'style.css').read_text(encoding='utf-8')
HEX = dict(p.split(':') for p in '''B9552D:BC4C58 3A1F15:2F5D4E F9EEEA:F7E6E7 F7E8E3:F3DEDF EDDCD6:E6F0EA D45B2B:BC4C58 914527:477C68 864025:8F3F49 FCE6DF:FFF0D6 FEF8F5:FFFAF5 FCE7E0:F9E1E2 F6F0EE:FFFBF6 E8DCD7:EFE8E0 F2E7E3:F3ECE4 6C4637:56665F 553C32:44514F 6C544A:6B7478 C89783:D9AE68 EADFDB:EEE8DF'''.split())
RGB = {'185,85,45': '188,76,88', '58,31,21': '40,70,60', '50,21,10': '16,48,40', '55,24,11': '20,52,44'}
def red(t):
    for a, b in HEX.items(): t = re.sub('#' + a, '#' + b, t, flags=re.I)
    for a, b in RGB.items(): t = t.replace('rgba(' + a, 'rgba(' + b)
    return t
# giữ nguyên chấm "vị trí của bạn" màu xanh theo quy ước bản đồ
out = '\n'.join(l if l.startswith(('.me{', '.me:')) else red(l) for l in css.split('\n'))
out += '''
/* Noel: bảng màu dịu (đỏ dâu nhạt + xanh thông + kem) */
:root{--ink:#303B40}
.hero .hshade{background:linear-gradient(180deg,rgba(16,48,40,.62) 0%,rgba(16,48,40,.14) 46%,rgba(16,48,40,0) 70%,rgba(16,48,40,.3) 100%)}
.hsheet{border-top:3px solid #D9AE68}
#snow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:40}
'''
(root / 'style-noel.css').write_text('/* TỰ SINH bởi tools/noel.py – đừng sửa tay */\n' + out, encoding='utf-8')
