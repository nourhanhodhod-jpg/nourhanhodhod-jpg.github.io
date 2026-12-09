/* 🌸 محرك رسم مهارة «المحيط والمساحة» (s5k8)
   رسمة لكل شكل: المربع، المستطيل، المثلث، متوازي الأضلاع، المعين، شبه المنحرف، الدائرة،
   مع أبعاده المكتوبة عربي-هندي وبخط الموقع نفسه. */
(function () {
  const D = v => String(v).replace('-', '\u2212').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
  const f = n => Math.round(n * 10) / 10;
  const RLE = '\u202B', PDF = '\u202C';
  const rt = t => RLE + t + PDF;

  const wrap = (alt, body, w, h) => '<svg class="s88s" viewBox="0 0 ' + (w || 200) + ' ' + (h || 150) + '" width="' + (w || 200) + '" height="' + (h || 150) + '" role="img" aria-label="' + alt + '">' + body + '</svg>';
  const lab = (x, y, t, cls) => '<text class="' + (cls || 'lb') + '" x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle">' + rt(t) + '</text>';
  const poly = (pts, cls) => '<polygon class="' + (cls || 'sh') + '" points="' + pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ') + '"/>';
  const seg = (p, q, cls) => '<line class="' + (cls || 'sh') + '" x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '"/>';
  const dash = (p, q) => '<line class="dsh" x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '"/>';
  const dot = p => '<circle class="dt" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="2.8"/>';
  /* مربع الزاوية القائمة */
  const sq = (v, p, q, s) => {
    const a = Math.atan2(p[1] - v[1], p[0] - v[0]), b = Math.atan2(q[1] - v[1], q[0] - v[0]);
    const p1 = [v[0] + s * Math.cos(a), v[1] + s * Math.sin(a)], p2 = [v[0] + s * Math.cos(b), v[1] + s * Math.sin(b)];
    return '<path class="ra" d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(p1[0] + p2[0] - v[0]) + ' ' + f(p1[1] + p2[1] - v[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + '"/>';
  };

  /* ---------- المربع ---------- */
  function square(o) {
    o = o || {};
    const a = o.a || 90, b = [30, 120], c = [b[0] + a, b[1]], d = [b[0] + a, b[1] - a], e = [b[0], b[1] - a];
    const body = [poly([b, c, d, e]), lab((b[0] + c[0]) / 2, b[1] + 18, o.s || 'ض'), lab(b[0] - 20, (b[1] + e[1]) / 2 + 6, o.s || 'ض')];
    return wrap(o.alt || 'مربع طول ضلعه ' + (o.s || 'ض'), body.join(''));
  }

  /* ---------- المستطيل ---------- */
  function rect(o) {
    o = o || {};
    const w = o.w || 140, h = o.h || 80, x = (220 - w) / 2, y = 120;
    const b = [x, y], c = [x + w, y], d = [x + w, y - h], e = [x, y - h];
    const body = [poly([b, c, d, e]), lab(x + w / 2, y + 28, o.lw || 'الطول'), lab(x + 30, y - h / 2 + 6, o.lh || 'العرض')];
    return wrap(o.alt || 'مستطيل', body.join(''), 220, 160);
  }

  /* ---------- المثلث مع الارتفاع ---------- */
  function triangle(o) {
    o = o || {};
    const A = [100, 26], B = [28, 124], C = [172, 124];
    const foot = [A[0], B[1]];
    const body = [poly([A, B, C]), dash(A, foot), sq(foot, A, C, 10),
      lab((B[0] + C[0]) / 2, B[1] + 26, o.lb || 'ق'),
      lab(A[0] + 14, (A[1] + foot[1]) / 2 + 6, o.lh || 'ع')];
    return wrap(o.alt || 'مثلث وقاعدته وارتفاعه', body.join(''), 200, 160);
  }

  /* ---------- متوازي الأضلاع ---------- */
  function para(o) {
    o = o || {};
    const B = [30, 124], C = [150, 124], D = [176, 40], A = [56, 40];
    const foot = [A[0], B[1]];
    const body = [poly([A, B, C, D]), dash(A, foot), sq(foot, A, B, 10),
      lab((B[0] + C[0]) / 2, B[1] + 26, o.lb || 'ق'),
      lab(A[0] + 13, (A[1] + foot[1]) / 2 + 6, o.lh || 'ع'),
      lab(A[0] - 24, (B[1] + A[1]) / 2 + 18, o.ls || 'ض')];
    return wrap(o.alt || 'متوازي أضلاع وقاعدته وارتفاعه', body.join(''), 200, 160);
  }

  /* ---------- المعين بالقطرين ---------- */
  function rhom(o) {
    o = o || {};
    const cx = 100, cy = 78, rx = 78, ry = 52;
    const A = [cx, cy - ry], B = [cx + rx, cy], C = [cx, cy + ry], D = [cx - rx, cy];
    const body = [poly([A, B, C, D]), dash(A, C), dash(D, B), dot([cx, cy]),
      lab(cx + 34, cy - ry + 2, o.d1 || 'ق١'), lab(cx + rx - 4, cy + 28, o.d2 || 'ق٢')];
    return wrap(o.alt || 'معين وقطراه', body.join(''));
  }

  /* ---------- شبه المنحرف ---------- */
  function trap(o) {
    o = o || {};
    const A = [62, 36], B = [138, 36], C = [178, 122], D = [22, 122];
    const foot = [A[0], A[1] + (C[1] - A[1])];
    const body = [poly([A, B, C, D]), dash([A[0], A[1]], [A[0], 122]), sq([A[0], 122], A, D, 10),
      lab((A[0] + B[0]) / 2, A[1] - 12, o.l1 || 'ق١'),
      lab((C[0] + D[0]) / 2, 144, o.l2 || 'ق٢'),
      lab(A[0] + 13, (A[1] + 122) / 2 + 6, o.lh || 'ع')];
    return wrap(o.alt || 'شبه منحرف وقاعدتاه وارتفاعه', body.join(''), 200, 160);
  }

  /* ---------- الدائرة ---------- */
  function circ(o) {
    o = o || {};
    const cx = 100, cy = 78, r = 54;
    const body = ['<circle class="sh" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>',
      seg([cx, cy], [cx + r, cy], 'rd'), dot([cx, cy]),
      lab(cx + r / 2, cy - 12, o.r || 'نق'),
      '<text class="lb ct" x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle">' + rt(o.c || 'م') + '</text>'];
    return wrap(o.alt || 'دائرة نصف قطرها نق', body.join(''));
  }

  const css = document.createElement('style');
  css.textContent = `.s88s{display:block;margin:8px auto;width:100%;max-width:320px;height:auto}
.s88s .sh{fill:none;stroke:var(--deep);stroke-width:2.4;stroke-linejoin:round}
.s88s .dsh{stroke:#8e2f5b;stroke-width:1.8;stroke-dasharray:5 4;stroke-linecap:round}
.s88s .rd{stroke:#8e2f5b;stroke-width:2;stroke-linecap:round}
.s88s .ra{fill:none;stroke:#8e2f5b;stroke-width:1.8}
.s88s .dt{fill:#8e2f5b}
.s88s .lb{font-weight:800;font-size:19px;font-family:inherit;fill:var(--deep);paint-order:stroke fill;stroke:#fff;stroke-width:3.5;stroke-linejoin:round}
.s88s .ct{font-size:16px}
.s88box{border:2px dashed var(--p);border-radius:18px;padding:10px 6px;margin:10px 0;background:#fff}
.sk58 .ex{direction:rtl;unicode-bidi:isolate}`;
  document.head.appendChild(css);

  window.S58G = { square: square, rect: rect, triangle: triangle, para: para, rhom: rhom, trap: trap, circ: circ, D: D };
})();
      
