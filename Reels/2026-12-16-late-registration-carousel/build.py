L='../../Brand/logo-final-v2-2026-12-16'
import os,sys
VIDEO=len(sys.argv)>1
logo=open(f'{L}/sen-primary-dark.svg').read().replace('<svg ','<svg style="height:64px;width:auto;display:block" ')
mark=open(f'{L}/sen-mark-dark.svg').read().replace(' width="512" height="512"','').replace('<svg ','<svg style="height:220px;width:auto;display:block" ')
N=6
def frame(i,body,cta=False):
    dots=''.join(f'<span class="d{" on" if k==i else ""}"></span>' for k in range(1,N+1))
    nxt='' if (cta or VIDEO) else '<div class="swipe">Swipe &rarr;</div>'
    return f'<section class="s" id="s{i}"><div class="top">{logo}<div class="num">{i}/{N}</div></div><div class="body">{body}</div><div class="foot"><div class="dots">{dots}</div>{nxt}</div></section>'
S=[]
S.append(frame(1,'''<div class="kick">UAE Corporate Tax</div><div class="huge"><span class="cur">AED</span>10,000</div>
<div class="h">for registering late.</div><div class="sub">But you may not have to pay it.</div>'''))
S.append(frame(2,'''<div class="kick">Who it applies to</div><div class="h">Every UAE company that must register for Corporate Tax.</div>
<div class="card"><div class="lab">Company set up on or after 1 March 2024</div><div class="val">Register within <b>3 months</b> of incorporation</div></div>
<div class="note">Older companies had their own FTA deadlines in 2024.</div>
<div class="src">FTA Decision No. 3 of 2024</div>'''))
S.append(frame(3,'''<div class="kick">The penalty</div><div class="h">Miss the deadline and the FTA charges a fixed</div><div class="big">AED 10,000</div>
<div class="sub">It applies whether or not any tax is due.</div>
<div class="src">Cabinet Decision No. 75 of 2023, as amended by Cabinet Decision No. 10 of 2024</div>'''))
S.append(frame(4,'''<div class="kick">The waiver</div><div class="h">The FTA waives it if you file your first tax return within <span class="em">7 months</span> of the end of your first tax period.</div>
<div class="list"><div>&#10003;&nbsp; Exempt persons: the annual declaration counts</div><div>&#10003;&nbsp; Already paid? It is refunded or credited</div></div>
<div class="src">FTA, Waiver of Penalties (tax.gov.ae)</div>'''))
S.append(frame(5,'''<div class="kick">Example</div><div class="h">Your first tax period ends 31 December 2026.</div>
<div class="tl"><div class="row"><span class="dot"></span><div><div class="dt">31 Dec 2026</div><div class="lb">First tax period ends</div></div></div>
<div class="row"><span class="dot gold"></span><div><div class="dt g">31 Jul 2027</div><div class="lb">Last day to file and get the waiver</div></div></div></div>
<div class="note">The normal deadline is 9 months. The waiver needs 7.</div>'''))
S.append(frame(6,f'''<div class="center">{mark}<div class="h c">Not sure where your company stands?</div>
<div class="sub c">Send me your licence date on WhatsApp.<br>I&rsquo;ll tell you what applies.</div>
<div class="wa">WhatsApp +971 50 957 0963</div><div class="cred">Registered auditor No. 5727 &middot; khsaif.com</div></div>''',cta=True))
css='''@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap');
body{margin:0;background:#222}.s{width:1080px;height:1350px;background:radial-gradient(circle at 85% 10%,rgba(30,74,110,.7),rgba(13,27,42,0) 45%),radial-gradient(circle at 10% 95%,rgba(26,58,88,.8),rgba(13,27,42,0) 45%),#0D1B2A;color:#fff;box-sizing:border-box;padding:70px 84px;display:flex;flex-direction:column;position:relative;overflow:hidden;font-family:'IBM Plex Sans',Arial}
.top{display:flex;justify-content:space-between;align-items:center}.num{font:500 26px 'Space Grotesk';color:#8FA3B8}
.body{flex:1;display:flex;flex-direction:column;justify-content:center;gap:34px}
.kick{font:700 28px 'Space Grotesk';letter-spacing:6px;text-transform:uppercase;color:#00C2FF}
.h{font:700 64px/1.15 'Space Grotesk'}.h.c,.sub.c{text-align:center}
.huge{font:700 250px/1 'Space Grotesk';color:#D9A441;letter-spacing:-6px;display:flex;align-items:flex-start;gap:16px}.cur{font-size:62px;letter-spacing:2px;margin-top:30px}
.big{font:700 150px/1 'Space Grotesk';color:#D9A441}
.sub{font:400 40px/1.4 'IBM Plex Sans';color:#C9D4DE}.note{font:400 32px/1.4 'IBM Plex Sans';color:#8FA3B8}
.src{font:400 26px/1.4 'IBM Plex Sans';color:#8FA3B8;border-left:4px solid #3E5A75;padding-left:18px}
.card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:24px;padding:36px 40px}.lab{font:500 30px 'IBM Plex Sans';color:#8FA3B8;margin-bottom:12px}.val{font:500 48px/1.25 'Space Grotesk'}.val b{color:#D9A441}
.em{color:#D9A441}.list{display:flex;flex-direction:column;gap:18px;font:500 38px/1.35 'IBM Plex Sans';color:#E6ECF1}
.tl{display:flex;flex-direction:column;gap:46px;border-left:4px solid #3E5A75;margin-left:14px;padding-left:44px}.row{display:flex;gap:26px;align-items:flex-start;position:relative}
.dot{position:absolute;left:-62px;top:16px;width:32px;height:32px;border-radius:50%;background:#0D1B2A;border:4px solid #8FA3B8;box-sizing:border-box}.dot.gold{background:#D9A441;border-color:#D9A441}
.dt{font:700 60px 'Space Grotesk'}.dt.g{color:#D9A441}.lb{font:400 34px 'IBM Plex Sans';color:#C9D4DE;margin-top:6px}
.foot{display:flex;justify-content:space-between;align-items:center}.dots{display:flex;gap:12px}.d{width:14px;height:14px;border-radius:7px;background:#3E5A75}.d.on{width:44px;background:#fff}
.swipe{font:500 30px 'Space Grotesk';color:#C9D4DE}
.center{display:flex;flex-direction:column;align-items:center;gap:34px}.wa{background:#25D366;color:#fff;font:700 40px 'Space Grotesk';border-radius:60px;padding:26px 54px}.cred{font:500 30px 'IBM Plex Sans';color:#8FA3B8}'''
open('carousel-video.html' if VIDEO else 'carousel.html','w').write(f'<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head><body>{"".join(S)}</body></html>')
