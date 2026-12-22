#!/usr/bin/env python3
"""Sinh style-noel.css từ style.css (đổi tông xanh sang đỏ). Chạy lại sau khi sửa style.css."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
css = (root / 'style.css').read_text(encoding='utf-8')
HEX = dict(p.split(':') for p in '''1D4ED8:C8102E 10233F:4A0F18 E8EEFB:FDE8E8 E0E9FA:FADCDC D3DEF0:F0D6D6
2563EB:C8102E 1C7FA8:9B1B2C 1C5FA8:9B1B2C 1A3E9C:8E0B20 DCE7FF:FFE3C2 F4F8FF:FFF5F5 DCE8FF:FFD9DC EDF1F7:FBF3F0
D5DEEA:EFD9D6 E1E8F4:F3DEDB 33507A:7A2A35 31425F:53303A 4A5B78:78555B 8AA4D6:D99AA0 D9E1EC:EBD9D9'''.split())
RGB = {'29,78,216': '200,16,46', '16,35,63': '70,10,20', '5,25,55': '60,4,12', '6,28,60': '70,6,16'}
def red(t):
    for a, b in HEX.items(): t = re.sub('#' + a, '#' + b, t, flags=re.I)
    for a, b in RGB.items(): t = t.replace('rgba(' + a, 'rgba(' + b)
    return t
# giữ nguyên chấm "vị trí của bạn" màu xanh theo quy ước bản đồ
out = '\n'.join(l if l.startswith('.me') else red(l) for l in css.split('\n'))
out += '''
/* Noel */
.hero .hshade{background:linear-gradient(180deg,rgba(110,4,22,.72) 0%,rgba(150,10,35,.25) 46%,rgba(150,10,35,.06) 70%,rgba(110,4,22,.45) 100%)}
.hsheet{border-top:3px solid #C8102E}
#snow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:40}
'''
(root / 'style-noel.css').write_text('/* TỰ SINH bởi tools/noel.py – đừng sửa tay */\n' + out, encoding='utf-8')
