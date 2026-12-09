/* 🌸 محرك رسم مهارة «عناصر المثلث» (s5k5)
   رسومات SVG: مثلث بالرؤوس والأضلاع، المتوسط، الارتفاع، منصف الزاوية،
   العمود المنصف، والثلاثة مع بعض ونقطة التقاطع.
   الأرقام كلها عربي-هندي وبخط الموقع نفسه عشان ٥ و٦ و٧ يبانوا واضحين. */
(function () {
  const D = v => String(v).replace('-', '\u2212').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
  const deg = v => D(v) + '°';
  const f = n => Math.round(n * 10) / 10;
  const RLE = '\u202B', PDF = '\u202C';
  const rt = t => RLE + t + PDF;
  const ang = (v, p) => Math.atan2(-(p[1] - v[1]), p[0] - v[0]) * 180 / Math.PI;
  const pt = (v, a, r) => [v[0] + r * Math.cos(a * Math.PI / 180), v[1] - r * Math.sin(a * Math.PI / 180)];
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const midang = (a1, a2) => a1 + (((a2 - a1 + 540) % 360) - 180) / 2;
  const len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  const wide = t => t.replace(/[°\u202B\u202C]/g, '').length > 4;
  const line = (p, q, cls) => '<line class="' + (cls || 'seg') + '" x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '"/>';
  function arc(v, a1, a2, r, cls) {
    const d = ((a2 - a1 + 540) % 360) - 180;
    const p1 = pt(v, a1, r), p2 = pt(v, a1 + d, r);
    return '<path class="' + cls + '" d="M' + f(v[0]) + ' ' + f(v[1]) + ' L' + f(p1[0]) + ' ' + f(p1[1]) +
      ' A' + r + ' ' + r + ' 0 0 ' + (d > 0 ? 0 : 1) + ' ' + f(p2[0]) + ' ' + f(p2[1]) + ' Z"/>';
  }
  function txt(p, t, cls) {
    return '<text class="' + (cls || 'lb') + (wide(t) ? ' w' : '') + '" x="' + f(p[0]) + '" y="' + f(p[1] + 7) + '" text-anchor="middle">' + rt(t) + '</text>';
  }
  function lab(v, a1, a2, t, r, cls) {
    const d = ((a2 - a1 + 540) % 360) - 180, m = a1 + d / 2;
    return txt(pt(v, m, r), t, cls);
  }
  const wrap = (alt, body) => '<svg class="s55s" viewBox="0 0 340 250" width="340" height="250" role="img" aria-label="' + alt + '">' + body + '</svg>';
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
  function rmark(v, p, q, s, cls) {
    const p1 = pt(v, ang(v, p), s), p2 = pt(v, ang(v, q), s);
    const c = [p1[0] + p2[0] - v[0], p1[1] + p2[1] - v[1]];
    return '<path class="' + (cls || 'rm') + '" d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(c[0]) + ' ' + f(c[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + '"/>';
  }
  const P = o => ({ A: (o && o.A) || [146, 40], B: (o && o.B) || [46, 212], C: (o && o.C) || [302, 212] });
  const poly = p => '<polygon class="tri" points="' + f(p.A[0]) + ',' + f(p.A[1]) + ' ' + f(p.B[0]) + ',' + f(p.B[1]) + ' ' + f(p.C[0]) + ',' + f(p.C[1]) + '"/>';
  const foot = (v, p, q) => {
    const dx = q[0] - p[0], dy = q[1] - p[1], t = ((v[0] - p[0]) * dx + (v[1] - p[1]) * dy) / (dx * dx + dy * dy);
    return [p[0] + t * dx, p[1] + t * dy];
  };
  const names = (p, o) => {
    if (!o.nm) return '';
    const G = [(p.A[0] + p.B[0] + p.C[0]) / 3, (p.A[1] + p.B[1] + p.C[1]) / 3];
    const R = o.nmr || 23;
    const out = { A: [p.A, ang(G, p.A)], B: [p.B, ang(G, p.B)], C: [p.C, ang(G, p.C)] };
    return ['A', 'B', 'C'].map(k => txt(pt(out[k][0], out[k][1], R), o.nm[k], 'lb vn')).join('');
  };

  /* ---------- المثلث بالعناصر الأساسية ---------- */
  function tri(o) {
    o = o || {};
    const p = P(o);
    const b = [poly(p)];
    if (o.eq) ['AB', 'BC', 'CA'].forEach(k => {
      const S = { AB: [p.A, p.B], BC: [p.B, p.C], CA: [p.C, p.A] }[k];
      if (o.eq.indexOf(k) >= 0) b.push(tick(S[0], S[1], o.ticks || 1));
    });
    b.push(names(p, o));
    if (o.dots) [p.A, p.B, p.C].forEach(v => { b.push('<circle class="vx" cx="' + f(v[0]) + '" cy="' + f(v[1]) + '" r="3.2"/>'); });
    return wrap(o.alt || 'مثلث', b.join(''));
  }

  /* ---------- المتوسط: من الرأس أ إلى منتصف ب ج ---------- */
  function med(o) {
    o = o || {};
    const p = P(o), M = mid(p.B, p.C);
    const b = [poly(p), line(p.A, M, 'seg')];
    b.push(tick(p.B, M, 1), tick(M, p.C, 1));
    b.push('<circle class="vx" cx="' + f(M[0]) + '" cy="' + f(M[1]) + '" r="3.2"/>');
    b.push(txt([M[0] + 4, M[1] + 26], o.ml || 'د', 'lb vn'));
    b.push(names(p, o));
    return wrap(o.alt || 'مثلث فيه متوسط من الرأس إلى منتصف الضلع المقابل', b.join(''));
  }

  /* ---------- الارتفاع: من الرأس أ عمودي على ب ج ---------- */
  function alt(o) {
    o = o || {};
    const p = P(o), F = foot(p.A, p.B, p.C);
    const b = [poly(p), line(p.A, F, 'seg')];
    b.push(rmark(F, p.A, p.C, 11));
    b.push('<circle class="vx" cx="' + f(F[0]) + '" cy="' + f(F[1]) + '" r="3.2"/>');
    b.push(txt([F[0] - 22, F[1] + 27], o.ml || 'هـ', 'lb vn'));
    b.push(names(p, o));
    return wrap(o.alt || 'مثلث فيه ارتفاع من الرأس عمودي على الضلع المقابل', b.join(''));
  }

  /* ---------- منصف الزاوية: من الرأس أ ---------- */
  function bis(o) {
    o = o || {};
    const p = P(o);
    const lb = len(p.A, p.B), lc = len(p.A, p.C);
    const Dp = [p.B[0] + (p.C[0] - p.B[0]) * lb / (lb + lc), p.B[1] + (p.C[1] - p.B[1]) * lb / (lb + lc)];
    const b = [poly(p), line(p.A, Dp, 'seg')];
    const a1 = ang(p.A, p.B), a2 = ang(p.A, p.C), am = ang(p.A, Dp);
    b.push(arc(p.A, a1, am, 34, 'f0'), arc(p.A, am, a2, 34, 'f0'));
    const q1 = midang(a1, am), q2 = midang(am, a2);
    b.push(line(pt(p.A, q1, 29), pt(p.A, q1, 40), 'tk'), line(pt(p.A, q2, 29), pt(p.A, q2, 40), 'tk'));
    b.push('<circle class="vx" cx="' + f(Dp[0]) + '" cy="' + f(Dp[1]) + '" r="3.2"/>');
    b.push(txt([Dp[0] + 4, Dp[1] + 26], o.ml || 'د', 'lb vn'));
    b.push(names(p, o));
    return wrap(o.alt || 'مثلث فيه منصف للزاوية يقسمها إلى زاويتين متساويتين', b.join(''));
  }

  /* ---------- العمود المنصف للضلع ب ج ---------- */
  function pbis(o) {
    o = o || {};
    const p = P(o), M = mid(p.B, p.C);
    const b = [poly(p)];
    const d = [(p.C[0] - p.B[0]) / len(p.B, p.C), (p.C[1] - p.B[1]) / len(p.B, p.C)];
    const n = [-d[1], d[0]];
    const L = 78;
    b.push(line([M[0] - n[0] * L, M[1] - n[1] * L], [M[0] + n[0] * L, M[1] + n[1] * L], 'per'));
    b.push(rmark(M, [M[0] + d[0] * 20, M[1] + d[1] * 20], [M[0] + n[0] * 20, M[1] + n[1] * 20], 11));
    b.push(tick(p.B, M, 1), tick(M, p.C, 1));
    b.push('<circle class="vx" cx="' + f(M[0]) + '" cy="' + f(M[1]) + '" r="3.2"/>');
    b.push(txt([M[0] + 20, M[1] + 25], o.ml || 'م', 'lb vn'));
    b.push(names(p, o));
    return wrap(o.alt || 'مثلث والعمود المنصف لأحد أضلاعه', b.join(''));
  }

  /* ---------- الثلاثة مع بعض ونقطة تقاطعها ---------- */
  function three(kind, o) {
    o = o || {};
    const p = P(o);
    const V = { A: p.A, B: p.B, C: p.C };
    const side = { A: [p.B, p.C], B: [p.C, p.A], C: [p.A, p.B] };
    const seg = {}, ln = {};
    ['A', 'B', 'C'].forEach(k => {
      const v = V[k], s = side[k];
      if (kind === 'med') {
        const M = mid(s[0], s[1]);
        seg[k] = [v, M]; ln[k] = [v, M];
      } else if (kind === 'alt') {
        const Fp = foot(v, s[0], s[1]);
        seg[k] = [v, Fp]; ln[k] = [v, Fp];
      } else if (kind === 'bis') {
        const l1 = len(v, s[0]), l2 = len(v, s[1]);
        const Dp = [s[0][0] + (s[1][0] - s[0][0]) * l1 / (l1 + l2), s[0][1] + (s[1][1] - s[0][1]) * l1 / (l1 + l2)];
        seg[k] = [v, Dp]; ln[k] = [v, Dp];
      } else {
        const M = mid(s[0], s[1]);
        const d = [(s[1][0] - s[0][0]) / len(s[0], s[1]), (s[1][1] - s[0][1]) / len(s[0], s[1])];
        const n = [-d[1], d[0]], L = 96;
        seg[k] = [[M[0] - n[0] * L, M[1] - n[1] * L], [M[0] + n[0] * L, M[1] + n[1] * L]];
        ln[k] = seg[k];
      }
    });
    const inter = (a, b) => {
      const [p1, p2] = a, [p3, p4] = b;
      const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [p4[0] - p3[0], p4[1] - p3[1]];
      const den = d1[0] * d2[1] - d1[1] * d2[0];
      if (!den) return null;
      const t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / den;
      return [p1[0] + d1[0] * t, p1[1] + d1[1] * t];
    };
    const X = inter(ln.A, ln.B) || mid(p.B, p.C);
    const b = [poly(p)];
    ['A', 'B', 'C'].forEach(k => {
      b.push(line(seg[k][0], seg[k][1], kind === 'pbis' ? 'per' : 'seg'));
      const v = V[k], s2 = side[k], Dp = seg[k][1];
      if (kind === 'med') {
        b.push(tick(s2[0], Dp, 1, 'tk2'), tick(Dp, s2[1], 1, 'tk2'));
      } else if (kind === 'alt') {
        b.push(rmark(Dp, v, s2[1], 8, 'rm2'));
      } else if (kind === 'bis') {
        const a1 = ang(v, s2[0]), am = ang(v, Dp), a2 = ang(v, s2[1]);
        const q1 = midang(a1, am), q2 = midang(am, a2);
        b.push(arc(v, a1, am, 21, 'f2'), arc(v, am, a2, 21, 'f2'));
        b.push(line(pt(v, q1, 16), pt(v, q1, 26), 'tk2'), line(pt(v, q2, 16), pt(v, q2, 26), 'tk2'));
      } else {
        const M = mid(s2[0], s2[1]);
        const dl = len(s2[0], s2[1]) || 1;
        const d = [(s2[1][0] - s2[0][0]) / dl, (s2[1][1] - s2[0][1]) / dl];
        const n2 = [-d[1], d[0]];
        b.push(tick(s2[0], M, 1, 'tk2'), tick(M, s2[1], 1, 'tk2'));
        b.push(rmark(M, [M[0] + d[0] * 15, M[1] + d[1] * 15], [M[0] + n2[0] * 15, M[1] + n2[1] * 15], 8, 'rm2'));
      }
    });
    b.push('<circle class="vx2" cx="' + f(X[0]) + '" cy="' + f(X[1]) + '" r="4.6"/>');
    b.push(txt([X[0] + 20, X[1] + 26], o.xl || 'ن', 'lb vn'));
    b.push(names(p, Object.assign({}, o, { nmr: 29 })));
    return wrap(o.alt || 'المثلث وعناصره الثلاثة ونقطة تقاطعها', b.join(''));
  }

  const css = document.createElement('style');
  css.textContent = `.s55s{display:block;margin:8px auto;max-width:100%;height:auto}
.s55s .tri{fill:none;stroke:var(--deep);stroke-width:2.4;stroke-linejoin:round}
.s55s .seg{stroke:#8e2f5b;stroke-width:2.4;stroke-linecap:round}
.s55s .per{stroke:#8e2f5b;stroke-width:2.2;stroke-dasharray:7 5;stroke-linecap:round}
.s55s .tk{stroke:#8e2f5b;stroke-width:2.8;stroke-linecap:round}
.s55s .rm{fill:none;stroke:#8e2f5b;stroke-width:2}
.s55s .vx{fill:#8e2f5b}
.s55s .vx2{fill:#1f7a45}
.s55s .f0{fill:var(--s);opacity:.55}
.s55s .f2{fill:#f2a8c4;opacity:.55}
.s55s .tk2{stroke:#b8577f;stroke-width:1.9;stroke-linecap:round}
.s55s .rm2{fill:none;stroke:#b8577f;stroke-width:1.6}
.s55s .lb{font-weight:800;font-size:20px;font-family:inherit;fill:var(--deep)}
.s55s .lb.w{font-size:13px}
.s55s .lb.sd,.s55s .lb.vn{paint-order:stroke fill;stroke:#fff;stroke-width:4.5;stroke-linejoin:round}
.s55box{border:2px dashed var(--p);border-radius:18px;padding:10px 6px;margin:10px 0;background:#fff}
.sk55 .ex{direction:rtl;unicode-bidi:isolate}`;
  document.head.appendChild(css);

  window.S55G = { tri: tri, med: med, alt: alt, bis: bis, pbis: pbis, three: three, deg: deg, D: D, rt: rt };
})();
    
