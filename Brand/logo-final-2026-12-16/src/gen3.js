// Final system: H mark (primary), H lockup (mark + name), M small mark (favicon/app icon/avatar).
const [,, toolsDir, fontPath, outDir] = process.argv;
const opentype = require(toolsDir + '/node_modules/opentype.js');
const fs = require('fs');
const font = opentype.loadSync(fontPath);
const C = {mid:'#0D1B2A', gold:'#D9A441', white:'#FFFFFF', cyan:'#00C2FF', steel:'#3E5A75'};
const SZ=200, g=(ch,x=0,y=0)=>{const p=font.getPath(ch,x,y,SZ);return {d:p.toPathData(2),bb:p.getBoundingBox(),adv:font.charToGlyph(ch).advanceWidth*SZ/font.unitsPerEm};};
const stem=g('I').bb.x2-g('I').bb.x1, S=g('S'), sb=S.bb, capH=sb.y2-sb.y1, mid=(sb.y1+sb.y2)/2;
const cmds=font.getPath('S',0,0,SZ).commands.filter(c=>c.x!==undefined);
const near=cmds.filter(c=>Math.abs(c.y-mid)<capH*0.12).map(c=>c.x); const axis=(Math.min(...near)+Math.max(...near))/2;
const R=capH*0.95;
function bars(col, ext, small=false){ const w=stem*(small?0.5:0.42), gap=stem*(small?0.34:0.28), e=capH*ext, o=capH*0.07;
  return [axis-gap/2-w, axis+gap/2].map(x=>`<rect x="${x.toFixed(2)}" y="${(sb.y1-e*0.94).toFixed(2)}" width="${w.toFixed(2)}" height="${(e*0.94+o).toFixed(2)}" fill="${col}"/><rect x="${x.toFixed(2)}" y="${(sb.y2-o).toFixed(2)}" width="${w.toFixed(2)}" height="${(e+o).toFixed(2)}" fill="${col}"/>`).join(''); }
function ring(rc, tc){ const sw=capH*0.05, t=stem*0.32, tl=capH*0.17, cx=axis, cy=mid;
  return `<path d="M ${cx} ${cy-R} A ${R} ${R} 0 1 1 ${cx-R} ${cy}" fill="none" stroke="${rc}" stroke-width="${sw}" stroke-linecap="round"/><rect x="${cx+R-tl/2}" y="${cy-t/2}" width="${tl}" height="${t}" fill="${tc}"/><rect x="${cx-R-tl/2}" y="${cy-t/2}" width="${tl}" height="${t}" fill="${tc}"/>`; }
const hExt=(R-capH/2)/capH+0.09;
const H=(th)=>ring(th.ring,th.fg)+`<path d="${S.d}" fill="${th.fg}"/>`+bars(th.acc,hExt);
function word(text,fill,track){let x=0,s='';for(const ch of text){const q=g(ch,x,0);s+=`<path d="${q.d}" fill="${fill}"/>`;x+=q.adv+track;}return {svg:s,w:x-track};}
const T={dark:{fg:C.white,acc:C.gold,ring:C.cyan,sub:C.cyan,bg:null},light:{fg:C.mid,acc:C.gold,ring:C.cyan,sub:C.steel,bg:null},mono:{fg:'#000',acc:'#000',ring:'#000',sub:'#000',bg:null},monoRev:{fg:'#fff',acc:'#fff',ring:'#fff',sub:'#fff',bg:null}};
const out=(n,s)=>fs.writeFileSync(`${outDir}/${n}.svg`,s);
const pad=R+capH*0.2, x0=axis-pad, y0=mid-pad, D=2*pad;
for (const [n,th] of Object.entries(T)) {
  // primary mark, transparent background
  out(`sen-mark-${n}`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${D} ${D}" width="512" height="512">${H(th)}</svg>`);
  // horizontal lockup: mark + SAIF EL NASR + AUDITING & TAX
  const a=word('SAIF EL NASR',th.fg,14), b=word('AUDITING & TAX',th.sub,60), sc=0.46, sc2=Math.min(0.62,a.w/b.w)*sc;
  const tx=D+capH*0.25, nameH=capH*sc;
  const name=`<g transform="translate(${tx},${D/2 - capH*0.08}) scale(${sc})">${a.svg}</g><g transform="translate(${tx},${D/2 + nameH*0.95})  scale(${sc2})">${b.svg}</g>`;
  const W=tx+a.w*sc+capH*0.1;
  out(`sen-lockup-${n}`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W.toFixed(1)} ${D.toFixed(1)}" width="${Math.round(W/D*200)}" height="200"><g transform="translate(${-x0},${-y0})">${H(th)}</g>${name}</svg>`);
}
// small mark (M's S): rounded Midnight tile, S larger, bars a touch heavier for pixels
{ const P=capH*0.42; const W=(sb.x2-sb.x1)+2*P, Hh=capH*1.62, x=axis-W/2, y=mid-Hh/2, side=Math.max(W,Hh);
  const sx=axis-side/2, sy=mid-side/2;
  const inner=`<path d="${S.d}" fill="#fff"/>${bars(C.gold,0.2,true)}`;
  fs.writeFileSync(`${outDir}/sen-icon-tile.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${sx} ${sy} ${side} ${side}" width="512" height="512"><rect x="${sx}" y="${sy}" width="${side}" height="${side}" rx="${side*0.22}" fill="${C.mid}"/>${inner}</svg>`);
  fs.writeFileSync(`${outDir}/sen-icon-square.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${sx} ${sy} ${side} ${side}" width="512" height="512"><rect x="${sx}" y="${sy}" width="${side}" height="${side}" fill="${C.mid}"/>${inner}</svg>`);
}
console.log('ok');
