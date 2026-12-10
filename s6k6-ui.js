/* 🌸 أدوات مهارة «الزوايا الموجبة والسالبة» (s6k6):
   المحاور وأسهم الدوران، والوضع القياسي، وكروت الملخص، والجدول. */
(function () {
  const ARD = '٠١٢٣٤٥٦٧٨٩';
  const ar = n => String(n).replace(/[0-9]/g, d => ARD[+d]);
  const BDI = h => '<bdi class="ex" dir="ltr">' + h + '</bdi>';
  const sgn = v => (v < 0 ? '−' : '+');
  const D = n => n + ' درجة';
  const DS = v => BDI(sgn(v) + ar(Math.abs(v))) + ' درجة';
  const DG = v => BDI(sgn(v) + ar(Math.abs(v)) + '°');

  const css = document.createElement('style');
  css.textContent = `.s660tbl{width:100%;border-collapse:separate;border-spacing:0;margin:10px 0 4px;font-weight:800;font-size:14px;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 3px 12px rgba(199,126,156,.14);direction:rtl}
.s660tbl th,.s660tbl td{padding:9px 4px;text-align:center;border-bottom:1px solid #FFDCEB}
.s660tbl thead th{background:var(--p);color:#fff;font-size:13px;text-shadow:0 1px 0 rgba(0,0,0,.28)}
.s660tbl tbody th{background:#FFEAF3;color:var(--deep);font-family:'Marhey',Tahoma,sans-serif;font-size:13.5px}
.s660tbl tbody tr:last-child td,.s660tbl tbody tr:last-child th{border-bottom:0}
.s660tbl tbody tr:nth-child(odd) td{background:#FFF7FB}
ol.stps{list-style:none;counter-reset:st;margin:8px 0 0;padding:0}
ol.stps li{counter-increment:st;position:relative;padding:0 28px 0 0;margin:0 0 7px;font-size:14px;font-weight:700;line-height:1.75}
ol.stps li::before{content:counter(st,arabic-indic);position:absolute;right:0;top:3px;width:21px;height:21px;border-radius:50%;background:#D1478C;color:#fff;font-family:'Marhey',Tahoma,sans-serif;font-size:12.5px;font-weight:800;display:flex;align-items:center;justify-content:center;line-height:1}
.s660c{position:relative;background:#FFB3D1;border:1px solid rgba(0,0,0,.10);border-radius:18px;padding:14px 12px 12px;margin:0}
.s660c .nm{font-family:'Marhey',Tahoma,sans-serif;font-size:16px;font-weight:800;color:#111;margin:0 0 8px;padding:0 0 6px 30px;border-bottom:1px solid rgba(0,0,0,.16);line-height:1.35}
.s660c .ln{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px;font-size:14px;color:#2B2B2B;font-weight:700;margin:0 0 5px;line-height:1.85}
.s660c .ln:last-child{margin-bottom:0}
.s660c .stp{display:flex;align-items:center;gap:8px;margin:0 0 7px;font-size:14px;font-weight:700;color:#2B2B2B;line-height:1.6}
.s660c .stp .bdg{flex:0 0 22px;width:22px;height:22px;border-radius:50%;background:#D1478C;color:#fff;font-family:'Marhey',Tahoma,sans-serif;font-size:12.5px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;line-height:1;box-shadow:0 1px 0 rgba(0,0,0,.12)}
.s660c .stp .stxt{min-width:0}
.s660c .bow660{position:absolute;top:10px;left:11px;font-size:19px;line-height:1}
.s660h{font-family:'Marhey',Tahoma,sans-serif;font-size:1.05rem;font-weight:700;color:var(--deep);margin:20px 2px 10px}
.s660box{border:2px dashed var(--p);border-radius:18px;padding:10px 6px;margin:10px 0;background:#fff}
.s660chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}
.s660chips span{background:#fff;border:2px solid var(--p);border-radius:999px;padding:5px 14px;font-weight:800;font-size:14px;color:var(--deep)}
.ax{display:block;width:100%;max-width:212px;height:auto;margin:0 auto}
.ax .axis{stroke:#4A2B85;stroke-width:1.7;fill:none}
.ax .ini{stroke:#7B4FB5;stroke-width:3.6;stroke-linecap:round;fill:none}
.ax .ter{stroke:#D1478C;stroke-width:3.6;stroke-linecap:round;fill:none}
.ax .arcp{stroke:#0B7A6B;stroke-width:2.6;fill:none;stroke-linecap:round}
.ax .arcn{stroke:#C2185B;stroke-width:4.4;fill:none;stroke-linecap:round}
.ax .raylab{font-family:'Cairo',Tahoma,sans-serif;font-weight:800;font-size:13px;fill:#4A2B85;paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linejoin:round}
.ax .dot{fill:#4A2B85}
.ax .lab{font-family:'Cairo','Segoe UI',Tahoma,sans-serif;font-weight:800;font-size:12px;fill:#4A2B85;direction:ltr;unicode-bidi:isolate;transform:none;writing-mode:horizontal-tb}
.ax .cap{font-family:'Cairo',Tahoma,sans-serif;font-weight:800;font-size:9.5px;fill:#8A5C72}
.ax .alab{font-family:'Cairo',Tahoma,sans-serif;font-weight:800;font-size:13.5px;paint-order:stroke;stroke:#fff;stroke-width:3.6;stroke-linejoin:round;direction:ltr;unicode-bidi:isolate;transform:none}
.ax .alab.p{fill:#0B7A6B}.ax .alab.n{fill:#C2185B}
.axcap{text-align:center;font-size:12px;font-weight:800;color:#A3175A;margin:2px 0 0;line-height:1.5}
.rw{background:#fff;border:2px solid var(--s);border-radius:20px;padding:10px 8px;margin:8px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.rw .rwf{background:var(--bg);border-radius:16px;padding:2px 0}
.rw .rwn{text-align:center;font-family:'Marhey',Tahoma,sans-serif;font-size:20px;font-weight:800;color:var(--deep);margin:8px 0 0;line-height:1.6}
.rw .rww{text-align:center;font-weight:800;font-size:13px;color:#A3175A;margin:2px 0 0}
.rw .rwb{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 0}
.rw .rwb button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 4px;font-weight:800;font-size:15px;font-family:inherit;color:var(--ink);cursor:pointer;min-height:44px}
.rw .rwh{text-align:center;font-size:12px;font-weight:800;color:#8A5C72;margin:6px 0 0}
.rw .rwp{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0 0}
.rw .rwp button{border:2px solid var(--p);background:#fff;border-radius:999px;padding:5px 12px;font-weight:800;font-size:13px;color:var(--deep);font-family:inherit;cursor:pointer}
.rw .rwp button.on{background:var(--p);color:#fff}`;
  document.head.appendChild(css);

  const TBL = (head, rows) => '<table class="s660tbl">' +
    (head ? '<thead><tr>' + head.map(c => '<th>' + c + '</th>').join('') + '</tr></thead>' : '') +
    '<tbody>' + rows.map(r => '<tr>' + r.map((c, i) => i === 0 ? '<th>' + c + '</th>' : '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table>';

  const BOW = '<span class="bow660">🎀</span>';
  const card = (name, lines) => '<section class="s660c">' + BOW + '<div class="nm">' + name + '</div>' + lines + '</section>';
  const txt = t => '<p class="ln"><span class="v">' + t + '</span></p>';
  const step = (n, t) => '<p class="stp"><span class="bdg">' + n + '</span><span class="stxt">' + t + '</span></p>';
  const chips = arr => '<div class="s660chips">' + arr.map(t => '<span>' + t + '</span>').join('') + '</div>';

  const tip = (x1, y1, x2, y2, s, fill) => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const p1x = x2 - s * Math.cos(a - 0.5), p1y = y2 - s * Math.sin(a - 0.5);
    const p2x = x2 - s * Math.cos(a + 0.5), p2y = y2 - s * Math.sin(a + 0.5);
    return '<path d="M' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' L' + p1x.toFixed(1) + ' ' + p1y.toFixed(1) + ' L' + p2x.toFixed(1) + ' ' + p2y.toFixed(1) + ' Z" fill="' + fill + '"/>';
  };

  /* ---------- رسم زاوية في الوضع القياسي (موجبة أو سالبة) ---------- */
  function axFig(a, o) {
    o = o || {};
    const cx = 110, cy = 112, R = 82, RA = 42, RT = 70;
    const rad = a * Math.PI / 180, pos = a >= 0;
    const px = cx + RT * Math.cos(rad), py = cy - RT * Math.sin(rad);
    let s = '<svg class="ax" viewBox="0 0 220 224" aria-hidden="true">';
    s += '<path class="axis" d="M20 ' + cy + ' L' + (cx + R + 4) + ' ' + cy + '"/>' + tip(cx + R, cy, cx + R + 10, cy, 6, '#4A2B85');
    s += '<path class="axis" d="M' + cx + ' ' + (cy + R) + ' L' + cx + ' ' + (cy - R - 4) + '"/>' + tip(cx, cy - R, cx, cy - R - 10, 6, '#4A2B85');
    s += '<text class="lab" x="' + (cx + R + 13) + '" y="' + (cy + 14) + '">x</text>';
    s += '<text class="lab" x="' + (cx + 7) + '" y="' + (cy - R - 12) + '">y</text>';
    s += '<path class="ini" d="M' + cx + ' ' + cy + ' L' + (cx + RT) + ' ' + cy + '"/>';
    if (o.lab2) {
      s += '<text class="raylab" x="152" y="' + (cy + 21) + '" text-anchor="middle">الضلع</text>' +
        '<text class="raylab" x="152" y="' + (cy + 35) + '" text-anchor="middle">الابتدائي</text>';
    }
    if (Math.abs(a) > 0.5) {
      s += '<path class="ter" d="M' + cx + ' ' + cy + ' L' + px.toFixed(1) + ' ' + py.toFixed(1) + '"/>' +
        tip(cx + (RT - 9) * Math.cos(rad), cy - (RT - 9) * Math.sin(rad), px, py, 7, '#D1478C');
      const ex = cx + RA * Math.cos(rad), ey = cy - RA * Math.sin(rad);
      s += '<path class="' + (pos ? 'arcp' : 'arcn') + '" d="M' + (cx + RA) + ' ' + cy + ' A' + RA + ' ' + RA + ' 0 ' + (Math.abs(a) > 180 ? 1 : 0) + ' ' + (pos ? 0 : 1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '"/>';
      const tx = pos ? -Math.sin(rad) : Math.sin(rad), ty = pos ? -Math.cos(rad) : Math.cos(rad);
      s += tip(ex - tx * 7, ey - ty * 7, ex + tx * 3, ey + ty * 3, 7, pos ? '#0B7A6B' : '#C2185B');
      const m = rad / 2, lx = cx + (RA + 21) * Math.cos(m), ly = cy - (RA + 21) * Math.sin(m) + 5;
      const lab = o.lab === undefined ? sgn(a) + ar(Math.abs(a)) + '°' : o.lab;
      s += '<text class="alab ' + (pos ? 'p' : 'n') + '" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle">' + lab + '</text>';
      if (o.lab2) {
        const c1 = Math.cos(rad), s1 = Math.sin(rad); let anx = 'start', lx2 = px + 12, ly2 = py - 10;
        if (Math.abs(s1) < 0.15 && c1 < 0) { anx = 'middle'; lx2 = px; ly2 = py - 30; }
        else if (s1 > 0.15) { if (c1 > 0) { anx = 'start'; lx2 = px + 12; ly2 = py - 10; } else { anx = 'end'; lx2 = px - 12; ly2 = py - 10; } }
        else if (c1 > 0.15) { anx = 'start'; lx2 = px + 12; ly2 = py + 4; }
        else { anx = 'start'; lx2 = px + 12; ly2 = py + 18; }
        s += '<text class="raylab" x="' + lx2.toFixed(1) + '" y="' + ly2.toFixed(1) + '" text-anchor="' + anx + '">الضلع</text>' +
          '<text class="raylab" x="' + lx2.toFixed(1) + '" y="' + (ly2 + 14).toFixed(1) + '" text-anchor="' + anx + '">النهائي</text>';
      }
    } else {
      s += '<text class="alab p" x="' + (cx + RA + 6) + '" y="' + (cy - 8) + '" text-anchor="start">' + (o.lab === undefined ? '٠°' : o.lab) + '</text>';
    }
    s += '<circle class="dot" cx="' + cx + '" cy="' + cy + '" r="3.4"/>';
    return s + '</svg>' + (o.cap2 ? '<p class="axcap">' + o.cap2 + '</p>' : '');
  }

  /* ---------- ويدجت: حرّكي الضلع وشوفي الإشارة ---------- */
  function rotW(box) {
    const wrap = document.createElement('div'); wrap.className = 'rw'; box.appendChild(wrap);
    let a = 60;
    const PRE = [-180, -120, -90, -45, 45, 90, 120, 180];
    wrap.innerHTML = '<div class="rwf"></div><p class="rwn"></p><p class="rww"></p>' +
      '<div class="rwb"><button type="button" data-d="15">عكس عقارب الساعة +١٥°</button><button type="button" data-d="-15">مع عقارب الساعة −١٥°</button></div>' +
      '<p class="rwh">كل ضغطة ١٥ درجة</p><div class="rwp"></div>';
    const fig = wrap.querySelector('.rwf'), num = wrap.querySelector('.rwn'), word = wrap.querySelector('.rww'), pre = wrap.querySelector('.rwp');
    PRE.forEach(v => {
      const b = document.createElement('button'); b.type = 'button'; b.innerHTML = DG(v);
      b.onclick = () => { a = v; draw(); };
      pre.appendChild(b);
    });
    wrap.querySelectorAll('.rwb button').forEach(b => { b.onclick = () => { a = Math.max(-180, Math.min(180, a + (+b.dataset.d))); draw(); }; });
    function draw() {
      fig.innerHTML = axFig(a, { cap1: '' });
      num.innerHTML = 'الزاوية = ' + DG(a);
      word.textContent = a === 0 ? 'صفر: مفيش دوران' : (a > 0 ? 'موجبة: الدوران عكس عقارب الساعة' : 'سالبة: الدوران مع عقارب الساعة');
      pre.querySelectorAll('button').forEach((b, i) => { b.className = PRE[i] === a ? 'on' : ''; });
    }
    draw();
  }

  window.S660K = { ar: ar, BDI: BDI, sgn: sgn, D: D, DS: DS, DG: DG, TBL: TBL, card: card, txt: txt, step: step, chips: chips, BOW: BOW, axFig: axFig, rotW: rotW };
})();
     
