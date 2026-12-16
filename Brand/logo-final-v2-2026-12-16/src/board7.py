import re
r=lambda n: open(f'out7/{n}.svg').read()
i=lambda n,st: f'<img src="out7/{n}.svg" style="{st}">'
def foil(svg):
    svg=svg.replace('fill="#fff"','fill="url(#f)"').replace('stroke="#fff"','stroke="url(#f)"')
    return svg.replace('>','><defs><linearGradient id="f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3D58C"/><stop offset=".5" stop-color="#C9963A"/><stop offset="1" stop-color="#F0CF7E"/></linearGradient></defs>',1)
html=f'''<html><head><meta charset="utf-8"><style>@font-face{{font-family:PlexAr;src:url(dl/PlexArabic-Bold.ttf)}}@font-face{{font-family:SG;src:url(dl/SpaceGrotesk-Bold.ttf)}}
body{{margin:0;background:#E9ECEF;font-family:Arial;width:1800px;padding:18px;box-sizing:border-box}}
h1{{font:700 30px SG;color:#0D1B2A;margin:4px 0 14px}}.g{{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}}
.c{{background:#fff;border-radius:14px;height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;overflow:hidden;position:relative}}
.cap{{position:absolute;bottom:10px;font:13px Arial;color:#7f93a6}}.n{{background:#0D1B2A}}.w2{{grid-column:span 2}}
.hdr{{background:#0D1B2A;width:94%;height:96px;border-radius:12px;display:flex;align-items:center;padding:0 22px;box-sizing:border-box}}
.nav{{margin-left:auto;color:#c9d4de;font:15px Arial;display:flex;gap:22px;align-items:center}}.wa{{background:#25D366;color:#fff;border-radius:22px;padding:9px 16px;font-weight:700}}
.av{{width:170px;height:170px;border-radius:50%;overflow:hidden}}.av img{{width:100%}}
.tab{{background:#DEE1E6;border-radius:10px 10px 0 0;padding:8px 14px;display:flex;gap:8px;align-items:center;font:13px Arial;width:220px}}
.card{{width:350px;height:200px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.18);display:flex;flex-direction:column;justify-content:center;padding:0 26px;box-sizing:border-box;gap:14px}}
.cl{{font:12px Arial;color:#3E5A75}}.phone{{width:170px;height:290px;background:#0D1B2A;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}}
.phone .t{{color:#fff;font:700 13px SG}}.phone .u{{color:#00C2FF;font:12px SG}}</style></head><body>
<h1>SEN final mark · direction 8</h1><div class="g">
<div class="c n">{i("sen-mark-dark","height:230px")}<div class="cap">Primary mark on Midnight</div></div>
<div class="c">{i("sen-mark-light","height:230px")}<div class="cap">On white (ring in Steel for contrast)</div></div>
<div class="c n w2">{i("sen-lockup-dark","width:80%")}<div class="cap">Full lockup</div></div>
<div class="c w2"><div class="hdr">{i("sen-wordmark-dark","height:52px")}<div class="nav">Services<span>Insights</span><span class="wa">WhatsApp</span></div></div><div class="hdr">{i("sen-lockup-dark","height:58px")}<div class="nav">Services<span class="wa">WhatsApp</span></div></div><div class="cap">Website header: SEN wordmark or full lockup</div></div>
<div class="c"><div class="av">{i("sen-icon-square","width:100%")}</div><div class="cap">Instagram and WhatsApp avatar</div></div>
<div class="c"><div class="tab">{i("sen-icon-tile","width:16px")}khsaif.com</div><div style="display:flex;gap:16px;align-items:end">{i("sen-icon-tile","width:64px")}{i("sen-icon-tile","width:32px")}{i("sen-icon-tile","width:16px")}</div><div class="cap">Browser tab and app icon, 64 / 32 / 16 px</div></div>
<div class="c" style="background:#EEF0F2">{'<div class="card" style="background:#fff">'+i("sen-lockup-light","width:270px")+'<div class="cl">Registered auditor No. 5727 · khsaif.com · +971 50 957 0963</div></div>'}<div class="cap">Business card, front</div></div>
<div class="c" style="background:#EEF0F2"><div class="card" style="background:#0D1B2A;align-items:center">{foil(r("sen-mark-monoRev")).replace("<svg ","<svg style='height:130px' ")}</div><div class="cap">Business card back, gold foil</div></div>
<div class="c"><div class="phone">{i("sen-mark-dark","height:110px")}<div class="t">SAIF EL NASR</div><div class="u">khsaif.com</div></div><div class="cap">Reel end card</div></div>
<div class="c"><div style="display:flex;gap:18px">{i("sen-mark-mono","height:120px")}<div style="background:#000;padding:10px;border-radius:8px">{i("sen-mark-monoRev","height:100px")}</div></div><div class="cap">One colour: stamp, fax, engraving</div></div>
</div></body></html>'''
open('board7.html','w').write(html)
