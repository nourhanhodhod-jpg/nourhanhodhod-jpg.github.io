/* 🌸 محرك رسم مهارة «التطابق والتشابه» (s5k6)
   رسمتين جنب بعض: مثلثان متطابقان، ومثلثان متشابهان، وعلامات كل شرط
   (ض ض ض، ض ز ض، ز ض ز، الوتر وضلع، ز ز) على المثلثين مع بعض.
   الأرقام كلها عربي-هندي وبخط الموقع نفسه عشان تبان واضحة. */
(function () {
  const D = v => String(v).replace('-', '\u2212').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
  const deg = v => D(v) + '°';
  const f = n => Math.round(n * 10) / 10;
  const RLE = '\u202B', PDF = '\u202C';
  const rt = t => RLE + t + PDF;
  const ang = (v, p) => Math.atan2(-(p[1] - v[1]), p[0] - v[0]) * 180 / Math.PI;
  const pt = (v, a, r) => [v[0] + r * Math.cos(a * Math.PI / 180), v[1] - r * Math.sin(a * Math.PI / 180)];
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  const wide = t => t.replace(/[°\u202B\u202C\s]/g, '').length > 4;
  const line = (p, q, cls) => '<line class="' + (cls || 'seg') + '" x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '"/>';
  const G3 = p => [(p.A[0] + p.B[0] + p.C[0]) / 3, (p.A[1] + p.B[1] + p.C[1]) / 3];
  const wrap = (alt, body) => '<svg class="s66s" viewBox="-26 18 404 224" width="404" height="224" role="img" aria-label="' + alt + '">' + body + '</svg>';
  const poly = p => '<polygon class="tri" points="' + f(p.A[0]) + ',' + f(p.A[1]) + ' ' + f(p.B[0]) + ',' + f(p.B[1]) + ' ' + f(p.C[0]) + ',' + f(p.C[1]) + '"/>';

  function txt(p, t, cls) {
    return '<text class="' + (cls || 'lb') + (wide(t) ? ' w' : '') + '" x="' + f(p[0]) + '" y="' + f(p[1] + 7) + '" text-anchor="middle">' + rt(t) + '</text>';
  }
  /* علامات تساوي الأضلاع: n شرطة على منتصف الضلع */
  function tick(p, q, n, cls) {
    const m = mid(p, q), a = Math.atan2(q[1] - p[1], q[0] - p[0]);
    const nx = Math.cos(a + Math.PI / 2), ny = Math.sin(a + Math.PI / 2);
    const k = n || 1; let o = '';
    for (let i = 0; i < k; i++) {
      const off = (i - (k - 1) / 2) * 6;
      const cx = m[0] + Math.cos(a) * off, cy = m[1] + Math.sin(a) * off;
      o += line([cx - nx * 5, cy - ny * 5], [cx + nx * 5, cy + ny * 5], cls || 'tk');
    }
    return o;
  }
  function arc(v, a1, a2, r, cls) {
    const d = ((a2 - a1 + 540) % 360) - 180;
    const p1 = pt(v, a1, r), p2 = pt(v, a1 + d, r);
    return '<path class="' + cls + '" d="M' + f(v[0]) + ' ' + f(v[1]) + ' L' + f(p1[0]) + ' ' + f(p1[1]) +
      ' A' + r + ' ' + r + ' 0 0 ' + (d > 0 ? 0 : 1) + ' ' + f(p2[0]) + ' ' + f(p2[1]) + ' Z"/>';
  }
  /* علامات تساوي الزوايا: قوس + n شرطة عليه */
  function amark(v, a1, a2, r, n) {
    const d = ((a2 - a1 + 540) % 360) - 180;
    const p1 = pt(v, a1, r), p2 = pt(v, a1 + d, r);
    let o = '<path class="ar" d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' A' + r + ' ' + r + ' 0 0 ' + (d > 0 ? 0 : 1) + ' ' + f(p2[0]) + ' ' + f(p2[1]) + '"/>';
    const k = n || 1, m = a1 + d / 2, step = 7 * 180 / (Math.PI * r);
    for (let i = 0; i < k; i++) {
      const a = m + (i - (k - 1) / 2) * step;
      o += line(pt(v, a, r - 6), pt(v, a, r + 6), 'tk');
    }
    return o;
  }
  function rmark(v, p, q, s, cls) {
    const p1 = pt(v, ang(v, p), s), p2 = pt(v, ang(v, q), s);
    const c = [p1[0] + p2[0] - v[0], p1[1] + p2[1] - v[1]];
    return '<path class="' + (cls || 'rm') + '" d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(c[0]) + ' ' + f(c[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + '"/>';
  }
  function names(p, nm, r, lg) {
    const g = G3(p);
    return ['A', 'B', 'C'].map(k => txt(pt(p[k], ang(g, p[k]), r || 18), nm[k], 'lb vn' + (lg ? ' lg' : ''))).join('');
  }
  /* اسم الضلع بره المثلث، عمودي على الضلع وفي اتجاه بعيد عن المركز */
  function slab(p, q, t, g, d) {
    const m = mid(p, q), a = Math.atan2(q[1] - p[1], q[0] - p[0]);
    let nx = Math.cos(a + Math.PI / 2), ny = Math.sin(a + Math.PI / 2);
    if ((m[0] - g[0]) * nx + (m[1] - g[1]) * ny < 0) { nx = -nx; ny = -ny; }
    return txt([m[0] + nx * (d || 18), m[1] + ny * (d || 18)], t, 'lb sd');
  }

  const C1 = { A: [174, 58], B: [116, 192], C: [232, 192] };
  const L1 = { A: [62, 52], B: [22, 180], C: [128, 180] };
  const R1 = { A: [278, 52], B: [318, 180], C: [212, 180] };
  const RL = { A: [40, 132], B: [40, 196], C: [120, 196] };
  const RR = { A: [300, 132], B: [300, 196], C: [220, 196] };
  const L2 = { A: [20, 136], B: [20, 196], C: [100, 196] };
  const R2 = { A: [184, 80], B: [184, 200], C: [344, 200] };
  const NM1 = { A: 'أ', B: 'ب', C: 'ج' }, NM2 = { A: 'د', B: 'هـ', C: 'و' };

  function tri(o) {
    o = o || {};
    const p = o.P || C1;
    const b = [poly(p), names(p, o.nm || NM1, o.r || 20)];
    if (o.dots) [p.A, p.B, p.C].forEach(v => b.push('<circle class="vx" cx="' + f(v[0]) + '" cy="' + f(v[1]) + '" r="3.2"/>'));
    return wrap(o.alt || 'مثلث', b.join(''));
  }

  /* ---------- مثلثان مع بعض وعلامات متناظرة على الاتنين ---------- */
  function pair(P, Q, marks, o) {
    o = o || {};
    const b = [poly(P), poly(Q)];
    const gP = G3(P), gQ = G3(Q);
    const S = (p, k) => k === 'AB' ? [p.A, p.B] : k === 'BC' ? [p.B, p.C] : [p.C, p.A];
    const V = (p, k) => p[k];
    const O = (p, k) => k === 'A' ? [p.B, p.C] : k === 'B' ? [p.C, p.A] : [p.A, p.B];
    marks.forEach(m => {
      [[P, gP, m.lab, m.d], [Q, gQ, m.lab2, m.d2]].forEach(sd => {
        const p = sd[0], g = sd[1], lb = sd[2], dd = sd[3];
        if (m.t === 'side') {
          const s = S(p, m.k);
          b.push(tick(s[0], s[1], m.n || 1));
          if (lb) b.push(slab(s[0], s[1], lb, g, dd || 18));
        } else {
          const v = V(p, m.k), o2 = O(p, m.k);
          const a1 = ang(v, o2[0]), a2 = ang(v, o2[1]);
          const r = m.r || 24;
          if (m.sq) b.push(rmark(v, o2[0], o2[1], r * 0.62));
          else {
            if (m.fill) b.push(arc(v, a1, a2, r, 'f0'));
            b.push(amark(v, a1, a2, r, m.n || 1));
          }
        }
      });
    });
    b.push(names(P, o.nmP || NM1, o.r1 || 17, o.lg), names(Q, o.nmQ || NM2, o.r2 || 17, o.lg));
    return wrap(o.alt || 'مثلثان', b.join(''));
  }

  /* ---------- متطابقان: نفس الشكل ونفس الحجم ---------- */
  function cong(o) {
    o = o || {};
    const mk = o.marks || [
      { t: 'side', k: 'AB', n: 1 }, { t: 'side', k: 'BC', n: 2 }, { t: 'side', k: 'CA', n: 3 },
      { t: 'ang', k: 'A', n: 1, fill: true }
    ];
    return pair(L1, R1, mk, Object.assign({ alt: 'مثلثان متطابقان، أضلاعهما المتناظرة متساوية وزواياهما المتناظرة متساوية' }, o));
  }

  /* ---------- متشابهان: نفس الشكل وحجم مختلف (النسبة ١ : ٢) ---------- */
  function sim(o) {
    o = o || {};
    const mk = o.marks || [
      { t: 'side', k: 'AB', n: 1, lab: '٣', lab2: '٦', d: 15 },
      { t: 'side', k: 'BC', n: 2, lab: '٤', lab2: '٨', d: 15 },
      { t: 'side', k: 'CA', n: 3, lab: '٥', lab2: '١٠', d: 24 },
      { t: 'ang', k: 'B', sq: true, r: 20 }, { t: 'ang', k: 'A', n: 1, fill: true, r: 22 }
    ];
    return pair(L2, R2, mk, Object.assign({ r1: 22, r2: 24, lg: 1, alt: 'مثلثان متشابهان، زواياهما المتناظرة متساوية وأضلاعهما المتناظرة متناسبة' }, o));
  }

  /* ---------- شروط التطابق ---------- */
  const CRI = {
    sss: [{ t: 'side', k: 'AB', n: 1 }, { t: 'side', k: 'BC', n: 2 }, { t: 'side', k: 'CA', n: 3 }],
    sas: [{ t: 'side', k: 'AB', n: 1 }, { t: 'side', k: 'CA', n: 2 }, { t: 'ang', k: 'A', n: 1, fill: true }],
    asa: [{ t: 'ang', k: 'B', n: 1, fill: true }, { t: 'ang', k: 'C', n: 2, fill: true }, { t: 'side', k: 'BC', n: 1 }],
    rhs: [{ t: 'ang', k: 'B', sq: true }, { t: 'side', k: 'CA', n: 2 }, { t: 'side', k: 'AB', n: 1 }]
  };
  const CRIT = {
    sss: 'مثلثان متطابقان بشرط ضلع – ضلع – ضلع: الأضلاع الثلاثة المتناظرة متساوية',
    sas: 'مثلثان متطابقان بشرط ضلع – زاوية – ضلع: ضلعان والزاوية المحصورة بينهما',
    asa: 'مثلثان متطابقان بشرط زاوية – ضلع – زاوية: زاويتان والضلع المحصور بينهما',
    rhs: 'مثلثان قائمان متطابقان: الوتر وأحد الضلعين القائمين متساويان'
  };
  function crit(kind, o) {
    o = o || {};
    const rt = kind === 'rhs';
    return pair(rt ? RL : L1, rt ? RR : R1, CRI[kind] || CRI.sss, Object.assign({ alt: CRIT[kind] || 'شرط تطابق' }, o));
  }

  /* ---------- شروط التشابه ---------- */
  const SCR = {
    aa: [{ t: 'ang', k: 'A', n: 1, fill: true }, { t: 'ang', k: 'C', n: 2, fill: true }],
    sas: [{ t: 'side', k: 'AB', n: 1, lab: '٣', lab2: '٦', d: 15 }, { t: 'side', k: 'BC', n: 2, lab: '٤', lab2: '٨', d: 15 }, { t: 'ang', k: 'B', sq: true, r: 20 }],
    sss: [{ t: 'side', k: 'AB', n: 1, lab: '٣', lab2: '٦', d: 15 }, { t: 'side', k: 'BC', n: 2, lab: '٤', lab2: '٨', d: 15 }, { t: 'side', k: 'CA', n: 3, lab: '٥', lab2: '١٠', d: 24 }]
  };
  const SCRT = {
    aa: 'مثلثان متشابهان بشرط زاوية – زاوية: زاويتان متساويتان',
    sas: 'مثلثان متشابهان بشرط ضلع – زاوية – ضلع: ضلعان متناسبان والزاوية المحصورة متساوية',
    sss: 'مثلثان متشابهان بشرط ضلع – ضلع – ضلع: الأضلاع الثلاثة متناسبة'
  };
  function scrit(kind, o) {
    o = o || {};
    return pair(L2, R2, SCR[kind] || SCR.aa, Object.assign({ r1: 22, r2: 24, lg: 1, alt: SCRT[kind] || 'شرط تشابه' }, o));
  }

  const css = document.createElement('style');
  css.textContent = `.s66s{display:block;margin:8px auto;max-width:100%;height:auto}
.s66s .tri{fill:none;stroke:var(--deep);stroke-width:2.4;stroke-linejoin:round}
.s66s .seg{stroke:#8e2f5b;stroke-width:2.4;stroke-linecap:round}
.s66s .tk{stroke:#8e2f5b;stroke-width:2.6;stroke-linecap:round}
.s66s .ar{fill:none;stroke:#8e2f5b;stroke-width:1.9}
.s66s .rm{fill:none;stroke:#8e2f5b;stroke-width:2}
.s66s .vx{fill:#8e2f5b}
.s66s .f0{fill:var(--s);opacity:.65}
.s66s .lb{font-weight:800;font-size:20px;font-family:inherit;fill:var(--deep)}
.s66s .lb.w{font-size:13px}
.s66s .lb.vn.lg{font-size:26px}
.s66s .lb.sd,.s66s .lb.vn{paint-order:stroke fill;stroke:#fff;stroke-width:3.5;stroke-linejoin:round}
.s66s .lb.vn{font-family:Tahoma,'Geeza Pro','SF Arabic',sans-serif;font-weight:700}
.s66box{border:2px dashed var(--p);border-radius:18px;padding:10px 6px;margin:10px 0;background:#fff}
.sk56 .ex{direction:rtl;unicode-bidi:isolate}`;
  document.head.appendChild(css);

  window.S56G = { tri: tri, cong: cong, sim: sim, crit: crit, scrit: scrit, deg: deg, D: D, rt: rt };
})();
    
