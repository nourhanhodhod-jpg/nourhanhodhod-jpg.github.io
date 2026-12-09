/* 🌸 محرك رسم مهارة «أنواع المثلثات وخواصها» (s5k4)
   رسومات SVG: مثلث بعلامات تساوي الأضلاع، متساوي الساقين بالعمود النازل،
   قائم الزاوية بالوتر، وأنواع حسب الزوايا. الأرقام كلها عربي-هندي،
   وبخط الموقع نفسه (مش خط النظام) عشان ٥ و٦ و٧ يبانوا واضحين. */
(function () {
  const D = v => String(v).replace('-', '\u2212').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
  const deg = v => D(v) + '°';
  const f = n => Math.round(n * 10) / 10;
  const RLE = '\u202B', PDF = '\u202C';
  const rt = t => RLE + t + PDF;
  const ang = (v, p) => Math.atan2(-(p[1] - v[1]), p[0] - v[0]) * 180 / Math.PI;
  const pt = (v, a, r) => [v[0] + r * Math.cos(a * Math.PI / 180), v[1] - r * Math.sin(a * Math.PI / 180)];
  const line = (p, q, cls) => '<line class="' + (cls || 'ray') + '" x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '"/>';
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const wide = t => t.replace(/[°\u202B\u202C]/g, '').length > 4;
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
  const wrap = (w, h, alt, body) => '<svg class="s54s" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + alt + '">' + body + '</svg>';
  function tick(p, q, n) {
    const m = mid(p, q), a = Math.atan2(q[1] - p[1], q[0] - p[0]);
    const nx = Math.cos(a + Math.PI / 2), ny = Math.sin(a + Math.PI / 2);
    const k = n || 1; let o = '';
    for (let i = 0; i < k; i++) {
      const off = (i - (k - 1) / 2) * 6;
      const cx = m[0] + Math.cos(a) * off, cy = m[1] + Math.sin(a) * off;
      o += line([cx - nx * 5, cy - ny * 5], [cx + nx * 5, cy + ny * 5], 'tk');
    }
    return o;
  }
  function rmark(v, p, q, s) {
    const p1 = pt(v, ang(v, p), s), p2 = pt(v, ang(v, q), s);
    const c = [p1[0] + p2[0] - v[0], p1[1] + p2[1] - v[1]];
    return '<path class="rm" d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(c[0]) + ' ' + f(c[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + '"/>';
  }
  /* مثلث: v زوايا، nm أسماء الرؤوس، sd أطوال الأضلاع، eq علامات تساوي، rt زاوية قائمة، perp عمود نازل */
  function tri(o) {
    o = o || {};
    const A = o.A || [170, 34], B = o.B || [40, 206], C = o.C || [300, 206];
    const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    const V = { A: [A, B, C], B: [B, A, C], C: [C, A, B] };
    const S = { AB: [A, B], BC: [B, C], CA: [C, A] };
    const b = ['<polygon class="tri" points="' + f(A[0]) + ',' + f(A[1]) + ' ' + f(B[0]) + ',' + f(B[1]) + ' ' + f(C[0]) + ',' + f(C[1]) + '"/>'];
    if (o.perp) {
      const M = mid(B, C);
      b.push(line(A, M, 'dash'));
      b.push(rmark(M, A, C, 14));
      b.push(tick(B, M, 1)); b.push(tick(M, C, 1));
    }
    ['A', 'B', 'C'].forEach(k => {
      const v = V[k][0], a1 = ang(v, V[k][1]), a2 = ang(v, V[k][2]);
      const hi = (o.hi || []).indexOf(k) >= 0;
      b.push(arc(v, a1, a2, o.r || 26, hi ? 'f1' : 'f0'));
      const val = (o.v && o.v[k] != null) ? o.v[k] : '';
      if (val) b.push(lab(v, a1, a2, val, hi ? (o.rl || 52) : (o.rl2 || 46), hi ? 'lb hi' : 'lb'));
      if (o.nm && o.nm[k]) b.push(txt(pt(v, ang(v, G), o.nmr || 26), o.nm[k], 'lb vn'));
    });
    if (o.rt) { const k = o.rt; b.push(rmark(V[k][0], V[k][1], V[k][2], 16)); }
    (o.eq || []).forEach(k => { if (S[k]) b.push(tick(S[k][0], S[k][1], o.ticks || 1)); });
    Object.keys(o.sd || {}).forEach(k => {
      if (!S[k]) return;
      const p = S[k][0], q = S[k][1], m = mid(p, q);
      const dx = m[0] - G[0], dy = m[1] - G[1];
      const d = Math.hypot(dx, dy) || 1, off = (o.eq || []).indexOf(k) >= 0 ? (o.sdo2 || 40) : (o.sdo || 34);
      b.push(txt([m[0] + dx / d * off, m[1] + dy / d * off], o.sd[k], 'lb sd'));
    });
    if (o.dots) ['A', 'B', 'C'].forEach(k => { const p = V[k][0]; b.push('<circle class="vx" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="3"/>'); });
    return wrap(340, 250, o.alt || 'مثلث', b.join(''));
  }
  /* مثلث مرسوم بزواياه الحقيقية: زاوية الرأس a، وزاويتي القاعدة b و g */
  function fit(a, b, g, o) {
    const L = 236, x0 = 52, yb = 208, rad = d => d * Math.PI / 180;
    const h = L / (1 / Math.tan(rad(b)) + 1 / Math.tan(rad(g)));
    const A = [x0 + h / Math.tan(rad(b)), yb - h];
    return tri(Object.assign({ A: A, B: [x0, yb], C: [x0 + L, yb] }, o || {}));
  }
  const css = document.createElement('style');
  css.textContent = `.s54s{display:block;margin:8px auto;max-width:100%;height:auto}
.s54s .tri{fill:none;stroke:var(--deep);stroke-width:2.4;stroke-linejoin:round}
.s54s .ray{stroke:var(--deep);stroke-width:2.4;stroke-linecap:round}
.s54s .tk{stroke:var(--deep);stroke-width:2.8;stroke-linecap:round}
.s54s .dash{stroke:var(--deep);stroke-width:2;stroke-dasharray:6 5;stroke-linecap:round}
.s54s .rm{fill:none;stroke:var(--deep);stroke-width:2}
.s54s .vx{fill:var(--deep)}
.s54s .f0{fill:var(--s);opacity:.5}
.s54s .f1{fill:#f2a8c4;opacity:.7}
.s54s .lb{font-weight:800;font-size:20px;font-family:inherit;fill:var(--deep)}
.s54s .lb.hi{fill:#8e2f5b}
.s54s .lb.w{font-size:13px}
.s54s .lb.sd,.s54s .lb.vn{paint-order:stroke fill;stroke:#fff;stroke-width:4.5;stroke-linejoin:round}
.s54box{border:2px dashed var(--p);border-radius:18px;padding:10px 6px;margin:10px 0;background:#fff}
.sk54 .ex{direction:rtl;unicode-bidi:isolate}`;
  document.head.appendChild(css);
  window.S54G = { tri: tri, fit: fit, deg: deg, D: D, rt: rt };
})();
    
