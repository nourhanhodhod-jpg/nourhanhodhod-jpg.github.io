/* 🌸 أدوات مهارة «التحويل بين الدرجات والراديان» (s6k7):
   السحابة الوردي للقانونين، ورسمة الراديان والدورة الكاملة، والجدول، والأداة التفاعلية. */
(function () {
  const ARD = '٠١٢٣٤٥٦٧٨٩';
  const ar = n => String(n).replace(/[0-9]/g, d => ARD[+d]);
  const BDI = h => '<bdi class="ex" dir="ltr">' + h + '</bdi>';
  const DG = v => BDI(ar(Math.abs(+v)) + '°') + (v < 0 ? '' : '');
  const D = n => n + ' درجة';
  const frx = (t, b) => '<span class="fr"><span class="fn">' + t + '</span><span class="fd">' + b + '</span></span>';
  /* كسر في اتجاه LTR: RD('π','٦') = π/٦ مرسوم فوق بعضه */
  const RD = (t, b) => '<bdi class="ex" dir="ltr">' + frx(t, b) + '</bdi>';
  const EQS = h => '<p class="s670eq">' + h + '</p>';
  const PI = 'π';
  const TIMES = '<span class="tm670">×</span>';
  const tx = h => String(h).replace(/×/g, TIMES);

  const css = document.createElement('style');
  css.textContent = `.s670tbl{width:100%;border-collapse:separate;border-spacing:0;margin:10px 0 4px;font-weight:800;font-size:14px;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 3px 12px rgba(199,126,156,.14);direction:rtl}
.s670tbl th,.s670tbl td{padding:9px 4px;text-align:center;border-bottom:1px solid #FFDCEB}
.s670tbl thead th{background:var(--p);color:#fff;font-size:13px;text-shadow:0 1px 0 rgba(0,0,0,.28)}
.s670tbl tbody th{background:#FFEAF3;color:var(--deep);font-family:'Marhey',Tahoma,sans-serif;font-size:13.5px}
.s670tbl tbody tr:last-child td,.s670tbl tbody tr:last-child th{border-bottom:0}
.s670tbl tbody tr:nth-child(odd) td{background:#FFF7FB}
.s670eq{text-align:center;font-size:17px;font-weight:800;color:var(--deep);margin:8px 0;line-height:1.9;direction:rtl}
.s670eq .ex{font-size:1.05em}
.s670eq .fr{font-size:15px}
.tm670{font-family:'Cairo',Tahoma,sans-serif;font-weight:900;font-size:1.05em}
.sk670 .opt{display:flex;align-items:center;justify-content:center;min-height:54px;text-align:center}
.sk670 .opt .ex{display:inline-flex;align-items:center;justify-content:center}
.sk670 .opt .fr{font-size:16px}
.sk670 .card>p .fr{font-size:12.5px;line-height:1.05;margin:0 3px;vertical-align:middle}
.sk670 .card>p .fr .fn{border-bottom-width:1.6px;padding:0 4px}
.sk670 .card>p .fr .fd{padding:0 4px}
.sk670 .rule .fr,.sk670 .clnote .fr{font-size:12.5px;line-height:1.05;vertical-align:middle}
.sk670 .clnote .fr{font-size:11.5px}
.sk670 .rule .fr .fn,.sk670 .clnote .fr .fn{border-bottom-width:1.6px;padding:0 4px}
.sk670 .rule .fr .fd,.sk670 .clnote .fr .fd{padding:0 4px}
.sk670 .pts .fr{font-size:12.5px;line-height:1.05;vertical-align:middle}
.sk670 .pts .fr .fn{border-bottom-width:1.6px;padding:0 4px}
.sk670 .pts .fr .fd{padding:0 4px}
ol.stps{list-style:none;counter-reset:st;margin:8px 0 0;padding:0}
ol.stps li{counter-increment:st;position:relative;padding:0 28px 0 0;margin:0 0 7px;font-size:14px;font-weight:700;line-height:1.75}
ol.stps li::before{content:counter(st,arabic-indic);position:absolute;right:0;top:3px;width:21px;height:21px;border-radius:50%;background:#D1478C;color:#fff;font-family:'Marhey',Tahoma,sans-serif;font-size:12.5px;font-weight:800;display:flex;align-items:center;justify-content:center;line-height:1}
.s670c{position:relative;background:#FFB3D1;border:1px solid rgba(0,0,0,.10);border-radius:18px;padding:14px 12px 12px;margin:0}
.s670c .nm{font-family:'Marhey',Tahoma,sans-serif;font-size:16px;font-weight:800;color:#111;margin:0 0 8px;padding:0 0 6px 30px;border-bottom:1px solid rgba(0,0,0,.16);line-height:1.35}
.s670c .ln{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px;font-size:14px;color:#2B2B2B;font-weight:700;margin:0 0 5px;line-height:1.85}
.s670c .ln:last-child{margin-bottom:0}
.s670c .stp{display:flex;align-items:center;gap:8px;margin:0 0 7px;font-size:14px;font-weight:700;color:#2B2B2B;line-height:1.6}
.s670c .stp .bdg{flex:0 0 22px;width:22px;height:22px;border-radius:50%;background:#D1478C;color:#fff;font-family:'Marhey',Tahoma,sans-serif;font-size:12.5px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;line-height:1;box-shadow:0 1px 0 rgba(0,0,0,.12)}
.s670c .stp .stxt{min-width:0}
.s670c .bow670{position:absolute;top:10px;left:11px;font-size:19px;line-height:1}
.s670h{font-family:'Marhey',Tahoma,sans-serif;font-size:1.05rem;font-weight:700;color:var(--deep);margin:20px 2px 10px}
.s670box{border:2px dashed var(--p);border-radius:18px;padding:10px 6px;margin:10px 0;background:#fff}
.s670chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}
.s670chips span{background:#fff;border:2px solid var(--p);border-radius:999px;padding:5px 14px;font-weight:800;font-size:14px;color:var(--deep)}
/* السحابة: نفس سحابة s6k3 بالظبط */
.s670c.cl{background:none;border:0;border-radius:0;padding:0;position:relative;isolation:isolate}
.s670c.cl .clbg{position:absolute;inset:0;width:100%;height:100%;z-index:0;overflow:visible}
.s670c.cl .clbg path{fill:#FFB3D1;stroke:#D1478C;stroke-width:2.5;stroke-linejoin:round}
.s670c.cl .clin{position:relative;z-index:1;padding:27px 30px 26px;text-align:center;min-height:150px;display:flex;flex-direction:column;justify-content:center}
.s670c.cl .eq670{display:flex;align-items:center;justify-content:center;gap:9px;margin:0 0 4px;direction:rtl;flex-wrap:nowrap}
.s670c.cl .eq670 .lhs{font-family:'Marhey',Tahoma,sans-serif;font-size:15px;font-weight:800;color:#111;white-space:nowrap;line-height:1.3}
.s670c.cl .eq670 .fr{font-size:14px;color:#111}
.s670c.cl .clnote{font-size:12.5px;font-weight:700;color:#3A3A3A;line-height:1.8;margin:6px 0 0}
.s670c.cl .clnote .ex{color:#111}
.s670c.cl .clnote .fr{font-size:12px}
.s670c .ln .ex{color:#111}
.rad{display:block;width:100%;max-width:236px;height:auto;margin:0 auto}
.rad .circ{fill:#FFF7FB;stroke:#7B4FB5;stroke-width:1.8}
.rad .rl{stroke:#7B4FB5;stroke-width:2.2;stroke-linecap:round}
.rad .rl2{stroke:#B98BC9;stroke-width:1.8;stroke-dasharray:4 3}
.rad .arc{stroke:#0B7A6B;stroke-width:4;fill:none;stroke-linecap:round}
.rad .dot{fill:#4A2B85}
.rad .lb{font-family:'Cairo','Segoe UI',Tahoma,sans-serif;font-weight:800;font-size:11.5px;fill:#4A2B85;direction:ltr;unicode-bidi:isolate;transform:none}
.rad .lbl{font-family:'Cairo',Tahoma,sans-serif;font-weight:800;font-size:10.5px;fill:#0B7A6B;direction:ltr;unicode-bidi:isolate;transform:none}
.radcap{text-align:center;font-size:11.5px;font-weight:800;color:#A3175A;margin:2px 0 0;line-height:1.5}
.cv{background:#fff;border:2px solid var(--s);border-radius:20px;padding:10px 8px;margin:8px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.cv .cvh{text-align:center;font-weight:800;font-size:12.5px;color:#8A5C72;margin:6px 0 0}
.cv .cvp{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0 0}
.cv .cvp button{border:2px solid var(--p);background:#fff;border-radius:999px;padding:5px 12px;font-weight:800;font-size:13px;color:var(--deep);font-family:inherit;cursor:pointer}
.cv .cvp button.on{background:var(--p);color:#fff}
.cv .cvo{text-align:center;font-family:'Marhey',Tahoma,sans-serif;font-size:19px;font-weight:800;color:var(--deep);margin:10px 0 2px;line-height:1.7;min-height:1.7em}
.cv .cvw{text-align:center;font-size:12.5px;font-weight:800;color:#A3175A;margin:0;line-height:1.6}`;
  document.head.appendChild(css);

  const TBL = (head, rows) => '<table class="s670tbl">' +
    (head ? '<thead><tr>' + head.map(c => '<th>' + c + '</th>').join('') + '</tr></thead>' : '') +
    '<tbody>' + rows.map(r => '<tr>' + r.map((c, i) => i === 0 ? '<th>' + c + '</th>' : '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table>';

  const BOW = '<span class="bow670">🎀</span>';
  const card = (name, lines) => '<section class="s670c">' + BOW + '<div class="nm">' + name + '</div>' + lines + '</section>';
  const txt = t => '<p class="ln"><span class="v">' + t + '</span></p>';
  const step = (n, t) => '<p class="stp"><span class="bdg">' + n + '</span><span class="stxt">' + t + '</span></p>';
  const chips = arr => '<div class="s670chips">' + arr.map(t => '<span>' + t + '</span>').join('') + '</div>';

  /* ---------- السحابة البينك (نفس سحابة s6k3) ---------- */
  const CLD = 'M 17 17 Q 51.6 -9.0 86.2 17.0 Q 112.8 -13.0 139.4 17.0 Q 176.6 -7.0 213.8 17.0 Q 248.4 -11.0 283.0 17.0 Q 307.0 48.9 283.0 80.8 Q 309.0 106.9 283.0 133.0 Q 251.1 157.0 219.2 133.0 Q 181.9 163.0 144.7 133.0 Q 115.4 157.0 86.2 133.0 Q 51.6 159.0 17.0 133.0 Q -9.0 106.9 17.0 80.8 Q -7.0 48.9 17.0 17.0 Z';
  const cloud = (name, top, bot, note) => '<section class="s670c cl">' +
    '<svg class="clbg" viewBox="0 0 300 150" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
    '<path d="' + CLD + '" vector-effect="non-scaling-stroke"/></svg>' +
    '<div class="clin"><p class="eq670"><span class="lhs">' + tx(name) + '</span>' + frx(top, bot) + '</p>' +
    (note ? '<p class="clnote">' + tx(note) + '</p>' : '') +
    '</div></section>';

  /* ---------- رسمة الراديان ---------- */
  function circFig(o) {
    o = o || {};
    const cx = 110, cy = 84, R = 58;
    const a = 1; /* راديان واحد */
    const ex = cx + R * Math.cos(a), ey = cy - R * Math.sin(a);
    let s = '<svg class="rad" viewBox="0 0 220 168" role="img" aria-label="' + (o.alt || 'الراديان: قوس طوله يساوي نصف القطر') + '">';
    s += '<circle class="circ" cx="' + cx + '" cy="' + cy + '" r="' + R + '"/>';
    s += '<line class="rl" x1="' + cx + '" y1="' + cy + '" x2="' + (cx + R) + '" y2="' + cy + '"/>';
    s += '<line class="rl2" x1="' + cx + '" y1="' + cy + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '"/>';
    s += '<path class="arc" d="M' + (cx + R) + ' ' + cy + ' A' + R + ' ' + R + ' 0 0 0 ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '"/>';
    s += '<circle class="dot" cx="' + cx + '" cy="' + cy + '" r="3"/>';
    s += '<text class="lb" x="' + (cx + R / 2) + '" y="' + (cy + 15) + '" text-anchor="middle">نصف القطر</text>';
    s += '<text class="lbl" x="' + (cx + 30) + '" y="' + (cy - 40) + '" text-anchor="start">القوس = نصف القطر</text>';
    s += '<text class="lb" x="' + (cx - 10) + '" y="' + (cy - 6) + '" text-anchor="end">O</text>';
    return s + '</svg>';
  }

  /* ---------- رسمة الدورة الكاملة ---------- */
  function turnFig() {
    const cx = 118, cy = 96, R = 66;
    const pt = (d) => [cx + R * Math.cos(d * Math.PI / 180), cy - R * Math.sin(d * Math.PI / 180)];
    const p0 = pt(0), p9 = pt(90), p18 = pt(180), p27 = pt(270);
    let s = '<svg class="rad" viewBox="0 0 236 196" role="img" aria-label="الدورة الكاملة: ٣٦٠ درجة = ٢π">';
    s += '<circle class="circ" cx="' + cx + '" cy="' + cy + '" r="' + R + '"/>';
    [p0, p9, p18, p27].forEach(p => { s += '<line class="rl2" x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '"/>'; });
    s += '<path class="arc" d="M' + cx + ' ' + cy + ' m' + R + ' 0 A' + R + ' ' + R + ' 0 1 0 ' + (cx - R) + ' ' + cy + '" opacity=".35"/>';
    s += '<circle class="dot" cx="' + cx + '" cy="' + cy + '" r="3"/>';
    s += '<text class="lb" x="' + (cx + R + 4) + '" y="' + (cy + 4) + '" text-anchor="start">٠°</text>';
    s += '<text class="lb" x="' + (cx + 6) + '" y="' + (cy - R - 6) + '" text-anchor="start">٩٠° = π/٢</text>';
    s += '<text class="lb" x="' + (cx - R - 4) + '" y="' + (cy + 4) + '" text-anchor="end">١٨٠° = π</text>';
    s += '<text class="lb" x="' + (cx + 6) + '" y="' + (cy + R + 14) + '" text-anchor="start">٢٧٠° = ٣π/٢</text>';
    return s + '</svg>';
  }

  /* ---------- الأداة التفاعلية: حوّلي بنفسك ---------- */
  function convW(box) {
    const w = document.createElement('div'); w.className = 'cv'; box.appendChild(w);
    const D2R = [[30, 'π', '٦'], [45, 'π', '٤'], [60, 'π', '٣'], [90, 'π', '٢'], [120, '٢π', '٣'], [180, 'π', '١'], [270, '٣π', '٢'], [360, '٢π', '١']];
    const R2D = [['π', '٦', 30], ['π', '٤', 45], ['π', '٣', 60], ['π', '٢', 90], ['٢π', '٣', 120], ['٣π', '٤', 135], ['π', '١', 180], ['٣π', '٢', 270]];
    let cur = 0;
    w.innerHTML = '<p class="cvh">اختاري زاوية بالدرجات وشوفي التحويل</p><div class="cvp" data-a></div>' +
      '<p class="cvo" data-o>اضغطي على أي زاوية 👆</p><p class="cvw" data-w></p>' +
      '<p class="cvh">والعكس: من الراديان للدرجات</p><div class="cvp" data-b></div>' +
      '<p class="cvo" data-o2>—</p><p class="cvw" data-w2></p>';
    const pa = w.querySelector('[data-a]'), pb = w.querySelector('[data-b]');
    const o = w.querySelector('[data-o]'), ow = w.querySelector('[data-w]');
    const o2 = w.querySelector('[data-o2]'), ow2 = w.querySelector('[data-w2]');
    D2R.forEach((r, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.innerHTML = DG(r[0]);
      b.onclick = () => {
        pa.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on');
        const g = r[0];
        o.innerHTML = DG(g) + ' = ' + RD(r[1], r[2]) + ' راديان';
        ow.innerHTML = tx('الدرجات × ' + RD('π', '١٨٠') + ' = ' + (r[2] === '١' ? RD(r[1], '١') : RD(r[1], r[2])));
      };
      pa.appendChild(b);
    });
    R2D.forEach(r => {
      const b = document.createElement('button'); b.type = 'button'; b.innerHTML = RD(r[0], r[1]);
      b.onclick = () => {
        pb.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on');
        o2.innerHTML = RD(r[0], r[1]) + ' = ' + DG(r[2]);
        ow2.innerHTML = tx('الراديان × ' + RD('١٨٠', 'π') + ' = ' + DG(r[2]));
      };
      pb.appendChild(b);
    });
    return w;
  }

  window.S670K = { TIMES: TIMES, tx: tx, ar: ar, BDI: BDI, DG: DG, D: D, frx: frx, RD: RD, EQS: EQS, PI: PI, TBL: TBL, card: card, txt: txt, step: step, chips: chips, BOW: BOW, cloud: cloud, circFig: circFig, turnFig: turnFig, convW: convW };
})();
 
