/* 🌸 محرك رسم مهارة «مجموع زوايا المثلث» (s5k3)
   رسومات SVG حقيقية: مثلث بأضلاعه وزواياه، ومثلث بضلع ممتد والزاوية الخارجية،
   ومثلث متساوي الساقين. الأرقام كلها عربي-هندي.
   الترتيب داخل أي مقدار جبري بيتظبط من اليمين للشمال (bdi باتجاه rtl). */
(function () {
  const D = v => String(v).replace('-', '\u2212').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
  const deg = v => D(v) + '°';
  const f = n => Math.round(n * 10) / 10;
  const RLE = '\u202B', PDF = '\u202C';
  const rt = t => RLE + t + PDF;
  const ang = (v, p) => Math.atan2(-(p[1] - v[1]), p[0] - v[0]) * 180 / Math.PI;
  const pt = (v, a, r) => [v[0] + r * Math.cos(a * Math.PI / 180), v[1] - r * Math.sin(a * Math.PI / 180)];
  const seg = (p, q) => '<line class="ray" x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '"/>';
  function arc(v, a1, a2, r, cls) {
    const d = ((a2 - a1 + 540) % 360) - 180;
    const p1 = pt(v, a1, r), p2 = pt(v, a1 + d, r);
    return '<path class="' + cls + '" d="M' + f(v[0]) + ' ' + f(v[1]) + ' L' + f(p1[0]) + ' ' + f(p1[1]) +
      ' A' + r + ' ' + r + ' 0 0 ' + (d > 0 ? 0 : 1) + ' ' + f(p2[0]) + ' ' + f(p2[1]) + ' Z"/>';
  }
  function lab(v, a1, a2, txt, r, cls) {
    const d = ((a2 - a1 + 540) % 360) - 180, m = a1 + d / 2, p = pt(v, m, r);
    const wide = txt.replace(/[\u00B0\u202B\u202C]/g, '').length > 4;
    return '<text class="' + (cls || 'lb') + (wide ? ' w' : '') + '" x="' + f(p[0]) + '" y="' + f(p[1] + 4.5) + '" text-anchor="middle">' + rt(txt) + '</text>';
  }
  const wrap = (w, h, alt, body) => '<svg class="s53s" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + alt + '">' + body + '</svg>';

  /* مثلث: o = {A,B,C نقاط اختيارية، v:{A:'نص',B:...}، hi:['A'] تلوين الزاوية، rl:نصف قطر النص، alt} */
  function tri(o) {
    o = o || {};
    const W = 340, H = 250;
    const A = o.A || [170, 34], B = o.B || [40, 206], C = o.C || [300, 206];
    const V = { A: [A, B, C], B: [B, A, C], C: [C, A, B] };
    const b = ['<polygon class="tri" points="' + f(A[0]) + ',' + f(A[1]) + ' ' + f(B[0]) + ',' + f(B[1]) + ' ' + f(C[0]) + ',' + f(C[1]) + '"/>'];
    ['A', 'B', 'C'].forEach(k => {
      const v = V[k][0], a1 = ang(v, V[k][1]), a2 = ang(v, V[k][2]);
      const hi = (o.hi || []).indexOf(k) >= 0;
      b.push(arc(v, a1, a2, o.r || 26, hi ? 'f1' : 'f0'));
      const val = o.v && o.v[k] != null ? o.v[k] : (o.names ? o.names[k] : '');
      if (val) b.push(lab(v, a1, a2, val, hi ? (o.rl || 48) : (o.rl2 || 42), hi ? 'lb hi' : 'lb'));
    });
    return wrap(W, H, o.alt || 'مثلث بثلاث زوايا داخلية', b.join(''));
  }

  /* مثلث بضلع ممتد: الزاوية الخارجية عند C */
  function ext(o) {
    o = o || {};
    const W = 340, H = 250;
    const A = [150, 34], B = [26, 200], C = [246, 200], E = [326, 200];
    const b = ['<polygon class="tri" points="' + A[0] + ',' + A[1] + ' ' + B[0] + ',' + B[1] + ' ' + C[0] + ',' + C[1] + '"/>'];
    b.push(seg(C, E));
    b.push(arc(C, ang(C, B), ang(C, A), 26, 'f2'));
    if (o.iv) b.push(lab(C, ang(C, B), ang(C, A), o.iv, 42, 'lb hi'));
    b.push(arc(C, ang(C, A), ang(C, E), 30, 'f1'));
    if (o.xv) b.push(lab(C, ang(C, A), ang(C, E), o.xv, 52, 'lb hi'));
    if (o.av) b.push(lab(A, ang(A, B), ang(A, C), o.av, 42, 'lb'));
    if (o.bv) b.push(lab(B, ang(B, A), ang(B, C), o.bv, 42, 'lb'));
    b.push('<circle class="vx" cx="' + A[0] + '" cy="' + A[1] + '" r="3"/>');
    b.push('<circle class="vx" cx="' + B[0] + '" cy="' + B[1] + '" r="3"/>');
    b.push('<circle class="vx" cx="' + C[0] + '" cy="' + C[1] + '" r="3"/>');
    return wrap(W, H, o.alt || 'مثلث وضلع ممتد والزاوية الخارجية عنده', b.join(''));
  }

  const css = document.createElement('style');
  css.textContent = `.s53s{display:block;margin:8px auto;max-width:100%;height:auto}
.s53s .tri{fill:none;stroke:var(--deep);stroke-width:2.4;stroke-linejoin:round}
.s53s .ray{stroke:var(--deep);stroke-width:2.4;stroke-linecap:round}
.s53s .vx{fill:var(--deep)}
.s53s .f0{fill:var(--s);opacity:.5}
.s53s .f1{fill:#f2a8c4;opacity:.7}
.s53s .f2{fill:#9fd6bf;opacity:.7}
.s53s .lb{font-weight:800;font-size:20px;font-family:inherit;fill:var(--deep)}
.s53s .lb.hi{fill:#8e2f5b}
.s53s .lb.w{font-size:13px}
.s5box{border:2px dashed var(--p);border-radius:18px;padding:10px 6px;margin:10px 0;background:#fff}
.sk53 .ex{direction:rtl;unicode-bidi:isolate}`;
  document.head.appendChild(css);

  window.S53G = { tri: tri, ext: ext, deg: deg, D: D, rt: rt };
})();
      
