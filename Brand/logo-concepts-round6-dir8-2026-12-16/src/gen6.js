// Direction 8, more variants + lessons from the Bitcoin logo (tilt, filled coin, single accent).
const [,, toolsDir, fontPath, outDir] = process.argv;
const opentype = require(toolsDir + '/node_modules/opentype.js'); const fs=require('fs');
const font = opentype.loadSync(fontPath);
const C={mid:'#0D1B2A',gold:'#D9A441',white:'#FFFFFF',cyan:'#00C2FF'};
const SZ=200,g=(ch,x=0,y=0)=>{const p=font.getPath(ch,x,y,SZ);return {d:p.toPathData(2),bb:p.getBoundingBox(),adv:font.charToGlyph(ch).advanceWidth*SZ/font.unitsPerEm};};
const I=g('I').bb, stem=I.x2-I.x1, S=g('S'), sb=S.bb, capH=sb.y2-sb.y1, mid=(sb.y1+sb.y2)/2;
const cmds=font.getPath('S',0,0,SZ).commands.filter(c=>c.x!==undefined);
const near=cmds.filter(c=>Math.abs(c.y-mid)<capH*0.12).map(c=>c.x); const cx=(Math.min(...near)+Math.max(...near))/2, cy=mid;
function mark(o){
  const {ring,fg,bar,sw=0.075,R=0.98,wf=0.38,gf=0.30,clear=0.55,tilt=0,disc=null,outer=null,through=false,gaps='both',arcSplit=null,barsOut=true}=o;
  const Rr=capH*R, s=capH*sw, w=stem*wf, gp=stem*gf, half=gp/2+w;
  const gh=Math.asin((half+s*clear)/Rr)+(s/2)/Rr;
  const P=a=>[cx+Rr*Math.cos(a),cy+Rr*Math.sin(a)];
  const arc=(a0,a1,col=ring)=>{const [x0,y0]=P(a0),[x1,y1]=P(a1);const big=(a1-a0)>Math.PI?1:0;return `<path d="M${x0.toFixed(2)} ${y0.toFixed(2)}A${Rr} ${Rr} 0 ${big} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}" fill="none" stroke="${col}" stroke-width="${s.toFixed(2)}" stroke-linecap="round"/>`;};
  const T=-Math.PI/2,B=Math.PI/2; let out='';
  if(disc) out+=`<circle cx="${cx}" cy="${cy}" r="${(Rr+s*1.6).toFixed(2)}" fill="${disc}"/>`;
  if(outer) out+=`<circle cx="${cx}" cy="${cy}" r="${(Rr+s*1.9).toFixed(2)}" fill="none" stroke="${outer}" stroke-width="${(s*0.35).toFixed(2)}"/>`;
  let inner='';
  if(gaps==='both'){ if(arcSplit){inner+=arc(T+gh,B-gh,arcSplit[0])+arc(B+gh,T+2*Math.PI-gh,arcSplit[1]);} else inner+=arc(T+gh,B-gh)+arc(B+gh,T+2*Math.PI-gh);}
  else if(gaps==='top'){ inner+=arc(T+gh,T+2*Math.PI-gh); }
  inner+=`<path d="${S.d}" fill="${fg}"/>`;
  const top=barsOut?cy-Rr-s/2:sb.y1-capH*0.17, bot=barsOut?cy+Rr+s/2:sb.y2+capH*0.17, ov=capH*0.05, rx=w*0.5;
  const botEnd = gaps==='top' ? sb.y2+capH*0.12 : bot;
  for(const x of [cx-gp/2-w,cx+gp/2]){
    if(through) inner+=`<rect x="${x.toFixed(2)}" y="${top.toFixed(2)}" width="${w.toFixed(2)}" height="${(botEnd-top).toFixed(2)}" rx="${rx.toFixed(2)}" fill="${bar}"/>`;
    else inner+=`<rect x="${x.toFixed(2)}" y="${top.toFixed(2)}" width="${w.toFixed(2)}" height="${(sb.y1+ov-top).toFixed(2)}" rx="${rx.toFixed(2)}" fill="${bar}"/><rect x="${x.toFixed(2)}" y="${(sb.y2-ov).toFixed(2)}" width="${w.toFixed(2)}" height="${(botEnd-sb.y2+ov).toFixed(2)}" rx="${rx.toFixed(2)}" fill="${bar}"/>`;
  }
  out+= tilt? `<g transform="rotate(${tilt} ${cx} ${cy})">${inner}</g>` : inner;
  const Pd=Rr+s*2.2+capH*0.08; return {body:out,vb:[cx-Pd,cy-Pd,2*Pd,2*Pd],Pd};
}
const base={ring:C.gold,fg:C.white,bar:C.gold};
const V={
 '8b':  {...base},
 'v1':  {...base,tilt:14},                                         // Bitcoin lesson: 14° tilt
 'v2':  {ring:C.mid,fg:C.mid,bar:C.mid,disc:C.gold},               // filled gold coin, navy drawing
 'v3':  {ring:C.mid,fg:C.mid,bar:C.mid,disc:C.gold,tilt:14},       // coin + tilt (closest to Bitcoin)
 'v4':  {...base,outer:C.gold},                                    // coin edge: thin outer ring
 'v5':  {...base,through:true,bar:C.gold},                         // bars run continuously behind the S? (drawn on top)
 'v6':  {...base,gaps:'top'},                                      // single gap at 12: "deadline" mark
 'v7':  {ring:C.cyan,fg:C.white,bar:C.gold,arcSplit:[C.gold,C.cyan]}, // half gold half cyan: money + time
};
const write=(n,m,bg)=>fs.writeFileSync(`${outDir}/${n}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${m.vb.map(v=>v.toFixed(1)).join(' ')}" width="1024" height="1024">${bg?`<rect x="${m.vb[0]}" y="${m.vb[1]}" width="${m.vb[2]}" height="${m.vb[3]}" fill="${bg}"/>`:''}${m.body}</svg>`);
for(const [k,o] of Object.entries(V)){
  write(`${k}-dark`,mark(o));
  const light={...o}; for(const f of ['fg']) if(light[f]===C.white) light[f]=C.mid; if(light.ring===C.mid&&light.disc) {} write(`${k}-light`,mark(light));
}
// v8: SEN lockup, the ringed mark IS the S
for(const [t,fg] of [['dark',C.white],['light',C.mid]]){
  const m=mark({...base,fg}); const k=capH/(2*m.Pd); // scale mark so its ring ~ matches cap height *1.35
  const sc=1.38*capH/(2*m.Pd); const mx=m.vb[0], my=m.vb[1];
  const markW=2*m.Pd*sc; const E=g('E',markW+capH*0.06,0), N=g('N',markW+capH*0.06+E.adv+4,0);
  const ty=mid-(cy-my)*sc - mid; // align centres
  const body=`<g transform="translate(${(-mx*sc).toFixed(2)},${(sb.y1+capH/2-(cy-my)*sc - 0).toFixed(2)}) scale(${sc.toFixed(4)}) translate(0,${(-my).toFixed(2)})"></g>`;
  // simpler: place mark centred on the cap-height middle
  const gm=`<g transform="translate(${(markW/2).toFixed(2)},${mid.toFixed(2)}) scale(${sc.toFixed(4)}) translate(${(-cx).toFixed(2)},${(-cy).toFixed(2)})">${m.body}</g>`;
  const W=N.bb.x2+capH*0.15, H=2*m.Pd*sc+capH*0.2;
  fs.writeFileSync(`${outDir}/v8-${t}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(-capH*0.1).toFixed(1)} ${(mid-H/2).toFixed(1)} ${(W+capH*0.1).toFixed(1)} ${H.toFixed(1)}">${gm}<path d="${E.d}" fill="${fg}"/><path d="${N.d}" fill="${fg}"/></svg>`);
}
console.log('ok');
