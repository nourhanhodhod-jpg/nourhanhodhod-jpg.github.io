/* 🌸 محرك رسم الزوايا لمهارة «أنواع الزوايا والعلاقات بينها» (s5k1)
   كل الرسومات SVG حقيقية: شعاعان ورأس وقوس، وعلامة قائمة مربعة للزاوية ٩٠°،
   وأشكال الأزواج (متجاورة، متقابلة بالرأس، متتامة، متكاملة).
   الزوايا بتتقاس من الشعاع الأفقي لليمين وعكس عقارب الساعة، والأرقام الظاهرة عربي-هندي. */
(function () {
  const { dig } = FR;
  const L = '\u200e';
  const D = v => String(v).replace('-', '\u2212').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
  const deg = v => L + D(v) + '°';
  const P = (vx, vy, a, r) => [vx + r * Math.cos(a * Math.PI / 180), vy - r * Math.sin(a * Math.PI / 180)];
  const f = n => n.toFixed(1);
  const rayLine = (vx, vy, a, r) => {
    const p = P(vx, vy, a, r);
    return '<line class="ray" x1="' + vx + '" y1="' + vy + '" x2="' + f(p[0]) + '" y2="' + f(p[1]) + '"/>';
  };
  const arcPath = (vx, vy, a1, a2, r) => {
    const p1 = P(vx, vy, a1, r), p2 = P(vx, vy, a2, r);
    const big = Math.abs(a2 - a1) > 180 ? 1 : 0;
    return '<path class="arc" d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' A' + r + ' ' + r + ' 0 ' + big + ' 0 ' + f(p2[0]) + ' ' + f(p2[1]) + '"/>';
  };
  const lab = (vx, vy, a1, a2, txt, r, cls) => {
    const m = (a1 + a2) / 2, p = P(vx, vy, m, r);
    return '<text class="' + (cls || 'lb') + '" x="' + f(p[0]) + '" y="' + f(p[1] + 5) + '" text-anchor="middle" direction="ltr">' + txt + '</text>';
  };
  const rightMark = (vx, vy, a, s) => {
    // مربع صغير جوه الزاوية: نقطة على الشعاع الأفقي، والركن، ونقطة على الشعاع الثاني
    const p1 = P(vx, vy, a, s), c = [p1[0] + s, p1[1]];
    return '<path class="mk" d="M' + f(vx + s) + ' ' + vy + ' L' + f(c[0]) + ' ' + f(c[1]) + ' L' + f(p1[0]) + ' ' + f(p1[1]) + '" fill="none"/>';
  };
  const wrap = (w, h, alt, body, vb) => '<svg class="s5s" viewBox="' + (vb || ('0 0 ' + w + ' ' + h)) + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + alt + '">' + body + '</svg>';

  /* زاوية واحدة: {deg, label, alt} */
  function ang(o) {
    o = o || {};
    const W = 300, H = 190, VX = 150, VY = 160, R = 118;
    const a = o.deg == null ? 50 : o.deg;
    const b = [];
    b.push(rayLine(VX, VY, 0, R));
    b.push(rayLine(VX, VY, a, R));
    if (Math.abs(a - 90) < 0.5) b.push(rightMark(VX, VY, a, 18));
    else b.push(arcPath(VX, VY, 0, a, Math.min(48, 26 + a * 0.12)));
    if (o.label) b.push(lab(VX, VY, 0, a, o.label, Math.min(78, 44 + a * 0.16)));
    b.push('<circle class="vx" cx="' + VX + '" cy="' + VY + '" r="3.6"/>');
    // نقصّ الفراغ اللي فوق: نظبط أعلى الإطار على أعلى حاجة مرسومة
    const ra = Math.min(48, 26 + a * 0.12), rl = Math.min(78, 44 + a * 0.16);
    const sn = d => Math.sin(Math.min(d, 90) * Math.PI / 180);
    let top = Math.min(VY - R * Math.sin(a * Math.PI / 180), VY - ra * sn(a));
    if (o.label) top = Math.min(top, VY - rl * Math.sin((a / 2) * Math.PI / 180) - 7);
    top = Math.max(0, Math.round(top) - 8);
    const hh = Math.round(VY + 14 - top);
    return wrap(W, hh, o.alt || 'زاوية', b.join(''), '0 ' + top + ' ' + W + ' ' + hh);
  }

  /* متجاورتان / متتامتان / متكاملتان: زاويتان على نفس الرأس */
  function two(o) {
    o = o || {};
    const total = o.total || (o.a1 + o.a2);
    const W = o.w || 320, H = o.h || 200, VX = o.vx, VY = o.vy, R = o.r || 140;
    const b = [];
    b.push(rayLine(VX, VY, 0, R));
    b.push(rayLine(VX, VY, o.a1, R));
    b.push(rayLine(VX, VY, total, R));
    if (o.right) b.push(rightMark(VX, VY, total, 18));
    const rr = o.arcR || 56;
    b.push(arcPath(VX, VY, 0, o.a1, rr));
    b.push(arcPath(VX, VY, o.a1, total, rr));
    if (o.l1) b.push(lab(VX, VY, 0, o.a1, o.l1, rr + 26));
    if (o.l2) b.push(lab(VX, VY, o.a1, total, o.l2, rr + 26));
    b.push('<circle class="vx" cx="' + VX + '" cy="' + VY + '" r="3.6"/>');
    return wrap(W, H, o.alt || 'زاويتان', b.join(''));
  }
  const adj = o => two(Object.assign({ vx: 40, vy: 172, a1: 42, a2: 46, w: 300, h: 190, r: 150, alt: 'زاويتان متجاورتان' }, o));
  const compl = o => two(Object.assign({ vx: 40, vy: 172, a1: 34, a2: 56, total: 90, right: true, w: 300, h: 200, r: 150, alt: 'زاويتان متتامتان' }, o));
  const suppl = o => two(Object.assign({ vx: 170, vy: 160, a1: 125, a2: 55, total: 180, w: 320, h: 180, r: 150, alt: 'زاويتان متكاملتان' }, o));

  /* متقابلتان بالرأس: مستقيمان متقاطعان */
  function vert(o) {
    o = o || {};
    const W = 300, H = 200, CX = 150, CY = 100, R = 120;
    const a = o.a == null ? 38 : o.a;
    const b = [];
    b.push('<line class="ray" x1="' + f(P(CX, CY, a, R)[0]) + '" y1="' + f(P(CX, CY, a, R)[1]) + '" x2="' + f(P(CX, CY, a + 180, R)[0]) + '" y2="' + f(P(CX, CY, a + 180, R)[1]) + '"/>');
    b.push('<line class="ray" x1="' + f(P(CX, CY, -a, R)[0]) + '" y1="' + f(P(CX, CY, -a, R)[1]) + '" x2="' + f(P(CX, CY, 180 - a, R)[0]) + '" y2="' + f(P(CX, CY, 180 - a, R)[1]) + '"/>');
    b.push(arcPath(CX, CY, 0, a, 42));
    b.push(arcPath(CX, CY, 180, 180 + a, 42));
    if (o.l1) b.push(lab(CX, CY, 0, a, o.l1, 64));
    if (o.l2) b.push(lab(CX, CY, 180, 180 + a, o.l2, 64));
    b.push('<circle class="vx" cx="' + CX + '" cy="' + CY + '" r="3.6"/>');
    return wrap(W, H, o.alt || 'زاويتان متقابلتان بالرأس', b.join(''));
  }

  const css = document.createElement('style');
  css.textContent = `.s5s{display:block;margin:8px auto;max-width:100%;height:auto}
.s5s .ray{stroke:var(--deep);stroke-width:2.4;stroke-linecap:round}
.s5s .vx{fill:var(--deep)}
.s5s .arc{fill:none;stroke:var(--a);stroke-width:2.2;stroke-linecap:round}
.s5s .mk{stroke:var(--a);stroke-width:2.2;stroke-linejoin:round}
.s5s .lb{font:800 15px/1 system-ui,sans-serif;fill:var(--deep)}
.s5box{border:2px dashed var(--p);border-radius:18px;padding:10px 8px;margin:10px 0;background:#fff}`;
  document.head.appendChild(css);

  window.S5G = { ang: ang, two: two, adj: adj, compl: compl, suppl: suppl, vert: vert, deg: deg, D: D };
})();
                 
