/* 🌸 أدوات مهارة «قيم النسب المثلثية للزوايا الخاصة» (s6k4):
   الجذور بعلامة جذر كبيرة فوقها خط، والكسور المرسومة، وجدول القيم، وكروت الملخص. */
(function () {
  const css = document.createElement('style');
  css.textContent = `.rt.rt{display:inline-flex;align-items:flex-start;direction:rtl;unicode-bidi:isolate;vertical-align:-0.22em;line-height:1.15;max-width:100%;white-space:normal;font-size:inherit;color:inherit;border:0;padding:0;margin:0 2px}
.rt.rt>.rt-sign{display:block;width:.7em;height:1.15em;flex:0 0 auto;margin-right:1px}
.rt.rt>.rt-sign svg{display:block;width:100%;height:100%;overflow:visible}
.rt.rt>.rt-body{display:block;border:0;border-top:2px solid currentColor;padding:1px 4px 0 6px;line-height:1.2;margin:0;color:inherit;font-weight:inherit}
.s640fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 3px;line-height:1.22;font-size:.96em}
.s640fr .fn{border-bottom:2px solid currentColor;padding:0 5px 1px}
.s640fr .fd{padding:1px 5px 0}
.s640tbl{width:100%;border-collapse:separate;border-spacing:0;margin:10px 0 4px;font-weight:800;font-size:14px;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 3px 12px rgba(199,126,156,.14);direction:rtl}
.s640tbl th,.s640tbl td{padding:9px 3px;text-align:center;border-bottom:1px solid #FFDCEB}
.s640tbl thead th{background:var(--p);color:#fff;font-size:13px;text-shadow:0 1px 0 rgba(0,0,0,.28);letter-spacing:.2px}
.s640tbl tbody th{background:#FFEAF3;color:var(--deep);font-family:'Marhey',Tahoma,sans-serif;font-size:14px}
.s640tbl tbody tr:last-child td,.s640tbl tbody tr:last-child th{border-bottom:0}
.s640tbl tbody tr:nth-child(odd) td{background:#FFF7FB}
.s640cap{text-align:center;font-size:12px;font-weight:800;color:#A3175A;margin:2px 0 8px}
.s640ang{display:block;width:100%;max-width:150px;height:auto;margin:0 auto}
.s640ang .ray{fill:none;stroke:var(--deep);stroke-width:2.6;stroke-linecap:round}
.s640ang .arc{fill:none;stroke:#D1478C;stroke-width:2.6;stroke-linecap:round}
.s640ang .lab{font-family:'Marhey',Tahoma,sans-serif;font-weight:800;font-size:14px;fill:var(--deep);paint-order:stroke fill;stroke:#fff;stroke-width:3.5;stroke-linejoin:round}
.s640angs{display:flex;gap:4px;justify-content:space-around;align-items:flex-end;background:#fff;border:2px dashed var(--p);border-radius:18px;padding:8px 4px;margin:8px 0}
.s640angs>div{flex:1;min-width:0;text-align:center}
.s640angs b{display:block;font-family:'Marhey',Tahoma,sans-serif;font-size:12.5px;color:var(--deep);margin-top:-2px}
.s640chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}
.s640chips span{background:#fff;border:2px solid var(--p);border-radius:999px;padding:5px 14px;font-weight:800;font-size:14px;color:var(--deep)}
.s640c{position:relative;background:#FFB3D1;border:1px solid rgba(0,0,0,.10);border-radius:18px;padding:14px 12px 12px;margin:0}
.s640c .nm{font-family:'Marhey',Tahoma,sans-serif;font-size:16px;font-weight:800;color:#111;margin:0 0 8px;padding:0 0 6px 30px;border-bottom:1px solid rgba(0,0,0,.16);line-height:1.35}
.s640c .ln{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px;font-size:14px;color:#2B2B2B;font-weight:700;margin:0 0 5px;line-height:1.85}
.s640c .ln:last-child{margin-bottom:0}
.s640c .stp{display:flex;align-items:center;gap:8px;margin:0 0 7px;font-size:14px;font-weight:700;color:#2B2B2B;line-height:1.6}
.s640c .stp:last-child{margin-bottom:0}
.s640c .stp .bdg{flex:0 0 22px;width:22px;height:22px;border-radius:50%;background:#D1478C;color:#fff;font-family:'Marhey',Tahoma,sans-serif;font-size:12.5px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;line-height:1;box-shadow:0 1px 0 rgba(0,0,0,.12)}
.s640c .stp .stxt{min-width:0}
.s640c .bow640{position:absolute;top:10px;left:11px;font-size:19px;line-height:1}
.s640cards{display:flex;flex-direction:column;gap:12px;min-width:0}
.s640h{font-family:'Marhey',Tahoma,sans-serif;font-size:1.05rem;font-weight:700;color:var(--deep);margin:20px 2px 10px}
.s640box{border:2px dashed var(--p);border-radius:18px;padding:10px 6px;margin:10px 0;background:#fff}
.sk640 .ex{direction:rtl;unicode-bidi:isolate}`;
  document.head.appendChild(css);

  const BDI = h => '<bdi class="ex" dir="ltr">' + h + '</bdi>';
  const RTS = '<span class="rt-sign"><svg viewBox="0 0 40 26" preserveAspectRatio="none"><path d="M1 1.5 L21 1.5 L28 24 L39 2" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
  const RT = t => '<span class="rt">' + RTS + '<span class="rt-body">' + t + '</span></span>';
  const FR = (n, d) => '<span class="s640fr"><span class="fn">' + n + '</span><span class="fd">' + d + '</span></span>';
  const A = n => BDI(n + '°');

  const V = {
    z: () => BDI('٠'),
    o: () => BDI('١'),
    t: () => BDI('٢'),
    th: () => BDI('٣'),
    half: () => BDI(FR('١', '٢')),
    r2: () => BDI(RT('٢')),
    r3: () => BDI(RT('٣')),
    r2_2: () => BDI(FR(RT('٢'), '٢')),
    r3_2: () => BDI(FR(RT('٣'), '٢')),
    r3_3: () => BDI(FR(RT('٣'), '٣')),
    threeHalves: () => BDI(FR('٣', '٢'))
  };

  const TBL = (head, rows) => '<table class="s640tbl">' +
    (head ? '<thead><tr>' + head.map(c => '<th>' + c + '</th>').join('') + '</tr></thead>' : '') +
    '<tbody>' + rows.map(r => '<tr>' + r.map((c, i) => i === 0 ? '<th>' + c + '</th>' : '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table>';

  const angFig = (deg, lab) => {
    const vx = 22, vy = 102, L = 110, r = 34;
    const rad = deg * Math.PI / 180;
    const x2 = vx + L * Math.cos(rad), y2 = vy - L * Math.sin(rad);
    const bx = vx + r * Math.cos(rad), by = vy - r * Math.sin(rad);
    return '<svg class="s640ang" viewBox="0 0 170 118" aria-hidden="true">' +
      '<path class="ray" d="M' + vx + ' ' + vy + ' L' + (vx + L) + ' ' + vy + '"/>' +
      '<path class="ray" d="M' + vx + ' ' + vy + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '"/>' +
      '<path class="arc" d="M' + (vx + r) + ' ' + vy + ' A' + r + ' ' + r + ' 0 0 0 ' + bx.toFixed(1) + ' ' + by.toFixed(1) + '"/>' +
      '<text class="lab" x="' + (vx + 62 * Math.cos(rad / 2)).toFixed(1) + '" y="' + (vy - 62 * Math.sin(rad / 2) + 6).toFixed(1) + '" text-anchor="middle">' + lab + '</text></svg>';
  };

  const ANGS = () => '<div class="s640angs">' +
    [[30, '٣٠°'], [45, '٤٥°'], [60, '٦٠°']].map(p => '<div>' + angFig(p[0], p[1]) + '</div>').join('') + '</div>';

  const BOW = '<span class="bow640">🎀</span>';
  const card = (name, lines) => '<section class="s640c">' + BOW + '<div class="nm">' + name + '</div>' + lines + '</section>';
  const txt = t => '<p class="ln"><span class="v">' + t + '</span></p>';
  const step = (n, t) => '<p class="stp"><span class="bdg">' + n + '</span><span class="stxt">' + t + '</span></p>';
  const chips = arr => '<div class="s640chips">' + arr.map(t => '<span>' + t + '</span>').join('') + '</div>';

  window.S640K = { BDI: BDI, RT: RT, FR: FR, A: A, V: V, TBL: TBL, angFig: angFig, ANGS: ANGS, card: card, txt: txt, step: step, chips: chips, BOW: BOW };
})();
                         
