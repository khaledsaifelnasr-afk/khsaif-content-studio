V=[('8b','Base (from round 5)','الأساس من الجولة اللي فاتت'),('v1','Tilted 14° (Bitcoin lesson)','مايلة 14 درجة زي البيتكوين: حركة وطاقة'),
('v2','Solid gold coin','عملة دهب مصمتة والرسمة كحلي'),('v3','Coin + tilt','عملة + ميل: الأقرب للبيتكوين'),
('v4','Coin edge ring','حلقة رفيعة برا زي حافة العملة'),('v5','Bars run through','الشرطتين بيعدوا الحرف كله'),
('v6','One gap at 12','فتحة واحدة عند 12: "الموعد النهائي"'),('v7','Half gold, half cyan','نص دهب (فلوس) ونص سماوي (وقت)')]
i=lambda n,h:f'<img src="out6/{n}.svg" style="height:{h}px">'
cells=''.join(f'''<div class="c"><div class="t"><b>{k}</b> {en}<div class="ar">{ar}</div></div><div class="r"><div class="d">{i(k+"-dark",190)}</div><div class="l">{i(k+"-light",190)}</div><div class="s">{i(k+"-dark",48)}{i(k+"-dark",32)}{i(k+"-dark",16)}</div></div></div>''' for k,en,ar in V)
cells+=f'''<div class="c w"><div class="t"><b>v8</b> SEN lockup: the mark is the S<div class="ar">اللوجو نفسه بيبقى حرف الـS في كلمة SEN</div></div><div class="r2"><div class="d">{i("v8-dark",150)}</div><div class="l">{i("v8-light",150)}</div></div></div>'''
open('board6.html','w').write(f'''<html><head><meta charset="utf-8"><style>@font-face{{font-family:PlexAr;src:url(dl/PlexArabic-Bold.ttf)}}body{{margin:0;background:#E9ECEF;font-family:Arial;width:1800px;padding:16px;box-sizing:border-box}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:14px}}.c{{background:#fff;border-radius:14px;padding:14px}}.w{{grid-column:1/3}}.t{{font-size:21px;color:#0D1B2A;margin-bottom:8px}}.ar{{font:15px PlexAr;color:#3E5A75;direction:rtl;text-align:right}}
.r{{display:grid;grid-template-columns:1fr 1fr .45fr;gap:10px;height:220px}}.r2{{display:grid;grid-template-columns:1fr 1fr;gap:10px;height:220px}}.r>div,.r2>div{{border-radius:10px;display:flex;align-items:center;justify-content:center;overflow:hidden}}
.d,.s{{background:#0D1B2A}}.l{{background:#F7F8FA;border:1px solid #e2e6ea}}.s{{flex-direction:column;gap:10px}}.d img,.l img{{max-width:92%}}</style></head><body><div class="g">{cells}</div></body></html>''')
