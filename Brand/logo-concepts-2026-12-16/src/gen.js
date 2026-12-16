const opentype = require(process.argv[2] + '/node_modules/opentype.js');
const fs = require('fs');
const [,, toolsDir, fontPath, outDir] = process.argv;
const font = opentype.loadSync(fontPath);
const MID='#0D1B2A', GOLD='#D9A441', WHITE='#FFFFFF', CYAN='#00C2FF';
const SIZE = 200; // font size in units
const glyph = (ch, x, y) => { const p = font.getPath(ch, x, y, SIZE); const bb = p.getBoundingBox(); return {d: p.toPathData(2), bb, adv: font.charToGlyph(ch).advanceWidth * SIZE / font.unitsPerEm}; };
// metrics
const capS = font.getPath('S',0,0,SIZE).getBoundingBox(); // y negative up
const capTop = capS.y1, capBot = capS.y2, capH = capBot - capTop;
function wordmark({x=0, y=0, tracking=10, sFill=WHITE, rest=WHITE, bars='stubs', barColor=GOLD, barW=0.11, ext=0.2}) {
  let cx = x, parts = [], sbb;
  for (const ch of 'SEN') {
    const g = glyph(ch, cx, y);
    if (ch === 'S') sbb = g.bb;
    parts.push(`<path d="${g.d}" fill="${ch==='S'?sFill:rest}"/>`);
    cx += g.adv + tracking;
  }
  const midX = (sbb.x1 + sbb.x2)/2, w = capH*barW, e = capH*ext;
  let barsSvg = '';
  if (bars === 'stubs') { // ₿-style: two short bars above and below, not crossing the body
    const off = w*0.75;
    for (const dx of [-off, off]) {
      barsSvg += `<rect x="${(midX+dx-w/2).toFixed(2)}" y="${(sbb.y1-e).toFixed(2)}" width="${w.toFixed(2)}" height="${(e+capH*0.06).toFixed(2)}" fill="${barColor}"/>`;
      barsSvg += `<rect x="${(midX+dx-w/2).toFixed(2)}" y="${(sbb.y2-capH*0.06).toFixed(2)}" width="${w.toFixed(2)}" height="${(e+capH*0.06).toFixed(2)}" fill="${barColor}"/>`;
    }
  } else if (bars === 'single') { // classic $: one stub above and below
    barsSvg += `<rect x="${(midX-w/2).toFixed(2)}" y="${(sbb.y1-e).toFixed(2)}" width="${w.toFixed(2)}" height="${(e+capH*0.06).toFixed(2)}" fill="${barColor}"/>`;
    barsSvg += `<rect x="${(midX-w/2).toFixed(2)}" y="${(sbb.y2-capH*0.06).toFixed(2)}" width="${w.toFixed(2)}" height="${(e+capH*0.06).toFixed(2)}" fill="${barColor}"/>`;
  } else if (bars === 'through') { // one line through the whole letter
    barsSvg += `<rect x="${(midX-w/2).toFixed(2)}" y="${(sbb.y1-e).toFixed(2)}" width="${w.toFixed(2)}" height="${(capH+2*e).toFixed(2)}" fill="${barColor}"/>`;
  }
  return {svg: parts.join('') + barsSvg, width: cx - tracking - x, sbb, top: sbb.y1 - e, bottom: sbb.y2 + e};
}
function svgDoc(inner, w, h, bg) { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${bg?`<rect width="${w}" height="${h}" fill="${bg}"/>`:''}${inner}</svg>`; }
function place(wm, pad, bg) { // translate wordmark into a padded canvas
  const W = wm.width + pad*2, H = (wm.bottom - wm.top) + pad*2;
  return svgDoc(`<g transform="translate(${pad},${pad - wm.top})">${wm.svg}</g>`, Math.ceil(W), Math.ceil(H), bg);
}
const out = (n, s) => fs.writeFileSync(`${outDir}/${n}.svg`, s);
// A: stubs (bitcoin-style), white letters, gold bars
out('A-dark', place(wordmark({bars:'stubs'}), 40, MID));
out('A-light', place(wordmark({bars:'stubs', sFill:MID, rest:MID}), 40, '#FFFFFF'));
// B: single through-line ($), gold line
out('B-dark', place(wordmark({bars:'through', barW:0.085, ext:0.16}), 40, MID));
out('B-light', place(wordmark({bars:'through', barW:0.085, ext:0.16, sFill:MID, rest:MID}), 40, '#FFFFFF'));
// C: ring monogram: S with stubs inside the SEN clock ring and ticks, wordmark beside
{
  const s = glyph('S', 0, 0); const bb = s.bb; const cx=(bb.x1+bb.x2)/2, cy=(bb.y1+bb.y2)/2;
  const r = capH*0.92, w=capH*0.11, e=capH*0.2, off=w*0.75;
  let bars=''; for (const dx of [-off,off]) { bars += `<rect x="${cx+dx-w/2}" y="${bb.y1-e}" width="${w}" height="${e+capH*0.06}" fill="${GOLD}"/><rect x="${cx+dx-w/2}" y="${bb.y2-capH*0.06}" width="${w}" height="${e+capH*0.06}" fill="${GOLD}"/>`; }
  const t=capH*0.05, tl=capH*0.16;
  const ring = `<path d="M ${cx} ${cy-r} A ${r} ${r} 0 1 1 ${cx-r} ${cy}" fill="none" stroke="${CYAN}" stroke-width="${capH*0.045}" stroke-linecap="round"/>` +
    `<rect x="${cx-t/2}" y="${cy-r-tl/2}" width="${t}" height="${tl}" fill="#fff"/><rect x="${cx-t/2}" y="${cy+r-tl/2}" width="${t}" height="${tl}" fill="#fff"/><rect x="${cx+r-tl/2}" y="${cy-t/2}" width="${tl}" height="${t}" fill="#fff"/><rect x="${cx-r-tl/2}" y="${cy-t/2}" width="${tl}" height="${t}" fill="#fff"/>`;
  const mark = `<g transform="translate(${r+tl},${r+tl}) translate(${-cx},${-cy})">${ring}<path d="${s.d}" fill="#fff"/>${bars}</g>`;
  const D = 2*(r+tl);
  out('C-mark', svgDoc(`<g transform="translate(30,30)">${mark}</g>`, D+60, D+60, MID));
  // lockup: mark + SEN wordmark (plain) + small line
  let txt=''; let x=0; let xs=0; for (const ch of 'SAIF EL NASR') { const g = glyph(ch, x, 0); txt += `<path d="${g.d}" fill="#fff"/>`; x += g.adv + 14; }
  xs = x; const sc = 0.42; const sub = `<g transform="translate(${D+60},${D/2 + capH*sc/2}) scale(${sc})">${txt}</g>`;
  let t2=''; x=0; for (const ch of 'AUDITING & TAX') { const g = glyph(ch, x, 0); t2 += `<path d="${g.d}" fill="${CYAN}"/>`; x += g.adv + 40; }
  const sub2 = `<g transform="translate(${D+62},${D/2 + capH*sc/2 + capH*0.38}) scale(0.18)">${t2}</g>`;
  out('C-lockup', svgDoc(`<g transform="translate(30,30)">${mark}</g><g transform="translate(30,30)">${sub}${sub2}</g>`, Math.ceil(D+60+Math.max(xs*sc, x*0.18)+60), D+60, MID));
}
// D: app icon / favicon tile: S with stubs, gold bars, midnight rounded tile
{
  const s = glyph('S', 0, 0); const bb = s.bb; const cx=(bb.x1+bb.x2)/2, cy=(bb.y1+bb.y2)/2;
  const w=capH*0.12, e=capH*0.2, off=w*0.75; let bars='';
  for (const dx of [-off,off]) bars += `<rect x="${cx+dx-w/2}" y="${bb.y1-e}" width="${w}" height="${e+capH*0.06}" fill="${GOLD}"/><rect x="${cx+dx-w/2}" y="${bb.y2-capH*0.06}" width="${w}" height="${e+capH*0.06}" fill="${GOLD}"/>`;
  const T = capH*1.9;
  const tile = `<rect width="${T}" height="${T}" rx="${T*0.22}" fill="${MID}"/><g transform="translate(${T/2-cx},${T/2-cy})"><path d="${s.d}" fill="#fff"/>${bars}</g>`;
  out('D-icon', svgDoc(tile, Math.ceil(T), Math.ceil(T), null));
}
console.log('capH', capH.toFixed(1));
