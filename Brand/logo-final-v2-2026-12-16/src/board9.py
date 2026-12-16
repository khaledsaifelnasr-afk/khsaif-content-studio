i=lambda n,st: f'<img src="out7/{n}.svg" style="{st}">'
hdr=lambda inner: f'<div class="hdr">{inner}<div class="nav">Services<span>Insights</span><span class="wa">WhatsApp</span></div></div>'
html=f'''<html><head><meta charset="utf-8"><style>body{{margin:0;background:#E9ECEF;font-family:Arial;width:1800px;padding:18px;box-sizing:border-box}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:14px}}.c{{background:#fff;border-radius:14px;height:330px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;position:relative}}
.n{{background:#0D1B2A}}.t{{position:absolute;top:14px;left:18px;font:700 20px Arial;color:#7f93a6}}.w2{{grid-column:span 2;height:420px}}
.hdr{{background:#0D1B2A;width:90%;height:92px;border-radius:12px;display:flex;align-items:center;padding:0 24px;box-sizing:border-box}}.nav{{margin-left:auto;color:#c9d4de;font:15px Arial;display:flex;gap:20px;align-items:center}}.wa{{background:#25D366;color:#fff;border-radius:22px;padding:9px 16px;font-weight:700}}
.ph{{width:360px;height:70px;background:#0D1B2A;border-radius:10px;display:flex;align-items:center;padding:0 14px;box-sizing:border-box}}.ph .m{{margin-left:auto;width:22px;height:14px;border-top:2px solid #fff;border-bottom:2px solid #fff;position:relative}}</style></head><body><div class="g">
<div class="c n"><div class="t">D · Mix (B + A)</div>{i("sen-mix-dark","width:90%")}</div>
<div class="c"><div class="t">D · on white</div>{i("sen-mix-light","width:90%")}</div>
<div class="c w2"><div class="t">Website header: B vs D, and B on mobile</div>{hdr(i("sen-name-dark","height:56px"))}{hdr(i("sen-mix-dark","height:60px"))}<div class="ph">{i("sen-name-dark","height:42px")}<div class="m"></div></div></div>
</div></body></html>'''
open('board9.html','w').write(html)
