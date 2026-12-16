i=lambda n,st: f'<img src="out7/{n}.svg" style="{st}">'
opts=[('1','B · اللوجو + الاسم','الهيدر في الموقع (كمبيوتر وموبايل)','sen-name'),
('2','D · الميكس','الكارت، العروض، توقيع الإيميل','sen-mix'),
('3','C · اللوجو لوحده','إنستجرام، واتساب، أيقونة الموقع','sen-mark'),
('4','A · فوق بعض','صورة الغلاف، البوستات المربعة','sen-stacked')]
rows=''.join(f'''<div class="r"><div class="lab"><b>{n}</b><div class="t">{t}</div><div class="u">{u}</div></div>
<div class="d">{i(f+"-dark","max-height:190px;max-width:92%")}</div><div class="l">{i(f+"-light","max-height:190px;max-width:92%")}</div></div>''' for n,t,u,f in opts)
open('board11.html','w').write(f'''<html><head><meta charset="utf-8"><style>@font-face{{font-family:PlexAr;src:url(dl/PlexArabic-Bold.ttf)}}
body{{margin:0;background:#E9ECEF;width:1800px;padding:18px;box-sizing:border-box;font-family:PlexAr}}
h1{{font:700 30px PlexAr;color:#0D1B2A;direction:rtl;margin:4px 0 14px}}
.r{{display:grid;grid-template-columns:300px 1fr 1fr;gap:14px;margin-bottom:14px;height:240px}}.r>div{{border-radius:14px;display:flex;align-items:center;justify-content:center}}
.lab{{background:#fff;flex-direction:column;direction:rtl;gap:6px}}.lab b{{font:700 44px Arial;color:#D9A441}}.t{{font-size:22px;color:#0D1B2A}}.u{{font-size:15px;color:#3E5A75;text-align:center;padding:0 12px}}
.d{{background:#0D1B2A}}.l{{background:#fff}}</style></head><body><h1>اللوجو: النسخ النهائية للاختيار</h1>{rows}</body></html>''')
