const [,, toolsDir, fontPath, outDir] = process.argv;
const opentype = require(toolsDir + '/node_modules/opentype.js');
const fs = require('fs');
const font = opentype.loadSync(fontPath);
const C = {mid:'#0D1B2A', gold:'#D9A441', white:'#FFFFFF', cyan:'#00C2FF', steel:'#3E5A75'};
const SZ = 200;
const g = (ch, x=0, y=0) => { const p = font.getPath(ch, x, y, SZ); return {d: p.toPathData(2), bb: p.getBoundingBox(), adv: font.charToGlyph(ch).advanceWidth*SZ/font.unitsPerEm}; };
const stem = g('I').bb.x2 - g('I').bb.x1;          // vertical stem weight of the font
const S = g('S'); const sb = S.bb; const capH = sb.y2 - sb.y1;
// Optical axis of the S: the centre of its spine at mid-height (sampled from the outline), not the bbox centre.
const mid = (sb.y1 + sb.y2) / 2;
const cmds = font.getPath('S',0,0,SZ).commands.filter(c => c.x !== undefined);
const near = cmds.filter(c => Math.abs(c.y - mid) < capH*0.12).map(c => c.x);
const axis = near.length ? (Math.min(...near) + Math.max(...near)) / 2 : (sb.x1+sb.x2)/2;
// Bars: each bar ~0.42 of the stem (two bars together read as one currency stroke), 9:10 rule not needed (vertical).
function bars(colour, {pair=true, ext=0.2, overlap=0.07}={}) {
  const w = stem * (pair ? 0.42 : 0.6), gap = stem * 0.28, e = capH*ext, o = capH*overlap;
  const xs = pair ? [axis - gap/2 - w, axis + gap/2] : [axis - w/2];
  // Top half of an S is smaller (natural balance): top stubs a little shorter than bottom stubs.
  return xs.map(x => `<rect x="${x.toFixed(2)}" y="${(sb.y1 - e*0.94).toFixed(2)}" width="${w.toFixed(2)}" height="${(e*0.94 + o).toFixed(2)}" fill="${colour}"/>` +
                     `<rect x="${x.toFixed(2)}" y="${(sb.y2 - o).toFixed(2)}" width="${w.toFixed(2)}" height="${(e + o).toFixed(2)}" fill="${colour}"/>`).join('');
}
const doc = (inner, vb, w, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${inner}</svg>`;
function wordmark(text, fill, track=12) { let x=0, s=''; for (const ch of text) { const q=g(ch,x,0); s+=`<path d="${q.d}" fill="${fill}"/>`; x+=q.adv+track; } return {svg:s, w:x-track}; }
// Ring with ticks; ticks at 12/6 can be replaced by the S bars (hybrid).
function ring({ringColour, tickColour, tick12and6=true, r}) {
  const cx = axis, cy = mid, sw = capH*0.05, t = stem*0.32, tl = capH*0.17;
  let s = `<path d="M ${cx} ${cy-r} A ${r} ${r} 0 1 1 ${cx-r} ${cy}" fill="none" stroke="${ringColour}" stroke-width="${sw}" stroke-linecap="round"/>`;
  s += `<rect x="${cx+r-tl/2}" y="${cy-t/2}" width="${tl}" height="${t}" fill="${tickColour}"/><rect x="${cx-r-tl/2}" y="${cy-t/2}" width="${tl}" height="${t}" fill="${tickColour}"/>`;
  if (tick12and6) s += `<rect x="${cx-t/2}" y="${cy-r-tl/2}" width="${t}" height="${tl}" fill="${tickColour}"/><rect x="${cx-t/2}" y="${cy+r-tl/2}" width="${t}" height="${tl}" fill="${tickColour}"/>`;
  return s;
}
const out = (n, s) => fs.writeFileSync(`${outDir}/${n}.svg`, s);
const themes = {dark:{bg:C.mid, fg:C.white, acc:C.gold, ring:C.cyan}, light:{bg:'#FFFFFF', fg:C.mid, acc:C.gold, ring:C.cyan}, mono:{bg:'#FFFFFF', fg:'#000', acc:'#000', ring:'#000'}, monoRev:{bg:'#000', fg:'#fff', acc:'#fff', ring:'#fff'}};
const R = capH*0.95;
for (const [tn, th] of Object.entries(themes)) {
  // T (time): S inside the clock ring, four ticks, no bars.
  { const inner = ring({ringColour:th.ring, tickColour:th.fg, r:R}) + `<path d="${S.d}" fill="${th.fg}"/>`;
    const pad = R + capH*0.2; out(`T-mark-${tn}`, doc(`<rect x="${axis-pad}" y="${mid-pad}" width="${2*pad}" height="${2*pad}" fill="${th.bg}"/>${inner}`, `${axis-pad} ${mid-pad} ${2*pad} ${2*pad}`, 400, 400)); }
  // M (money): SEN wordmark, S with two currency bars.
  { const wm = wordmark('SEN', th.fg, 14); const inner = wm.svg + bars(th.acc);
    const top = sb.y1 - capH*0.3, H = capH*1.6, padX = capH*0.35;
    out(`M-word-${tn}`, doc(`<rect x="${-padX}" y="${top}" width="${wm.w+2*padX}" height="${H}" fill="${th.bg}"/>${inner}`, `${-padX} ${top} ${wm.w+2*padX} ${H}`, Math.round((wm.w+2*padX)/H*400), 400));
    const pad = capH*0.72; out(`M-mark-${tn}`, doc(`<rect x="${axis-pad}" y="${mid-pad}" width="${2*pad}" height="${2*pad}" fill="${th.bg}"/><path d="${S.d}" fill="${th.fg}"/>${bars(th.acc)}`, `${axis-pad} ${mid-pad} ${2*pad} ${2*pad}`, 400, 400)); }
  // H (hybrid, one gesture): the clock's 12 and 6 ticks become the S's currency bars.
  { const e = (R - capH/2) / capH + 0.09; // bars run from the ring into the S
    const inner = ring({ringColour:th.ring, tickColour:th.fg, tick12and6:false, r:R}) + `<path d="${S.d}" fill="${th.fg}"/>` + bars(th.acc, {ext:e});
    const pad = R + capH*0.2; out(`H-mark-${tn}`, doc(`<rect x="${axis-pad}" y="${mid-pad}" width="${2*pad}" height="${2*pad}" fill="${th.bg}"/>${inner}`, `${axis-pad} ${mid-pad} ${2*pad} ${2*pad}`, 400, 400)); }
}
// Wordmark for lockups (T and H): SAIF EL NASR / AUDITING & TAX
for (const [tn, th] of Object.entries(themes)) {
  const a = wordmark('SAIF EL NASR', th.fg, 14), b = wordmark('AUDITING & TAX', tn.startsWith('mono')?th.fg:C.cyan === th.ring && tn==='dark' ? C.cyan : (tn==='light'? C.steel : th.fg), 60);
  const sc2 = Math.min(0.62, a.w/b.w);
  out(`name-${tn}`, doc(`<g>${a.svg}</g><g transform="translate(0,${capH*0.95}) scale(${sc2})">${b.svg}</g>`, `0 ${sb.y1-4} ${a.w} ${capH*1.95 + 8}`, Math.round(a.w/4), Math.round((capH*1.95+8)/4)));
}
console.log(JSON.stringify({stem:stem.toFixed(1), capH:capH.toFixed(1), axis:axis.toFixed(1), bboxCentre:((sb.x1+sb.x2)/2).toFixed(1)}));
