// Round 4: 8 free directions, drawn in code (no AI credits).
const [,, toolsDir, fontPath, outDir] = process.argv;
const opentype = require(toolsDir + '/node_modules/opentype.js');
const fs = require('fs');
const font = opentype.loadSync(fontPath);
const C = {mid:'#0D1B2A', gold:'#D9A441', white:'#FFFFFF', cyan:'#00C2FF', steel:'#3E5A75'};
const SZ=200, g=(ch,x=0,y=0,sz=SZ)=>{const p=font.getPath(ch,x,y,sz);return {d:p.toPathData(2),bb:p.getBoundingBox(),adv:font.charToGlyph(ch).advanceWidth*sz/font.unitsPerEm};};
const I=g('I').bb, stem=I.x2-I.x1, S=g('S'), sb=S.bb, capH=sb.y2-sb.y1, mid=(sb.y1+sb.y2)/2;
const cmds=font.getPath('S',0,0,SZ).commands.filter(c=>c.x!==undefined);
const near=cmds.filter(c=>Math.abs(c.y-mid)<capH*0.12).map(c=>c.x); const axis=(Math.min(...near)+Math.max(...near))/2;
const r=(x,y,w,h,f,rx=0)=>`<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" rx="${rx}" fill="${f}"/>`;
function word(text,fill,track=0,sz=SZ,x0=0,y0=0){let x=x0,s='';for(const ch of text){const q=g(ch,x,y0,sz);s+=`<path d="${q.d}" fill="${fill}"/>`;x+=q.adv+track;}return {svg:s,w:x-track-x0};}
const svg=(vb,body,bg)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(v=>v.toFixed(1)).join(' ')}">${bg?`<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="${bg}"/>`:''}${body}</svg>`;
const out={};
const TH={dark:{fg:C.white,acc:C.gold,sub:C.cyan},light:{fg:C.mid,acc:C.gold,sub:C.steel}};
// stub bars ₿-style (top and bottom only)
const stubs=(col,ext=0.16,wf=0.36,gf=0.30)=>{const w=stem*wf,gp=stem*gf,e=capH*ext,o=capH*0.06;return [axis-gp/2-w,axis+gp/2].map(x=>r(x,sb.y1-e*0.94,w,e*0.94+o,col)+r(x,sb.y2-o,w,e+o,col)).join('');};
// 1 SEN wordmark, S with stubs, E N tight
for(const [k,t] of Object.entries(TH)){
  const E=g('E',S.adv+4), N=g('N',S.adv+4+E.adv+4);
  const body=`<path d="${S.d}" fill="${t.fg}"/>${stubs(t.acc)}<path d="${E.d}" fill="${t.fg}"/><path d="${N.d}" fill="${t.fg}"/>`;
  const W=N.bb.x2+20; out[`1-${k}`]=svg([-20,sb.y1-capH*0.3,W+20,capH*1.6],body);
}
// 2 single through-line: one gold bar through whole S, extended down into a baseline rule under E N
for(const [k,t] of Object.entries(TH)){
  const E=g('E',S.adv+6), N=g('N',S.adv+6+E.adv+6), w=stem*0.34, e=capH*0.2;
  const body=`<path d="${S.d}" fill="${t.fg}"/>${r(axis-w/2,sb.y1-e,w,capH+e,t.acc)}${r(axis-w/2,sb.y2-w*0.0,N.bb.x2-axis+w/2,w,t.acc)}<path d="${E.d}" fill="${t.fg}"/><path d="${N.d}" fill="${t.fg}"/>`;
  out[`2-${k}`]=svg([-20,sb.y1-capH*0.35,N.bb.x2+40,capH*1.7],body);
}
// 3 auditor seal: double ring, circular text, S$ centre
for(const [k,t] of Object.entries(TH)){
  const cx=axis, cy=mid, R1=capH*1.25, R2=capH*0.92, tr=(R1+R2)/2, ts=capH*0.15;
  const txt='SAIF EL NASR • AUDITING & TAX • REG. 5727 • ';
  // place glyphs around circle
  let acc='', tot=0; const adv=[...txt].map(ch=>g(ch,0,0,ts).adv+ts*0.12); tot=adv.reduce((a,b)=>a+b,0);
  const scale=(2*Math.PI*tr)/tot; let a=-Math.PI/2;
  [...txt].forEach((ch,i)=>{const da=adv[i]/tr*scale; const ang=a+da/2; const x=cx+tr*Math.cos(ang), y=cy+tr*Math.sin(ang);
    const q=g(ch,-adv[i]/2,ts*0.36,ts); acc+=`<g transform="translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${(ang*180/Math.PI+90).toFixed(2)}) scale(${scale.toFixed(3)},1)"><path d="${q.d}" fill="${t.sub}"/></g>`; a+=da;});
  const sw=capH*0.035;
  const body=`<circle cx="${cx}" cy="${cy}" r="${R1+capH*0.1}" fill="none" stroke="${t.fg}" stroke-width="${sw}"/><circle cx="${cx}" cy="${cy}" r="${R2-capH*0.08}" fill="none" stroke="${t.fg}" stroke-width="${sw*0.6}"/>${acc}<path d="${S.d}" fill="${t.fg}"/>${stubs(t.acc,0.14)}`;
  const P=R1+capH*0.25; out[`3-${k}`]=svg([cx-P,cy-P,2*P,2*P],body);
}
// 4 negative-space coin: gold disc, S knocked out (navy), bars are cuts
for(const [k,t] of Object.entries(TH)){
  const R=capH*0.88, bg=k==='dark'?C.mid:'#FFFFFF';
  const body=`<circle cx="${axis}" cy="${mid}" r="${R}" fill="${C.gold}"/><path d="${S.d}" fill="${bg}"/>${stubs(bg,0.2,0.36,0.30)}<circle cx="${axis}" cy="${mid}" r="${R-capH*0.06}" fill="none" stroke="${bg}" stroke-width="${capH*0.018}"/>`;
  const P=R+capH*0.12; out[`4-${k}`]=svg([axis-P,mid-P,2*P,2*P],body);
}
// 5 balance: S between two horizontal rules (= ledger double-underline), stubs short
for(const [k,t] of Object.entries(TH)){
  const w=capH*1.25, h=capH*0.06, x=axis-w/2;
  const body=`<path d="${S.d}" fill="${t.fg}"/>${stubs(t.acc,0.1)}${r(x,sb.y2+capH*0.2,w,h,t.acc)}${r(x,sb.y2+capH*0.32,w,h,t.acc)}`;
  out[`5-${k}`]=svg([axis-capH*0.8,sb.y1-capH*0.3,capH*1.6,capH*1.75],body);
}
// 6 full name wordmark: SAIF EL NASR, S of SAIF carries stubs; descriptor under
for(const [k,t] of Object.entries(TH)){
  const a=word('SAIF EL NASR',t.fg,10); const sub=word('AUDITING & TAX',t.sub,14,SZ*0.32);
  const subX=(a.w-sub.w)/2; const subS=word('AUDITING & TAX',t.sub,14,SZ*0.32,subX,capH*0.5+SZ*0.32*0.72);
  const body=a.svg+stubs(t.acc,0.14)+subS.svg;
  out[`6-${k}`]=svg([-30,sb.y1-capH*0.35,a.w+60,capH*2.3],body);
}
// 8 clock-H variant: ring broken top/bottom, the gaps filled by the S bars (bars = 12 and 6)
for(const [k,t] of Object.entries(TH)){
  const R=capH*0.95, sw=capH*0.05, gapA=0.28; const cx=axis, cy=mid;
  const arc=(a0,a1)=>{const p=(a)=>[cx+R*Math.cos(a),cy+R*Math.sin(a)];const [x0,y0]=p(a0),[x1,y1]=p(a1);return `<path d="M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}" fill="none" stroke="${C.cyan}" stroke-width="${sw}" stroke-linecap="round"/>`;};
  const top=-Math.PI/2, bot=Math.PI/2;
  const ext=(R-capH/2)/capH+0.04;
  const body=arc(top+gapA,bot-gapA)+arc(bot+gapA,top+2*Math.PI-gapA)+`<path d="${S.d}" fill="${t.fg}"/>`+stubs(t.acc,ext,0.36,0.30);
  const P=R+capH*0.18; out[`8-${k}`]=svg([cx-P,cy-P,2*P,2*P],body);
}
// 7 bilingual: mark from 1 (S only) + Arabic سيف set in the board via HTML (browser shapes Arabic)
for(const [k,t] of Object.entries(TH)){
  const body=`<path d="${S.d}" fill="${t.fg}"/>${stubs(t.acc)}`;
  out[`7s-${k}`]=svg([sb.x1-20,sb.y1-capH*0.3,sb.x2-sb.x1+40,capH*1.6],body);
}
for(const [n,s] of Object.entries(out)) fs.writeFileSync(`${outDir}/${n}.svg`,s);
console.log(Object.keys(out).join(' '));
