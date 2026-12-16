import re
r=lambda n: open(f'out2/{n}.svg').read()
def foil(svg):
    svg=svg.replace('fill="#000"','fill="#0D1B2A"').replace('<rect x=', '<rect data-bg x=',1)
    svg=re.sub(r'fill="#fff"','fill="url(#f)"',svg); svg=svg.replace('stroke="#fff"','stroke="url(#f)"')
    return svg.replace('>','><defs><linearGradient id="f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3D58C"/><stop offset=".5" stop-color="#C9963A"/><stop offset="1" stop-color="#F0CF7E"/></linearGradient></defs>',1)
OPTS=[('T','On time: S inside the clock ring',True),('M','Money: S with currency bars (₿-style)',False),('H','Both in one gesture: the clock\'s 12 and 6 ticks become the S bars',True)]
def header(k,lock):
    logo = f'<img src="out2/{k}-mark-dark.svg" style="height:44px">' + (f'<img src="out2/name-dark.svg" style="height:40px;margin-left:10px">' if lock else '') if k!='M' else '<img src="out2/M-word-dark.svg" style="height:44px">'
    return f'<div class="hdr">{logo}<span class="nav">Services · <b>WhatsApp</b></span></div>'
def avatar(k): return f'<div class="av"><img src="out2/{k}-mark-dark.svg"></div><div class="cap">Instagram avatar</div>'
def tab(k): return f'<div class="tab"><img src="out2/{k}-mark-dark.svg" width="16"><span>khsaif.com</span></div><div class="favs"><img src="out2/{k}-mark-dark.svg" width="32"><img src="out2/{k}-mark-dark.svg" width="16"></div><div class="cap">Browser tab, 32 and 16 px</div>'
def card(k,lock):
    if k=='M': inner='<img src="out2/M-word-light.svg" style="height:40px">'
    else: inner=f'<img src="out2/{k}-mark-light.svg" style="height:58px"><img src="out2/name-light.svg" style="height:26px;margin-left:6px">'
    return f'<div class="card">{inner}<div class="cl">Registered auditor No. 5727 · khsaif.com</div></div><div class="cap">Business card</div>'
def mono(k): return f'<div class="tiles"><img src="out2/{k}-mark-mono.svg"><img src="out2/{k}-mark-monoRev.svg"></div><div class="cap">One colour, positive and reversed</div>'
def gold(k): return f'<div class="gold">{foil(r(k+"-mark-monoRev"))}</div><div class="cap">Gold foil on navy</div>'
def far(k): return f'<div class="far"><img src="out2/{k}-mark-dark.svg" width="22"><img src="out2/{k}-mark-dark.svg" width="60" style="filter:blur(3px)"></div><div class="cap">Far away and squint test</div>'
rows=''
for k,title,lock in OPTS:
    hero = r(f'{k}-word-dark') if k=='M' else r(f'{k}-mark-dark')
    rows+=f'''<div class="row"><div class="ttl">{k} · {title}</div><div class="grid">
<div class="cell hero">{hero}</div><div class="cell">{header(k,lock)}<div class="cap">Website header</div></div><div class="cell">{avatar(k)}</div><div class="cell">{tab(k)}</div>
<div class="cell">{card(k,lock)}</div><div class="cell">{mono(k)}</div><div class="cell">{gold(k)}</div><div class="cell">{far(k)}</div></div></div>'''
css='''body{margin:0;background:#E9ECEF;font-family:Arial,sans-serif;width:1900px}.row{padding:18px 18px 6px}.ttl{font:700 26px Arial;color:#0D1B2A;margin:4px 0 12px}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.cell{background:#fff;border-radius:14px;height:250px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;overflow:hidden}
.hero{background:#0D1B2A}.hero svg{height:210px;width:auto;max-width:90%}.cap{font:13px Arial;color:#7f93a6}
.hdr{background:#0D1B2A;width:92%;height:84px;border-radius:10px;display:flex;align-items:center;padding:0 18px;box-sizing:border-box}.nav{margin-left:auto;padding-left:16px;white-space:nowrap;font-size:12px!important;color:#c9d4de;font:14px Arial}.nav b{color:#25D366}
.av{width:150px;height:150px;border-radius:50%;overflow:hidden;border:3px solid #ddd}.av img{width:100%}
.tab{display:flex;gap:8px;align-items:center;background:#dfe3e8;padding:8px 14px;border-radius:10px 10px 0 0;font:13px Arial}.favs{display:flex;gap:16px;align-items:end}
.card{width:88%;height:150px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.18);border-radius:8px;display:flex;flex-wrap:wrap;align-items:center;padding:20px;box-sizing:border-box}.cl{width:100%;font:12px Arial;color:#3E5A75}
.tiles{display:flex;gap:14px}.tiles img{width:150px;border:1px solid #ddd}.gold{background:#0D1B2A;width:92%;height:200px;display:flex;align-items:center;justify-content:center}.gold svg{height:180px;width:auto}
.far{display:flex;gap:40px;align-items:center}'''
open('board2.html','w').write(f'<html><head><style>{css}</style></head><body>{rows}</body></html>')
