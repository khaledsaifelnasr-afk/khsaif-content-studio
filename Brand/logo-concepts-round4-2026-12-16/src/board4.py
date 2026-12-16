D=[('1','SEN + ₿-style bars','الحروف الثلاثة، والـS عليها شرطتين فوق وتحت زي البيتكوين'),
('2','One through-line','شرطة ذهب واحدة بتعدي الـS وتكمل خط تحت E N'),
('3','Auditor seal','ختم مدقق: دايرة، الاسم والرقم 5727 حواليها، و$S في النص'),
('4','Gold coin, S cut out','عملة ذهب والـS محفورة فيها'),
('5','Balance line','الـS فوق خطين محاسبيين (الـdouble underline بتاع الإجمالي)'),
('6','Full name wordmark','SAIF EL NASR كاملة، والـS الأولى بس هي اللي عليها الشرطتين'),
('7','Bilingual S + سيف','الـS بالشرطتين جنب "سيف" بالعربي'),
('8','Clock, bars close the ring','دايرة الساعة مقطوعة فوق وتحت، والشرطتين هما 12 و6')]
def img(n,k,h): return f'<img src="out4/{n}-{k}.svg" style="height:{h}px">'
cells=''
for n,en,ar in D:
    if n=='7':
        big=lambda k,c: f'<div style="display:flex;align-items:center;gap:18px">{img("7s",k,110)}<span style="font:700 88px PlexAr;color:{c};line-height:1">سيف</span></div>'
        dk,lt=big('dark','#fff'),big('light','#0D1B2A'); sm=lambda s:img('7s','dark',s)
    else:
        dk,lt=img(n,'dark',170),img(n,'light',170); sm=lambda s,n=n:img(n,'dark',s)
    cells+=f'''<div class="c"><div class="t"><b>{n}</b> {en}<div class="ar">{ar}</div></div>
<div class="row"><div class="d">{dk}</div><div class="l">{lt}</div><div class="s">{sm(32)}{sm(16)}<span>32 / 16 px</span></div></div></div>'''
html=f'''<html><head><meta charset="utf-8"><style>@font-face{{font-family:PlexAr;src:url(dl/PlexArabic-Bold.ttf)}}
body{{margin:0;background:#E9ECEF;font-family:Arial;width:1800px;padding:16px;box-sizing:border-box}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:16px}}.c{{background:#fff;border-radius:14px;padding:14px}}
.t{{font-size:22px;color:#0D1B2A;margin-bottom:10px}}.ar{{font:16px PlexAr;color:#3E5A75;direction:rtl;text-align:right}}
.row{{display:grid;grid-template-columns:1.4fr 1.4fr .5fr;gap:10px;height:230px}}
.d,.l,.s{{border-radius:10px;display:flex;align-items:center;justify-content:center;overflow:hidden}}.d,.s{{background:#0D1B2A}}.l{{background:#F7F8FA;border:1px solid #e2e6ea}}
.d img,.l img{{max-width:92%;object-fit:contain}}.s{{flex-direction:column;gap:10px}}.s img{{max-width:90%;object-fit:contain}}.s span{{color:#7f93a6;font-size:12px}}</style></head>
<body><div class="g">{cells}</div></body></html>'''
open('board4.html','w').write(html)
