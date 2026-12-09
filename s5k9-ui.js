/* 🌸 محرك رسم مهارة «نظرية فيثاغورس» (s5k9)
   مثلث قائم الزاوية بمربع الزاوية القائمة والأضلاع مكتوب عليها، وسلّم مستند على حائط،
   وأشكال مقارنة للتحقق من عكس النظرية. */
(function () {
  const D = v => String(v).replace(/-/g, '\u2212').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
  const f = n => Math.round(n * 10) / 10;
  const RLE = '\u202B', PDF = '\u202C';
  const rt = t => RLE + t + PDF;
  const wrap = (alt, body, w, h) => '<svg class="s99s" viewBox="0 0 ' + (w || 210) + ' ' + (h || 170) + '" width="' + (w || 210) + '" height="' + (h || 170) + '" role="img" aria-label="' + alt + '">' + body + '</svg>';
  const lab = (x, y, t, cls) => '<text class="' + (cls || 'lb') + '" x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle">' + rt(t) + '</text>';
  const poly = pts => '<polygon class="sh" points="' + pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ') + '"/>';
  const seg = (p, q, cls) => '<line class="' + (cls || 'sh') + '" x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '"/>';
  /* مربع الزاوية القائمة عند v بين p و q */
  const ra = (v, p, q, s) => {
    const a = Math.atan2(p[1] - v[1], p[0] - v[0]), b = Math.atan2(q[1] - v[1], q[0] - v[0]);
    const p1 = [v[0] + s * Math.cos(a), v[1] + s * Math.sin(a)], p2 = [v[0] + s * Math.cos(b), v[1] + s * Math.sin(b)];
    return '<path class="ra" d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(p1[0] + p2[0] - v[0]) + ' ' + f(p1[1] + p2[1] - v[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + '"/>';
  };

  /* ---------- مثلث قائم الزاوية في ب: أ فوق شمال، ب تحت شمال، ج تحت يمين ---------- */
  function tri(o) {
    o = o || {};
    const A = [46, 28], B = [46, 142], C = [176, 142];
    const body = [poly([A, B, C]), ra(B, A, C, 13),
      lab(B[0] - 17, (A[1] + B[1]) / 2 + 7, o.h || 'أ ب'),
      lab((B[0] + C[0]) / 2, B[1] + 24, o.b || 'ب ج'),
      lab((A[0] + C[0]) / 2 + 15, (A[1] + C[1]) / 2 - 9, o.c || 'أ ج')];
    if (o.letters) {
      body.push(lab(A[0] - 2, A[1] - 10, 'أ', 'lb vn'),
        lab(B[0] - 18, B[1] + 22, 'ب', 'lb vn'),
        lab(C[0] + 14, C[1] + 22, 'ج', 'lb vn'));
    }
    return wrap(o.alt || 'مثلث قائم الزاوية في ب، وأضلاعه مكتوب عليها', body.join(''));
  }

  /* ---------- السلّم على الحائط: القاعدة ٥ م، الارتفاع المجهول س، السلّم ١٣ م ---------- */
  function ladder(o) {
    o = o || {};
    const G0 = [40, 152], G1 = [176, 152], W0 = [176, 152], W1 = [176, 26];
    const body = [seg(G0, G1), seg(W0, W1), seg(G0, W1, 'ld'), ra(W0, W1, G0, 13),
      lab((G0[0] + G1[0]) / 2, G1[1] + 26, o.b || '٥ م'),
      lab(W0[0] + 20, (W0[1] + W1[1]) / 2 + 7, o.h || 'س'),
      lab((G0[0] + W1[0]) / 2 - 14, (G0[1] + W1[1]) / 2 - 10, o.c || '١٣ م')];
    return wrap(o.alt || 'سلّم مستند على حائط رأسي، بعده عن الحائط ٥ أمتار، وارتفاع أعلى نقطة فيه مجهول', body.join(''), 210, 182);
  }

  /* ---------- مثلث للتحقق من عكس النظرية (٦، ٨، ١٠) ---------- */
  function conv(o) {
    o = o || {};
    return tri(Object.assign({ h: '٨', b: '٦', c: '١٠', letters: true, alt: 'مثلث أضلاعه ٦ و٨ والوتر ١٠' }, o));
  }

  /* ---------- ثلاثي فيثاغورس على المثلث ---------- */
  function triple(o) {
    o = o || {};
    return tri(Object.assign({ h: '٣', b: '٤', c: '٥', alt: 'مثلث قائم أضلاعه ٣ و٤ والوتر ٥' }, o));
  }

  const css = document.createElement('style');
  css.textContent = `.s99s{display:block;margin:8px auto;width:100%;max-width:320px;height:auto}
.s99s .sh{fill:none;stroke:var(--deep);stroke-width:2.4;stroke-linejoin:round}
.s99s .ld{stroke:#8e2f5b;stroke-width:2.8;stroke-linecap:round}
.s99s .ra{fill:none;stroke:#8e2f5b;stroke-width:1.8}
.s99s .lb{font-weight:800;font-size:13px;word-spacing:-3px;font-family:Marhey,'Geeza Pro',sans-serif;fill:var(--deep);paint-order:stroke fill;stroke:#fff;stroke-width:4;stroke-linejoin:round}
.s99s .lb.vn{font-family:Tahoma,'Geeza Pro','SF Arabic',sans-serif;font-weight:700;font-size:15px;stroke-width:3.6}
.s99box{border:2px dashed var(--p);border-radius:18px;padding:8px 4px;margin:10px 0;background:#fff}
.rt.rt{display:inline-flex;align-items:flex-start;direction:rtl;unicode-bidi:isolate;vertical-align:-0.22em;line-height:1.15;max-width:100%;white-space:normal;font-size:inherit;color:inherit;border:0;padding:0;margin:0}
.rt.rt>.rt-sign{display:block;width:.7em;height:1.15em;flex:0 0 auto;margin-right:1px}
.rt.rt>.rt-sign svg{display:block;width:100%;height:100%;overflow:visible}
.rt.rt>.rt-body{display:block;border:0;border-top:2px solid currentColor;padding:1px 4px 0 6px;line-height:1.2;margin:0;color:inherit;font-weight:inherit}
.sk59 .ex{direction:rtl;unicode-bidi:isolate}`;
  document.head.appendChild(css);

  /* علامة الجذر: خط فوق المحتوى، والسنّة على اليمين (زي الكتابة العربي) */
  const RTS = '<span class="rt-sign"><svg viewBox="0 0 40 26" preserveAspectRatio="none"><path d="M1 1.5 L21 1.5 L28 24 L39 2" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
  const RT = t => '<span class="rt">' + RTS + '<span class="rt-body">' + t + '</span></span>';

  window.S59G = { tri: tri, ladder: ladder, conv: conv, triple: triple, D: D, RT: RT };
})();
      
