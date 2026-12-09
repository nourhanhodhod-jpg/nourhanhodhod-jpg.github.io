/* 🌸 محرك رسم مهارة «الزوايا الناتجة عن مستقيمين متوازيين وقاطع» (s5k2)
   رسومات SVG حقيقية: مستقيمان متوازيان وقاطع يكوّن ٨ زوايا مرقّمة،
   مع تلوين أي زوج (متناظر، متبادل داخلي/خارجي، متحالف داخلي/خارجي).
   كمان: زاويتان على خط مستقيم، وزاويتان متقابلتان بالرأس.
   الأرقام كلها عربي-هندي، والقاطع بيميل ٦٥° عن الأفقي. */
(function () {
  const L = '\u200e';
  const D = v => String(v).replace('-', '\u2212').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
  const deg = v => L + D(v) + '°';
  const f = n => Math.round(n * 10) / 10;
  const P = (vx, vy, a, r) => [vx + r * Math.cos(a * Math.PI / 180), vy - r * Math.sin(a * Math.PI / 180)];
  const seg = (x1, y1, x2, y2) => '<line class="ray" x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '"/>';
  const sec = (v, a1, a2, r, cls) => {
    const p1 = P(v[0], v[1], a1, r), p2 = P(v[0], v[1], a2, r);
    return '<path class="' + cls + '" d="M' + f(v[0]) + ' ' + f(v[1]) + ' L' + f(p1[0]) + ' ' + f(p1[1]) +
      ' A' + r + ' ' + r + ' 0 0 0 ' + f(p2[0]) + ' ' + f(p2[1]) + ' Z"/>';
  };
  const lb = (v, a1, a2, txt, r, cls) => {
    const m = (a1 + a2) / 2, p = P(v[0], v[1], m, r);
    return '<text class="' + (cls || 'lb') + '" x="' + f(p[0]) + '" y="' + f(p[1] + 4.5) + '" text-anchor="middle" direction="ltr">' + txt + '</text>';
  };
  const wrap = (w, h, alt, body) => '<svg class="s52s" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + alt + '">' + body + '</svg>';

  const TH = 65;                                   /* ميل القاطع */
  const SEC = { 1: [TH, 180], 2: [0, TH], 3: [180 + TH, 360], 4: [180, 180 + TH] };

  /* مستقيمان متوازيان + قاطع.
     o = {hi:[أرقام الزوايا بالوردي], hi2:[بالأخضر], v:{رقم:'النص'}, rl:نصف قطر النص, alt} */
  function par(o) {
    o = o || {};
    const W = 340, H = 252, Y1 = 64, Y2 = 186, XA = 24, XB = 316;
    const V1 = [150, Y1], dx = (Y2 - Y1) / Math.tan(TH * Math.PI / 180), V2 = [150 - dx, Y2];
    const up = P(V1[0], V1[1], TH, 58), dn = P(V2[0], V2[1], TH + 180, 56);
    const b = [];
    b.push(seg(XA, Y1, XB, Y1));
    b.push(seg(XA, Y2, XB, Y2));
    b.push(seg(up[0], up[1], dn[0], dn[1]));
    const hi = o.hi || [], hi2 = o.hi2 || [];
    const at = { 1: V1, 2: V1, 3: V1, 4: V1, 5: V2, 6: V2, 7: V2, 8: V2 };
    const nums = [1, 2, 3, 4, 5, 6, 7, 8];
    nums.forEach(i => {
      const s = SEC[i > 4 ? i - 4 : i];
      const cls = hi.indexOf(i) >= 0 ? 'f1' : hi2.indexOf(i) >= 0 ? 'f2' : 'f0';
      b.push(sec(at[i], s[0], s[1], 30, cls));
    });
    nums.forEach(i => {
      const s = SEC[i > 4 ? i - 4 : i];
      const isHi = hi.indexOf(i) >= 0 || hi2.indexOf(i) >= 0;
      const txt = (o.v && o.v[i] != null) ? o.v[i] : D(i);
      if (o.pos && o.pos[i]) b.push('<text class="lb hi" x="' + o.pos[i][0] + '" y="' + o.pos[i][1] + '" text-anchor="middle" direction="ltr">' + txt + '</text>');
      else b.push(lb(at[i], s[0], s[1], txt, isHi ? (o.rl || 44) : 40, isHi ? 'lb hi' : 'lb'));
    });
    b.push('<circle class="vx" cx="' + f(V1[0]) + '" cy="' + f(V1[1]) + '" r="3.2"/>');
    b.push('<circle class="vx" cx="' + f(V2[0]) + '" cy="' + f(V2[1]) + '" r="3.2"/>');
    return wrap(W, H, o.alt || 'مستقيمان متوازيان يقطعهما قاطع وتتكون ثماني زوايا مرقّمة', b.join(''));
  }

  /* زاويتان على خط مستقيم: مجموعهما ١٨٠° */
  function lin(o) {
    o = o || {};
    const W = 320, H = 168, VX = 140, VY = 120, R = 120, a = o.a == null ? 118 : o.a;
    const b = [seg(20, VY, 300, VY)];
    const p = P(VX, VY, a, R);
    b.push(seg(VX, VY, p[0], p[1]));
    b.push(sec([VX, VY], 0, a, 34, 'f1'));
    b.push(sec([VX, VY], a, 180, 34, 'f2'));
    if (o.l1) b.push(lb([VX, VY], 0, a, o.l1, 52, 'lb hi'));
    if (o.l2) b.push(lb([VX, VY], a, 180, o.l2, 52, 'lb hi'));
    b.push('<circle class="vx" cx="' + VX + '" cy="' + VY + '" r="3.2"/>');
    return wrap(W, H, o.alt || 'زاويتان على خط مستقيم مجموعهما ١٨٠ درجة', b.join(''));
  }

  /* زاويتان متقابلتان بالرأس من تقاطع مستقيمين */
  function cross(o) {
    o = o || {};
    const W = 300, H = 192, CX = 150, CY = 98, R = 118, a = o.a == null ? 42 : o.a;
    const q1 = P(CX, CY, a, R), q2 = P(CX, CY, a + 180, R);
    const b = [seg(q1[0], q1[1], q2[0], q2[1]), seg(20, CY, 280, CY)];
    b.push(sec([CX, CY], 0, a, 30, 'f1'));
    b.push(sec([CX, CY], 180, 180 + a, 30, 'f1'));
    b.push(sec([CX, CY], a, 180, 30, 'f0'));
    b.push(sec([CX, CY], 180 + a, 360, 30, 'f0'));
    if (o.l1) b.push(lb([CX, CY], 0, a, o.l1, 48, 'lb hi'));
    if (o.l2) b.push(lb([CX, CY], 180, 180 + a, o.l2, 48, 'lb hi'));
    b.push('<circle class="vx" cx="' + CX + '" cy="' + CY + '" r="3.2"/>');
    return wrap(W, H, o.alt || 'مستقيمان متقاطعان وزاويتان متقابلتان بالرأس', b.join(''));
  }

  const css = document.createElement('style');
  css.textContent = `.s52s{display:block;margin:8px auto;max-width:100%;height:auto}
.s52s .ray{stroke:var(--deep);stroke-width:2.4;stroke-linecap:round}
.s52s .vx{fill:var(--deep)}
.s52s .f0{fill:var(--s);opacity:.5}
.s52s .f1{fill:#f2a8c4;opacity:.7}
.s52s .f2{fill:#9fd6bf;opacity:.7}
.s52s .lb{font:800 13px/1 system-ui,sans-serif;fill:var(--deep)}
.s52s .lb.hi{fill:#8e2f5b}
.s5box{border:2px dashed var(--p);border-radius:18px;padding:10px 6px;margin:10px 0;background:#fff}`;
  document.head.appendChild(css);

  window.S52G = { par: par, lin: lin, cross: cross, deg: deg, D: D };
})();
    
