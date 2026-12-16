// FINAL SEN mark system (direction 8). Brand: Midnight base, cyan ring (time, quiet), gold bars (money, the one loud accent), white S.
const [,, toolsDir, fontPath, outDir] = process.argv;
const opentype = require(toolsDir + '/node_modules/opentype.js'); const fs=require('fs');
const font = opentype.loadSync(fontPath);
const C={mid:'#0D1B2A',gold:'#D9A441',white:'#FFFFFF',cyan:'#00C2FF',steel:'#3E5A75'};
const SZ=200,g=(ch,x=0,y=0,sz=SZ)=>{const p=font.getPath(ch,x,y,sz);return {d:p.toPathData(2),bb:p.getBoundingBox(),adv:font.charToGlyph(ch).advanceWidth*sz/font.unitsPerEm};};
const I=g('I').bb, stem=I.x2-I.x1, S=g('S'), sb=S.bb, capH=sb.y2-sb.y1, mid=(sb.y1+sb.y2)/2;
const cmds=font.getPath('S',0,0,SZ).commands.filter(c=>c.x!==undefined);
const near=cmds.filter(c=>Math.abs(c.y-mid)<capH*0.12).map(c=>c.x); const cx=(Math.min(...near)+Math.max(...near))/2, cy=mid;
function mark({ring,fg,bar,sw=0.062,R=0.98,wf=0.38,gf=0.30,clear=0.6}){
  const Rr=capH*R, s=capH*sw, w=stem*wf, gp=stem*gf, half=gp/2+w;
  const gh=Math.asin((half+s*clear)/Rr)+(s/2)/Rr;
  const P=a=>[cx+Rr*Math.cos(a),cy+Rr*Math.sin(a)];
  const arc=(a0,a1)=>{const [x0,y0]=P(a0),[x1,y1]=P(a1);return `<path d="M${x0.toFixed(2)} ${y0.toFixed(2)}A${Rr} ${Rr} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}" fill="none" stroke="${ring}" stroke-width="${s.toFixed(2)}" stroke-linecap="round"/>`;};
  const T=-Math.PI/2,B=Math.PI/2;
  let o=arc(T+gh,B-gh)+arc(B+gh,T+2*Math.PI-gh)+`<path d="${S.d}" fill="${fg}"/>`;
  const top=cy-Rr-s/2, bot=cy+Rr+s/2, ov=capH*0.05, rx=w*0.5;
  for(const x of [cx-gp/2-w,cx+gp/2]) o+=`<rect x="${x.toFixed(2)}" y="${top.toFixed(2)}" width="${w.toFixed(2)}" height="${(sb.y1+ov-top).toFixed(2)}" rx="${rx.toFixed(2)}" fill="${bar}"/><rect x="${x.toFixed(2)}" y="${(sb.y2-ov).toFixed(2)}" width="${w.toFixed(2)}" height="${(bot-sb.y2+ov).toFixed(2)}" rx="${rx.toFixed(2)}" fill="${bar}"/>`;
  const Pd=Rr+s/2; return {body:o,Pd};
}
const SMALL={sw:0.11,R:0.9,wf:0.5,gf:0.36,clear:0.45};
const TH={dark:{ring:C.cyan,fg:C.white,bar:C.gold,word:C.white,sub:'#B8C4D0'},
          light:{ring:C.steel,fg:C.mid,bar:C.gold,word:C.mid,sub:C.steel},
          mono:{ring:'#000',fg:'#000',bar:'#000',word:'#000',sub:'#000'},
          monoRev:{ring:'#fff',fg:'#fff',bar:'#fff',word:'#fff',sub:'#fff'}};
const put=(n,s)=>fs.writeFileSync(`${outDir}/${n}.svg`,s);
const wrap=(vb,body,w,h)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(v=>(+v).toFixed(1)).join(' ')}"${w?` width="${w}" height="${h}"`:''}>${body}</svg>`;
function word(text,fill,track,sz,x0,y0){let x=x0,s='';for(const ch of text){const q=g(ch,x,y0,sz);s+=`<path d="${q.d}" fill="${fill}"/>`;x+=q.adv+track;}return {svg:s,w:x-track-x0};}
for(const [k,t] of Object.entries(TH)){
  // 1 mark alone (clear space = one bar length)
  const m=mark(t), pad=capH*0.22, P=m.Pd+pad;
  put(`sen-mark-${k}`,wrap([cx-P,cy-P,2*P,2*P],m.body,512,512));
  // 2 SEN lockup: mark is the S
  const sc=1.42*capH/(2*m.Pd), mW=2*m.Pd*sc, gap=capH*0.07;
  const E=g('E',mW+gap,0), N=g('N',mW+gap+E.adv+3,0);
  const gm=`<g transform="translate(${(mW/2).toFixed(2)},${mid.toFixed(2)}) scale(${sc.toFixed(4)}) translate(${(-cx).toFixed(2)},${(-cy).toFixed(2)})">${m.body}</g>`;
  const H=mW+capH*0.3, W=N.bb.x2+capH*0.15;
  put(`sen-wordmark-${k}`,wrap([-capH*0.15,mid-H/2,W+capH*0.15,H],gm+`<path d="${E.d}" fill="${t.word}"/><path d="${N.d}" fill="${t.word}"/>`));
  // 3 full lockup: mark + SAIF EL NASR / AUDITING & TAX
  const nameSz=SZ*0.5, a=word('SAIF EL NASR',t.word,nameSz*0.05,nameSz,0,0);
  const subSz=nameSz*0.6; const b0=word('AUDITING & TAX',t.sub,0,subSz,0,0); const tr=(a.w-b0.w)/13;
  const mk=2*m.Pd, tx=mk+capH*0.22, capN=capH*0.5, top=cy-capN*1.05;
  const name=word('SAIF EL NASR',t.word,nameSz*0.05,nameSz,tx,cy-capN*0.12), sub=word('AUDITING & TAX',t.sub,tr,subSz,tx,cy+capN*0.88);
  const LW=tx+a.w+capH*0.15, LH=mk+capH*0.3;
  put(`sen-lockup-${k}`,wrap([-capH*0.15,cy-m.Pd-capH*0.15,LW+capH*0.15,LH],`<g transform="translate(${(m.Pd-cx).toFixed(2)},0)">${m.body}</g>`+name.svg+sub.svg));
  // 4 small-size cut
  const ms=mark({...t,...SMALL}), Ps=ms.Pd+capH*0.12; put(`sen-small-${k}`,wrap([cx-Ps,cy-Ps,2*Ps,2*Ps],ms.body,512,512));
}
// 5 app icon / avatar tile (Midnight), using the small cut
{ const ms=mark({...TH.dark,...SMALL}), side=2*(ms.Pd+capH*0.42), x=cx-side/2, y=cy-side/2;
  put('sen-icon-tile',wrap([x,y,side,side],`<rect x="${x}" y="${y}" width="${side}" height="${side}" rx="${side*0.22}" fill="${C.mid}"/>`+ms.body,512,512));
  put('sen-icon-square',wrap([x,y,side,side],`<rect x="${x}" y="${y}" width="${side}" height="${side}" fill="${C.mid}"/>`+ms.body,512,512)); }
console.log('ok');
// --- variants without "EN": stacked lockup and name-only horizontal
for(const [k,t] of Object.entries(TH)){
  const m=mark(t), mk=2*m.Pd;
  const nameSz=SZ*0.42, a=word('SAIF EL NASR',t.word,nameSz*0.05,nameSz,0,0);
  const subSz=nameSz*0.6, b0=word('AUDITING & TAX',t.sub,0,subSz,0,0), tr=(a.w-b0.w)/13;
  const capN=capH*nameSz/SZ, W=Math.max(a.w,mk)+capH*0.4, x0=-W/2;
  const ny=m.Pd+capH*0.25+capN, sy=ny+capN*0.95;
  const name=word('SAIF EL NASR',t.word,nameSz*0.05,nameSz,-a.w/2,ny), sub=word('AUDITING & TAX',t.sub,tr,subSz,-a.w/2,sy);
  const body=`<g transform="translate(${(-cx).toFixed(2)},${(-cy).toFixed(2)})">${m.body}</g>`+name.svg+sub.svg;
  put(`sen-stacked-${k}`,wrap([x0,-m.Pd-capH*0.2,W,sy+capH*0.3+m.Pd],body));
  const n2Sz=SZ*0.55, a2=word('SAIF EL NASR',t.word,n2Sz*0.05,n2Sz,mk+capH*0.22,cy+capH*n2Sz/SZ/2);
  put(`sen-name-${k}`,wrap([-capH*0.15,cy-m.Pd-capH*0.15,mk+capH*0.22+a2.w+capH*0.3,mk+capH*0.3],`<g transform="translate(${(m.Pd-cx).toFixed(2)},0)">${m.body}</g>`+a2.svg));
}
// --- D mix: mark + SAIF EL NASR | divider | AUDITING / & TAX (two short readable lines)
for(const [k,t] of Object.entries(TH)){
  const m=mark(t), mk=2*m.Pd;
  const nSz=SZ*0.55, capN=capH*nSz/SZ, nx=mk+capH*0.22, base=cy+capN/2;
  const nm=word('SAIF EL NASR',t.word,nSz*0.05,nSz,nx,base);
  const dx=nx+nm.w+capH*0.2, dW=capH*0.02, dH=capN*1.7;
  const sSz=nSz*0.5, capS=capH*sSz/SZ, sx=dx+dW+capH*0.2;
  const l1=word('AUDITING',t.sub,sSz*0.12,sSz,sx,cy-capS*0.3), l2w=word('& TAX',t.sub,0,sSz,0,0).w;
  const l2=word('& TAX',t.sub,sSz*0.12,sSz,sx,cy+capS*1.3);
  const body=`<g transform="translate(${(m.Pd-cx).toFixed(2)},0)">${m.body}</g>`+nm.svg+`<rect x="${dx.toFixed(2)}" y="${(cy-dH/2).toFixed(2)}" width="${dW.toFixed(2)}" height="${dH.toFixed(2)}" fill="${t.sub}" opacity="0.6"/>`+l1.svg+l2.svg;
  put(`sen-mix-${k}`,wrap([-capH*0.15,cy-m.Pd-capH*0.15,sx+l1.w+capH*0.3,mk+capH*0.3],body));
}
// --- bilingual: SAIF EL NASR + سيف النصر (IBM Plex Sans Arabic Bold, never letter-spaced)
const arFont=opentype.loadSync(process.argv[5]);
const ar=(text,fill,sz,x,y)=>{const p=arFont.getPath(text,x,y,sz,{features:{liga:true,rlig:true}});return {svg:`<path d="${p.toPathData(2)}" fill="${fill}"/>`,bb:p.getBoundingBox()};};
for(const [k,t] of Object.entries(TH)){
  const m=mark(t), mk=2*m.Pd;
  // horizontal: mark | SAIF EL NASR over سيف النصر, both left-aligned to one edge, same visual width
  const nSz=SZ*0.5, capN=capH*nSz/SZ, nx=mk+capH*0.22;
  const en=word('SAIF EL NASR',t.word,nSz*0.05,nSz,nx,cy-capN*0.12);
  const probe=ar('سيف النصر',t.word,100,0,0), aw=probe.bb.x2-probe.bb.x1;
  const aSz=100*en.w*0.62/aw; const a0=ar('سيف النصر',t.word,aSz,0,0);
  const ax=nx+en.w-(a0.bb.x2); // right edge of Arabic = right edge of English
  const ay=cy+capN*0.22 - a0.bb.y1; const aa=ar('سيف النصر',t.word,aSz,ax,ay);
  const H=Math.max(mk,(aa.bb.y2)-(cy-capN*1.2))+capH*0.3;
  put(`sen-bilingual-${k}`,wrap([-capH*0.15,cy-m.Pd-capH*0.15,nx+en.w+capH*0.3,Math.max(mk+capH*0.3,aa.bb.y2-(cy-m.Pd)+capH*0.3)],`<g transform="translate(${(m.Pd-cx).toFixed(2)},0)">${m.body}</g>`+en.svg+aa.svg));
}
