i=lambda n,st: f'<img src="out7/{n}.svg" style="{st}">'
hdr=lambda inner: f'<div class="hdr">{inner}<div class="nav">الخدمات<span class="wa">WhatsApp</span></div></div>'
open('board10.html','w').write(f'''<html><head><meta charset="utf-8"><style>@font-face{{font-family:PlexAr;src:url(dl/PlexArabic-Bold.ttf)}}body{{margin:0;background:#E9ECEF;font-family:Arial;width:1800px;padding:18px;box-sizing:border-box}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:14px}}.c{{background:#fff;border-radius:14px;height:340px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;position:relative}}.n{{background:#0D1B2A}}.w2{{grid-column:span 2;height:300px}}
.t{{position:absolute;top:14px;left:18px;font:700 20px Arial;color:#7f93a6}}.hdr{{background:#0D1B2A;width:90%;height:96px;border-radius:12px;display:flex;align-items:center;padding:0 24px;box-sizing:border-box}}.nav{{margin-left:auto;color:#c9d4de;font:16px PlexAr;display:flex;gap:20px;align-items:center}}.wa{{background:#25D366;color:#fff;border-radius:22px;padding:9px 16px;font:700 15px Arial}}
.card{{width:380px;height:215px;background:#fff;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.18);display:flex;flex-direction:column;justify-content:center;padding:0 26px;box-sizing:border-box;gap:16px}}.cl{{font:12px Arial;color:#3E5A75}}</style></head><body><div class="g">
<div class="c n"><div class="t">E · Bilingual</div>{i("sen-bilingual-dark","width:80%")}</div>
<div class="c"><div class="t">E · on white</div>{i("sen-bilingual-light","width:80%")}</div>
<div class="c w2"><div class="t">Website header (Arabic site)</div>{hdr(i("sen-bilingual-dark","height:72px"))}</div>
<div class="c" style="background:#EEF0F2"><div class="t">Business card</div><div class="card">{i("sen-bilingual-light","width:260px")}<div class="cl">Registered auditor No. 5727 · khsaif.com · +971 50 957 0963</div></div></div>
<div class="c n"><div class="t">Small: name only is unreadable, use the mark</div><div style="display:flex;gap:30px;align-items:center">{i("sen-bilingual-dark","height:40px")}{i("sen-icon-tile","width:40px")}</div></div>
</div></body></html>''')
