i=lambda n,st: f'<img src="out7/{n}.svg" style="{st}">'
html=f'''<html><head><meta charset="utf-8"><style>body{{margin:0;background:#E9ECEF;font-family:Arial;width:1800px;padding:18px;box-sizing:border-box}}
.g{{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}}.c{{background:#fff;border-radius:14px;height:420px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;position:relative}}
.n{{background:#0D1B2A}}.t{{position:absolute;top:14px;left:18px;font:700 20px Arial;color:#7f93a6}}
.hdr{{background:#0D1B2A;width:94%;height:92px;border-radius:12px;display:flex;align-items:center;padding:0 22px;box-sizing:border-box}}.nav{{margin-left:auto;color:#c9d4de;font:15px Arial;display:flex;gap:20px;align-items:center}}.wa{{background:#25D366;color:#fff;border-radius:22px;padding:9px 16px;font-weight:700}}</style></head><body><div class="g">
<div class="c n"><div class="t">A · Stacked</div>{i("sen-stacked-dark","height:330px")}</div>
<div class="c"><div class="t">A · Stacked, on white</div>{i("sen-stacked-light","height:330px")}</div>
<div class="c"><div class="t">Headers without EN</div><div class="hdr">{i("sen-mark-dark","height:70px")}<div class="nav">Services<span class="wa">WhatsApp</span></div></div><div class="hdr">{i("sen-name-dark","height:58px")}<div class="nav">Services<span class="wa">WhatsApp</span></div></div><div class="hdr">{i("sen-lockup-dark","height:62px")}<div class="nav">Services<span class="wa">WhatsApp</span></div></div></div>
<div class="c n"><div class="t">B · Mark + name only</div>{i("sen-name-dark","width:88%")}</div>
<div class="c"><div class="t">B · on white</div>{i("sen-name-light","width:88%")}</div>
<div class="c n"><div class="t">C · Mark alone</div>{i("sen-mark-dark","height:300px")}</div>
</div></body></html>'''
open('board8.html','w').write(html)
