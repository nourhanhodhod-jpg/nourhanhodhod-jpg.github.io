/* 🌸 أدوات مهارة «قياس الزوايا بالدرجات» (s6k5):
   رسومات الزوايا بأنواعها، والمنقلة بتدريجين، وجدول الأنواع، وكروت الملخص. */
(function () {
  const css = document.createElement('style');
  css.textContent = `.s650tbl{width:100%;border-collapse:separate;border-spacing:0;margin:10px 0 4px;font-weight:800;font-size:14px;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 3px 12px rgba(199,126,156,.14);direction:rtl}
.s650tbl th,.s650tbl td{padding:9px 4px;text-align:center;border-bottom:1px solid #FFDCEB}
.s650tbl thead th{background:var(--p);color:#fff;font-size:13px;text-shadow:0 1px 0 rgba(0,0,0,.28)}
.s650tbl tbody th{background:#FFEAF3;color:var(--deep);font-family:'Marhey',Tahoma,sans-serif;font-size:13.5px}
.s650tbl tbody tr:last-child td,.s650tbl tbody tr:last-child th{border-bottom:0}
.s650tbl tbody tr:nth-child(odd) td{background:#FFF7FB}
.s650ang{display:block;width:100%;max-width:160px;height:auto;margin:0 auto}
.s650ang .ray{fill:none;stroke:var(--deep);stroke-width:2.6;stroke-linecap:round}
.s650ang .arc{fill:none;stroke:#D1478C;stroke-width:2.6;stroke-linecap:round}
.s650ang .dot{fill:var(--deep)}
.s650ang .lab{font-family:'Marhey',Tahoma,sans-serif;font-weight:800;font-size:13px;fill:var(--deep);paint-order:stroke fill;stroke:#fff;stroke-width:3.5;stroke-linejoin:round;direction:ltr;unicode-bidi:isolate;transform:none;writing-mode:horizontal-tb}
.s650cap{text-align:center;font-size:12px;font-weight:800;color:#A3175A;margin:2px 0 0}
.s650grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;background:#fff;border:2px dashed var(--p);border-radius:18px;padding:8px 4px;margin:8px 0}
.s650grid>div{min-width:0;text-align:center}
.s650grid b{display:block;font-family:'Marhey',Tahoma,sans-serif;font-size:13px;color:var(--deep);margin-top:-2px}
.s650grid small{display:block;font-size:11px;font-weight:800;color:#A3175A;margin-top:1px;line-height:1.5}
.s650row{display:flex;gap:4px;justify-content:space-around;align-items:flex-end;background:#fff;border:2px dashed var(--p);border-radius:18px;padding:8px 4px;margin:8px 0}
.s650row>div{flex:1;min-width:0;text-align:center}
.s650row b{display:block;font-family:'Marhey',Tahoma,sans-serif;font-size:12px;color:var(--deep);margin-top:-2px}
.s650prot{background:#fff;border:2px solid var(--s);border-radius:20px;padding:10px 8px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.prsvg{display:block;width:100%;max-width:334px;height:auto;margin:0 auto}
.pr-arc{fill:#FFF7FB;stroke:#F2BDD4;stroke-width:1.4}
.pr-t{stroke:#C09AAB;stroke-width:1;stroke-linecap:round}
.pr-tm{stroke:#8A5C72;stroke-width:1.9}
.pr-base{stroke:#7A3556;stroke-width:3.2;stroke-linecap:round}
.pr-lo,.pr-li{font-family:'Cairo','Segoe UI',Tahoma,sans-serif;font-weight:700;text-anchor:middle;direction:ltr;unicode-bidi:isolate;transform:none;writing-mode:horizontal-tb}
.pr-lo{fill:#C9B4DD;font-size:10px}
.pr-li{fill:#B7D8DE;font-size:10px}
.pr-lo.on,.pr-li.on{font-size:14px;font-weight:900;stroke:#fff;stroke-width:3.5px;paint-order:stroke}
.pr-lo.on{fill:#4A2B85}.pr-li.on{fill:#0B5C6B}
circle.pr-lo,circle.pr-li{stroke:none}
.pr-sec{fill:rgba(209,71,140,.14)}
.pr-ray{stroke:#D1478C;stroke-width:4;stroke-linecap:round}
.pr-dot{fill:#D1478C;stroke:#fff;stroke-width:1.6}
.pr-ctr{fill:#7A3556}
.s650prot .pr-rd{text-align:center;font-weight:900;font-size:19px;color:var(--deep);margin:6px 0 2px}
.s650prot .pr-num{color:#C2296F;font-size:24px;font-family:'Cairo','Segoe UI',Tahoma,sans-serif}
.s650prot .prdg,.s650prot .pr-pb{direction:ltr;unicode-bidi:isolate;transform:none;writing-mode:horizontal-tb}
.s650prot .prdg i{font-style:normal;font-size:.62em;vertical-align:.5em;margin:0 0 0 -0.18em;letter-spacing:0;line-height:0}
.s650prot .pr-hint{text-align:center;font-size:12.5px;font-weight:800;color:#8A5C72;margin:2px 0 0}
ol.stps{list-style:none;counter-reset:st;margin:8px 0 0;padding:0}
ol.stps li{counter-increment:st;position:relative;padding:0 28px 0 0;margin:0 0 7px;font-size:14px;font-weight:700;line-height:1.75}
ol.stps li::before{content:counter(st,arabic-indic);position:absolute;right:0;top:3px;width:21px;height:21px;border-radius:50%;background:#D1478C;color:#fff;font-family:'Marhey',Tahoma,sans-serif;font-size:12.5px;font-weight:800;display:flex;align-items:center;justify-content:center;line-height:1}
.s650prot .pr-ctl{display:flex;gap:10px;justify-content:center;margin:4px 0}
.s650prot .pr-b{min-width:86px;height:48px;border-radius:16px;border:2px solid var(--p);background:var(--p);color:#fff;font-family:inherit;font-weight:900;font-size:19px;line-height:1;cursor:pointer}
.s650prot .pr-pre{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0 2px}
.s650prot .pr-pb{border:1.6px solid var(--s);background:#fff;border-radius:999px;padding:5px 11px;font-family:inherit;font-weight:800;font-size:14px;color:var(--ink);cursor:pointer;min-height:34px}
.s650prot .pr-pb.on{background:#fff;border-color:#C2296F;color:#C2296F}
.s650prot .pr-out{font-weight:800;font-size:14px;color:#1f7a45;text-align:center;line-height:1.9;margin:8px 0 0}
.s650prot .pr-out .mut{color:#8A5C72;font-size:12.5px;font-weight:700}
.s650prot .pr-out{font-weight:800;font-size:13.5px;color:var(--deep);text-align:center;line-height:1.9;margin:6px 0 0}
.s650c{position:relative;background:#FFB3D1;border:1px solid rgba(0,0,0,.10);border-radius:18px;padding:14px 12px 12px;margin:0}
.s650c .nm{font-family:'Marhey',Tahoma,sans-serif;font-size:16px;font-weight:800;color:#111;margin:0 0 8px;padding:0 0 6px 30px;border-bottom:1px solid rgba(0,0,0,.16);line-height:1.35}
.s650c .ln{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px;font-size:14px;color:#2B2B2B;font-weight:700;margin:0 0 5px;line-height:1.85}
.s650c .ln:last-child{margin-bottom:0}
.s650c .stp{display:flex;align-items:center;gap:8px;margin:0 0 7px;font-size:14px;font-weight:700;color:#2B2B2B;line-height:1.6}
.s650c .stp:last-child{margin-bottom:0}
.s650c .stp .bdg{flex:0 0 22px;width:22px;height:22px;border-radius:50%;background:#D1478C;color:#fff;font-family:'Marhey',Tahoma,sans-serif;font-size:12.5px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;line-height:1;box-shadow:0 1px 0 rgba(0,0,0,.12)}
.s650c .stp .stxt{min-width:0}
.s650c .bow650{position:absolute;top:10px;left:11px;font-size:19px;line-height:1}
.s650cards{display:flex;flex-direction:column;gap:12px;min-width:0}
.s650h{font-family:'Marhey',Tahoma,sans-serif;font-size:1.05rem;font-weight:700;color:var(--deep);margin:20px 2px 10px}
.s650box{border:2px dashed var(--p);border-radius:18px;padding:10px 6px;margin:10px 0;background:#fff}
.s650chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}
.s650chips span{background:#fff;border:2px solid var(--p);border-radius:999px;padding:5px 14px;font-weight:800;font-size:14px;color:var(--deep)}
.sk650 .ex{direction:rtl;unicode-bidi:isolate}`;
  document.head.appendChild(css);

  const BDI = h => '<bdi class="ex" dir="ltr">' + h + '</bdi>';
  const D = n => n + ' درجة';
  const ARD = '٠١٢٣٤٥٦٧٨٩';
  const ar = n => String(n).replace(/[0-9]/g, d => ARD[+d]);

  const TBL = (head, rows) => '<table class="s650tbl">' +
    (head ? '<thead><tr>' + head.map(c => '<th>' + c + '</th>').join('') + '</tr></thead>' : '') +
    '<tbody>' + rows.map(r => '<tr>' + r.map((c, i) => i === 0 ? '<th>' + c + '</th>' : '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table>';

  /* ---------- رسم زاوية بقياس معيّن ---------- */
  function angFig(deg, lab) {
    const vx = 24, vy = 104, L = 118, r = 30;
    const rad = deg * Math.PI / 180;
    let rays = '<path class="ray" d="M' + vx + ' ' + vy + ' L' + (vx + L) + ' ' + vy + '"/>';
    let arc = '';
    if (deg >= 360) {
      arc = '<circle class="arc" cx="' + vx + '" cy="' + vy + '" r="' + r + '" fill="none"/>';
    } else if (deg === 180) {
      rays += '<path class="ray" d="M' + vx + ' ' + vy + ' L' + (vx - L) + ' ' + vy + '"/>';
      arc = '<path class="arc" d="M' + (vx + r) + ' ' + vy + ' A' + r + ' ' + r + ' 0 0 0 ' + (vx - r) + ' ' + vy + '"/>';
    } else {
      const x2 = vx + L * Math.cos(rad), y2 = vy - L * Math.sin(rad);
      const bx = vx + r * Math.cos(rad), by = vy - r * Math.sin(rad);
      rays += '<path class="ray" d="M' + vx + ' ' + vy + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '"/>';
      arc = '<path class="arc" d="M' + (vx + r) + ' ' + vy + ' A' + r + ' ' + r + ' 0 ' + (deg > 180 ? 1 : 0) + ' 0 ' + bx.toFixed(1) + ' ' + by.toFixed(1) + '"/>';
    }
    let lx, ly;
    if (deg >= 360) { lx = vx + 2; ly = vy - r - 9; }
    else {
      const m = (deg / 2) * Math.PI / 180;
      lx = vx + (r + 24) * Math.cos(m); ly = vy - (r + 24) * Math.sin(m) + 5;
    }
    return '<svg class="s650ang" viewBox="0 0 170 126" aria-hidden="true">' + rays + arc +
      '<circle class="dot" cx="' + vx + '" cy="' + vy + '" r="3.2"/>' +
      '<text class="lab" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle">' + (lab === undefined ? ar(deg) + '°' : lab) + '</text>' +
      '</svg>';
  }

  /* ---------- الزاوية ورأسها ---------- */
  function vertexFig() {
    return '<svg class="s650ang" viewBox="0 0 170 126" aria-hidden="true">' +
      '<path class="ray" d="M24 104 L142 104"/><path class="ray" d="M24 104 L113 30"/>' +
      '<path class="arc" d="M54 104 A30 30 0 0 0 46.6 84"/>' +
      '<circle class="dot" cx="24" cy="104" r="4"/>' +
      '<text class="lab" x="30" y="122" text-anchor="middle">الرأس</text>' +
      '<text class="lab" x="86" y="96" text-anchor="middle">الضلع</text>' +
      '<text class="lab" x="52" y="52" text-anchor="middle">الضلع</text></svg>';
  }

  /* ---------- زاويتان على خط مستقيم ---------- */
  function lineFig(a) {
    const vx = 85, vy = 96, L = 78;
    const rad = a * Math.PI / 180;
    const x2 = vx + 70 * Math.cos(rad), y2 = vy - 70 * Math.sin(rad);
    const bx = vx + 26 * Math.cos(rad), by = vy - 26 * Math.sin(rad);
    const m1 = (a / 2) * Math.PI / 180, m2 = ((180 - a) / 2) * Math.PI / 180;
    return '<svg class="s650ang" style="max-width:210px" viewBox="0 0 170 120" aria-hidden="true">' +
      '<path class="ray" d="M' + (vx - L) + ' ' + vy + ' L' + (vx + L) + ' ' + vy + '"/>' +
      '<path class="ray" d="M' + vx + ' ' + vy + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '"/>' +
      '<path class="arc" d="M' + (vx + 26) + ' ' + vy + ' A26 26 0 0 0 ' + bx.toFixed(1) + ' ' + by.toFixed(1) + '"/>' +
      '<path class="arc" d="M' + (vx - 26) + ' ' + vy + ' A26 26 0 0 1 ' + bx.toFixed(1) + ' ' + by.toFixed(1) + '"/>' +
      '<circle class="dot" cx="' + vx + '" cy="' + vy + '" r="3"/>' +
      '<text class="lab" x="' + (vx + 46 * Math.cos(m1)).toFixed(1) + '" y="' + (vy - 46 * Math.sin(m1) + 5).toFixed(1) + '" text-anchor="middle">' + ar(a) + '°</text>' +
      '<text class="lab" x="' + (vx - 46 * Math.cos(m2)).toFixed(1) + '" y="' + (vy - 46 * Math.sin(m2) + 5).toFixed(1) + '" text-anchor="middle">' + ar(180 - a) + '°</text></svg>';
  }

  /* ---------- زوايا حول نقطة ---------- */
  function aroundFig(list) {
    const cx = 85, cy = 68, R = 58, r = 26;
    let out = '<svg class="s650ang" style="max-width:195px" viewBox="0 0 170 138" aria-hidden="true">';
    let acc = 0;
    const rays = [0];
    list.forEach(v => { acc += v; rays.push(acc); });
    rays.forEach(a => {
      const rad = a * Math.PI / 180;
      out += '<path class="ray" d="M' + cx + ' ' + cy + ' L' + (cx + R * Math.cos(rad)).toFixed(1) + ' ' + (cy - R * Math.sin(rad)).toFixed(1) + '"/>';
    });
    acc = 0;
    list.forEach(v => {
      const a1 = acc * Math.PI / 180, a2 = (acc + v) * Math.PI / 180;
      out += '<path class="arc" d="M' + (cx + r * Math.cos(a1)).toFixed(1) + ' ' + (cy - r * Math.sin(a1)).toFixed(1) +
        ' A' + r + ' ' + r + ' 0 ' + (v > 180 ? 1 : 0) + ' 0 ' + (cx + r * Math.cos(a2)).toFixed(1) + ' ' + (cy - r * Math.sin(a2)).toFixed(1) + '"/>';
      const mid = (acc + v / 2) * Math.PI / 180, rr = r + 17;
      out += '<text class="lab" x="' + (cx + rr * Math.cos(mid)).toFixed(1) + '" y="' + (cy - rr * Math.sin(mid) + 5).toFixed(1) + '" text-anchor="middle">' + ar(v) + '°</text>';
      acc += v;
    });
    out += '<circle class="dot" cx="' + cx + '" cy="' + cy + '" r="3"/>';
    return out + '</svg>';
  }

  /* ---------- المنقلة ---------- */
  function protFig(a, zero) {
    const cx = 170, cy = 176, R = 150;
    const ang = zero === 'l' ? 180 - a : a;
    let t = '', lo = '', li = '';
    for (let d = 0; d <= 180; d += 10) {
      const r = d * Math.PI / 180, L = d % 30 === 0 ? 16 : 9;
      const c = Math.cos(r), sn = Math.sin(r);
      t += '<line class="pr-t' + (d % 30 === 0 ? ' pr-tm' : '') + '" x1="' + (cx + R * c).toFixed(1) + '" y1="' + (cy - R * sn).toFixed(1) + '" x2="' + (cx + (R - L) * c).toFixed(1) + '" y2="' + (cy - (R - L) * sn).toFixed(1) + '"/>';
    }
    const lab = (x, y, val, cls) => {
      const s = ar(val), f = cls.indexOf('on') >= 0 ? 14 : 10;
      const dx2 = x + s.length * 0.56 * f / 2 + 0.10 * f;
      return '<text class="' + cls + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '">' + s + '</text>' +
        '<circle class="' + cls + '" cx="' + dx2.toFixed(1) + '" cy="' + (y - 0.88 * f).toFixed(1) + '" r="' + (0.13 * f).toFixed(1) + '"/>';
    };
    for (let d = 0; d <= 180; d += 30) {
      const r = d * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r);
      const dy = (d === 0 || d === 180) ? -7 : 4;
      const n2 = 180 - d, df = Math.abs(((d - ang) % 360 + 360) % 360);
      lo += lab(cx + 128 * c, cy - 128 * sn + dy, d, 'pr-lo' + (zero === 'l' ? '' : ' on'));
      if (df > 8 && df < 352) li += lab(cx + 86 * c, cy - 86 * sn + dy, n2, 'pr-li' + (zero === 'l' ? ' on' : ''));
    }
    const r = ang * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r);
    const sr = 66, sec = ang < 4 ? '' : '<path class="pr-sec" d="M' + cx + ' ' + cy + ' L' + (cx + sr) + ' ' + cy + ' A' + sr + ' ' + sr + ' 0 0 0 ' + (cx + sr * c).toFixed(1) + ' ' + (cy - sr * sn).toFixed(1) + ' Z"/>';
    return '<svg class="prsvg" viewBox="0 0 340 200" aria-hidden="true">' +
      '<path class="pr-arc" d="M20 176 A150 150 0 0 1 320 176 Z"/>' + t + sec +
      '<line class="pr-ray" x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 140 * c).toFixed(1) + '" y2="' + (cy - 140 * sn).toFixed(1) + '"/>' +
      '<line class="pr-base" x1="14" y1="176" x2="326" y2="176"/>' + lo + li +
      '<circle class="pr-dot" cx="' + (cx + 140 * c).toFixed(1) + '" cy="' + (cy - 140 * sn).toFixed(1) + '" r="5"/>' +
      '<circle class="pr-ctr" cx="' + cx + '" cy="' + cy + '" r="5"/></svg>';
  }

  /* ---------- المنقلة التفاعلية ---------- */
  function protW(host) {
    const w = document.createElement('div'); w.className = 's650prot'; host.appendChild(w);
    let a = 60;
    const PRE = [30, 45, 60, 90, 120, 150];
    w.innerHTML = '<div class="pr-fig"></div>' +
      '<div class="pr-rd">الزاوية = <b class="pr-num"></b></div>' +
      '<div class="pr-ctl"><button type="button" class="pr-b" data-d="5">+</button><button type="button" class="pr-b" data-d="-5">−</button></div>' +
      '<p class="pr-hint">كل ضغطة ٥ درجات</p>' +
      '<div class="pr-pre"></div><p class="pr-out"></p>';
    const fig = w.querySelector('.pr-fig'), num = w.querySelector('.pr-num'), pre = w.querySelector('.pr-pre'), out = w.querySelector('.pr-out');
    const deg = v => '<bdi class="prdg">' + ar(v) + '<i>°</i></bdi>';
    PRE.forEach(v => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pr-pb'; b.innerHTML = deg(v); b.onclick = () => { a = v; draw(); }; pre.appendChild(b); });
    Array.prototype.forEach.call(w.querySelectorAll('.pr-b'), b => { b.onclick = () => { a = Math.max(0, Math.min(180, a + (+b.dataset.d))); draw(); }; });
    function draw() {
      fig.innerHTML = protFig(a);
      num.innerHTML = deg(a);
      Array.prototype.forEach.call(pre.children, (b, i) => { b.className = 'pr-pb' + (PRE[i] === a ? ' on' : ''); });
      out.innerHTML = '<b>القراءة الصح من التدريج اللي بيبدأ من اليمين (البنفسجي): ' + ar(a) + ' درجة</b><br>' +
        '<span class="mut">التدريج التاني (التركوازي) بيقول ' + ar(180 - a) + ' درجة، ومتقريش منه، لأن الضلع الأول على صفر التدريج اليمين.</span>';
    }
    draw();
  }

  const BOW = '<span class="bow650">🎀</span>';
  const card = (name, lines) => '<section class="s650c">' + BOW + '<div class="nm">' + name + '</div>' + lines + '</section>';
  const txt = t => '<p class="ln"><span class="v">' + t + '</span></p>';
  const step = (n, t) => '<p class="stp"><span class="bdg">' + n + '</span><span class="stxt">' + t + '</span></p>';
  const chips = arr => '<div class="s650chips">' + arr.map(t => '<span>' + t + '</span>').join('') + '</div>';

  const TYPES = [['حادة', 50], ['قائمة', 90], ['منفرجة', 130], ['مستقيمة', 180], ['منعكسة', 235], ['كاملة', 360]];

  window.S650K = { BDI: BDI, D: D, ar: ar, TBL: TBL, angFig: angFig, vertexFig: vertexFig, lineFig: lineFig, aroundFig: aroundFig, protFig: protFig, protW: protW, card: card, txt: txt, step: step, chips: chips, TYPES: TYPES, BOW: BOW };
})();
 
