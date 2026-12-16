V=[('8a','Refined: cyan ring, gold bars close it'),('8b','One accent: gold ring and bars'),('8c','Clock cues: 3 and 9 ticks added'),('8s','Small-size cut (heavier, for 16-48 px)')]
i=lambda n,h:f'<img src="out5/{n}.svg" style="height:{h}px">'
rows=''.join(f'''<div class="c"><div class="t">{k} · {d}</div><div class="r"><div class="d">{i(k+"-dark",220)}</div><div class="l">{i(k+"-light",220)}</div>
<div class="s">{i(k+"-dark",64)}{i(k+"-dark",32)}{i(k+"-dark",16)}</div>
<div class="h"><div class="hb">{i(k+"-dark",54)}<span>SAIF EL NASR</span><em>Services · <b>WhatsApp</b></em></div></div>
<div class="a">{i(k+"-dark",120)}</div></div></div>''' for k,d in V)
open('board5.html','w').write(f'''<html><head><meta charset="utf-8"><style>body{{margin:0;background:#E9ECEF;font-family:Arial;width:1800px;padding:16px;box-sizing:border-box}}
.c{{background:#fff;border-radius:14px;padding:14px;margin-bottom:14px}}.t{{font:700 22px Arial;color:#0D1B2A;margin-bottom:10px}}
.r{{display:grid;grid-template-columns:1fr 1fr .6fr 1.6fr .8fr;gap:10px;height:250px}}.r>div{{border-radius:10px;display:flex;align-items:center;justify-content:center}}
.d,.s,.hb{{background:#0D1B2A}}.l{{background:#F7F8FA;border:1px solid #e2e6ea}}.s{{flex-direction:column;gap:12px}}
.hb{{width:92%;height:90px;border-radius:10px;display:flex;align-items:center;gap:12px;padding:0 16px;box-sizing:border-box}}.hb span{{color:#fff;font:700 22px Arial;letter-spacing:1px}}.hb em{{margin-left:auto;color:#c9d4de;font:normal 13px Arial}}.hb b{{color:#25D366}}
.a{{background:#0D1B2A;border-radius:50%!important;width:180px;height:180px;margin:auto}}</style></head><body>{rows}</body></html>''')
