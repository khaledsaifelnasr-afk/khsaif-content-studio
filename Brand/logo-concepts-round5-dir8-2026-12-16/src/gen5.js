// Direction 8 refined: ring gaps sized to the bars, heavier ring, rounded ends, 3 variants + small icon.
const [,, toolsDir, fontPath, outDir] = process.argv;
const opentype = require(toolsDir + '/node_modules/opentype.js'); const fs=require('fs');
const font = opentype.loadSync(fontPath);
const C={mid:'#0D1B2A',gold:'#D9A441',white:'#FFFFFF',cyan:'#00C2FF'};
const SZ=200,g=(ch,x=0,y=0)=>{const p=font.getPath(ch,x,y,SZ);return {d:p.toPathData(2),bb:p.getBoundingBox()};};
const I=g('I').bb, stem=I.x2-I.x1, S=g('S'), sb=S.bb, capH=sb.y2-sb.y1, mid=(sb.y1+sb.y2)/2;
const cmds=font.getPath('S',0,0,SZ).commands.filter(c=>c.x!==undefined);
const near=cmds.filter(c=>Math.abs(c.y-mid)<capH*0.12).map(c=>c.x); const cx=(Math.min(...near)+Math.max(...near))/2, cy=mid;
function mark({ring,fg,bar,sw=0.075,R=0.98,ticks=false,wf=0.38,gf=0.30,clear=0.55}){
  const Rr=capH*R, s=capH*sw, w=stem*wf, gp=stem*gf, half=gp/2+w;           // half-width of the bar pair
  const gapHalf=Math.asin((half+s*clear)/Rr)+ (s/2)/Rr;                        // ring gap just wider than the bars, allowing for round caps
  const P=a=>[cx+Rr*Math.cos(a),cy+Rr*Math.sin(a)];
  const arc=(a0,a1)=>{const [x0,y0]=P(a0),[x1,y1]=P(a1);return `<path d="M${x0.toFixed(2)} ${y0.toFixed(2)}A${Rr} ${Rr} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}" fill="none" stroke="${ring}" stroke-width="${s.toFixed(2)}" stroke-linecap="round"/>`;};
  const T=-Math.PI/2,B=Math.PI/2;
  let o=arc(T+gapHalf,B-gapHalf)+arc(B+gapHalf,T+2*Math.PI-gapHalf);
  if(ticks){const tl=capH*0.13;for(const a of [0,Math.PI]){const [x,y]=P(a);const dx=Math.cos(a)*tl;o+=`<line x1="${(x-dx).toFixed(2)}" y1="${y}" x2="${(x-dx*0.35).toFixed(2)}" y2="${y}" stroke="${ring}" stroke-width="${(s*0.8).toFixed(2)}" stroke-linecap="round"/>`;}}
  o+=`<path d="${S.d}" fill="${fg}"/>`;
  // bars run from S out to the ring's outer edge, so they "close" the ring
  const top=cy-Rr-s/2, bot=cy+Rr+s/2, ov=capH*0.05, rx=w*0.5;
  for(const x of [cx-gp/2-w,cx+gp/2]){o+=`<rect x="${x.toFixed(2)}" y="${top.toFixed(2)}" width="${w.toFixed(2)}" height="${(sb.y1+ov-top).toFixed(2)}" rx="${rx.toFixed(2)}" fill="${bar}"/><rect x="${x.toFixed(2)}" y="${(sb.y2-ov).toFixed(2)}" width="${w.toFixed(2)}" height="${(bot-sb.y2+ov).toFixed(2)}" rx="${rx.toFixed(2)}" fill="${bar}"/>`;}
  const Pd=Rr+s+capH*0.1; return {body:o,vb:[cx-Pd,cy-Pd,2*Pd,2*Pd]};
}
const V={
 '8a':{dark:{ring:C.cyan,fg:C.white,bar:C.gold},light:{ring:C.cyan,fg:C.mid,bar:C.gold}},
 '8b':{dark:{ring:C.gold,fg:C.white,bar:C.gold},light:{ring:C.gold,fg:C.mid,bar:C.gold}},
 '8c':{dark:{ring:C.cyan,fg:C.white,bar:C.gold,ticks:true},light:{ring:C.cyan,fg:C.mid,bar:C.gold,ticks:true}},
 '8s':{dark:{ring:C.gold,fg:C.white,bar:C.gold,sw:0.12,R:0.9,wf:0.5,gf:0.36},light:{ring:C.gold,fg:C.mid,bar:C.gold,sw:0.12,R:0.9,wf:0.5,gf:0.36}},
 'mono':{black:{ring:'#000',fg:'#000',bar:'#000'},white:{ring:'#fff',fg:'#fff',bar:'#fff'}},
};
for(const [k,th] of Object.entries(V))for(const [t,o] of Object.entries(th)){const m=mark(o);
 fs.writeFileSync(`${outDir}/${k}-${t}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${m.vb.map(v=>v.toFixed(1)).join(' ')}" width="1024" height="1024">${m.body}</svg>`);}
console.log('ok');
