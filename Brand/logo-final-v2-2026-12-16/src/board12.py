i=lambda n,st: f'<img src="out7/{n}.svg" style="{st}">'
open('board12.html','w').write(f'''<html><head><meta charset="utf-8"><style>body{{margin:0;background:#E9ECEF;font-family:Arial;width:1800px;padding:18px;box-sizing:border-box}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:14px}}.c{{background:#fff;border-radius:14px;height:330px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;position:relative}}.n{{background:#0D1B2A}}.w2{{grid-column:span 2;height:260px}}
.t{{position:absolute;top:14px;left:18px;font:700 19px Arial;color:#7f93a6}}.hdr{{background:#0D1B2A;width:90%;height:96px;border-radius:12px;display:flex;align-items:center;padding:0 24px;box-sizing:border-box}}.nav{{margin-left:auto;color:#c9d4de;font:15px Arial;display:flex;gap:20px;align-items:center}}.wa{{background:#25D366;color:#fff;border-radius:22px;padding:9px 16px;font-weight:700}}
.card{{width:380px;height:215px;background:#fff;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.18);display:flex;flex-direction:column;justify-content:center;padding:0 26px;box-sizing:border-box;gap:18px}}.cl{{font:12px Arial;color:#3E5A75}}
.sig{{width:520px;background:#fff;border:1px solid #e2e6ea;border-radius:8px;padding:18px;font:13px Arial;color:#333;display:flex;flex-direction:column;gap:12px}}</style></head><body><div class="g">
<div class="c n"><div class="t">Primary · on Midnight</div>{i("sen-primary-dark","width:84%")}</div>
<div class="c"><div class="t">Primary · on white</div>{i("sen-primary-light","width:84%")}</div>
<div class="c w2"><div class="t">Website header</div><div class="hdr">{i("sen-primary-dark","height:66px")}<div class="nav">Services<span>Insights</span><span class="wa">WhatsApp</span></div></div></div>
<div class="c" style="background:#EEF0F2"><div class="t">Business card</div><div class="card">{i("sen-primary-light","width:280px")}<div class="cl">Registered auditor No. 5727 · khsaif.com · +971 50 957 0963</div></div></div>
<div class="c"><div class="t">Email signature</div><div class="sig">Best regards,<br>Khaled{i("sen-primary-light","width:230px")}<span style="color:#3E5A75;font-size:12px">khsaif.com · +971 50 957 0963</span></div></div>
</div></body></html>''')
