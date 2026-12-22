#!/usr/bin/env python3
"""Sinh style-noel.css từ style.css (đổi tông xanh sang đỏ). Chạy lại sau khi sửa style.css."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
css = (root / 'style.css').read_text(encoding='utf-8')
HEX = dict(p.split(':') for p in '''1D4ED8:BC4C58 10233F:2F5D4E E8EEFB:F7E6E7 E0E9FA:F3DEDF D3DEF0:E6F0EA
2563EB:BC4C58 1C7FA8:477C68 1C5FA8:477C68 1A3E9C:8F3F49 DCE7FF:FFF0D6 F4F8FF:FFFAF5 DCE8FF:F9E1E2 EDF1F7:FFFBF6
D5DEEA:EFE8E0 E1E8F4:F3ECE4 33507A:56665F 31425F:44514F 4A5B78:6B7478 8AA4D6:D9AE68 D9E1EC:EEE8DF'''.split())
RGB = {'29,78,216': '188,76,88', '16,35,63': '40,70,60', '5,25,55': '16,48,40', '6,28,60': '20,52,44'}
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
